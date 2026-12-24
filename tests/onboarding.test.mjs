import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { setImmediate as settle } from "node:timers/promises";
import test from "node:test";
import { activate, deactivate } from "../index.js";

const manifest = JSON.parse(
  await readFile(new URL("../manifest.json", import.meta.url), "utf8"),
);
const management = {
  name: "plugin-management",
  path: "/main/settings/plugins",
  fullPath: "/main/settings/plugins",
};
const originalTheme = JSON.stringify(["other-theme", "night"]);

// Only mimic host boundaries. The chooser and its event handlers are the actual
// Vue component returned by the plugin, without running a browser or a clock.
function host(t, { prior, route = management, hidden = false } = {}) {
  const data = new Map(prior ? [["lastSeenVersion", prior]] : []);
  const changes = [];
  const mounts = [];
  const notices = [];
  const timers = new Map();
  const renders = new Map();
  let timerId = 0;
  let settings;

  const theme = {
    desiredThemeKey: originalTheme,
    effectiveThemeKey: originalTheme,
    isDark: true,
    preview: null,
    selectTheme(key) {
      changes.push(key);
      this.desiredThemeKey = this.effectiveThemeKey = key;
    },
  };
  const main = {};
  const settingsButton = new EventTarget();
  const ownCard = {
    querySelector(selector) {
      if (selector === ".plugin-card-id") return { textContent: "ID: " + manifest.id };
      if (selector === ".plugin-card-main") return main;
      if (selector === ".plugin-settings-btn") return settingsButton;
      if (selector === ".plugin-card-primary-actions > .plugin-settings-btn") return settingsButton;
      if (selector.includes(".ql-first")) return renders.get(main)?.();
      return null;
    },
  };
  const otherCard = {
    querySelector(selector) {
      return selector === ".plugin-card-id"
        ? { textContent: "ID: " + manifest.id + "-extra" }
        : {};
    },
  };
  const window = Object.assign(new EventTarget(), {
    setTimeout(fn) {
      timers.set(++timerId, fn);
      return timerId;
    },
    clearTimeout: (id) => timers.delete(id),
  });
  const document = Object.assign(new EventTarget(), {
    visibilityState: hidden ? "hidden" : "visible",
    hidden,
    hasFocus: () => !hidden,
    querySelector: () => null,
    querySelectorAll: (selector) =>
      selector.includes(".plugin-card") ? [otherCard, ownCard] : [],
  });
  const saved = { window: globalThis.window, document: globalThis.document };
  Object.assign(globalThis, { window, document });
  t.after(() => {
    deactivate();
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete globalThis[key];
      else globalThis[key] = value;
    }
  });

  const ctx = {
    id: manifest.id,
    manifest,
    router: { currentRoute: { value: route } },
    stores: { theme },
    theme: { register() {} },
    css: { inject: () => () => {} },
    storage: {
      get: async (key) => data.get(key),
      set: async (key, value) => data.set(key, value),
    },
    vue: {
      defineComponent: (component) => component,
      ref: (value) => ({ value }),
      h: (tag, props, children) => ({ tag, props, children: children ?? props }),
      nextTick: (fn) => Promise.resolve().then(fn),
      watch: () => () => {},
      onMounted() {},
      onBeforeUnmount() {},
    },
    ui: {
      settings: { define: (entry) => { settings = entry; } },
      mount(target, component) {
        mounts.push(target);
        renders.set(target, component.setup());
        return () => { renders.delete(target); };
      },
      teleport(component) {
        notices.push(component);
        return () => {};
      },
    },
  };

  async function flush() {
    await settle();
    for (const [id, run] of [...timers]) {
      if (timers.delete(id)) run();
    }
    await settle();
  }

  function findButton(node, name) {
    if (!node) return;
    if (node.tag === "button" &&
        (node.props?.["aria-label"] === name || node.children === name)) return node;
    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        const match = findButton(child, name);
        if (match) return match;
      }
    }
  }

  function findLink(node, href) {
    if (!node) return;
    if (node.tag === "a" && node.props?.href === href) return node;
    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        const match = findLink(child, href);
        if (match) return match;
      }
    }
  }

  return {
    ctx, data, changes, mounts, notices, main, settingsButton, theme, renders, flush,
    findLink, findButton,
    onboardingMounts: () => mounts.filter((target) => target === main),
    repoMounts: () => mounts.filter((target) => target === settingsButton),
    visible: () => Boolean(renders.get(main)?.()),
    repoVisible: () => Boolean(renders.get(settingsButton)?.()),
    repoTree: () => renders.get(settingsButton)?.(),
    settingsTree: () => settings?.component.setup()(),
    async start() {
      await activate(ctx);
      await flush();
    },
    async click(name, inSettings = false) {
      const tree = inSettings ? settings?.component.setup()() : renders.get(main)?.();
      const button = findButton(tree, name);
      assert.ok(button, "Expected button: " + name);
      assert.ok(!button.props.disabled);
      await button.props.onClick({ detail: 1 });
      await flush();
    },
  };
}

test("first activation offers a choice in our installed card only, and skip persists", async (t) => {
  const app = host(t);
  await app.start();
  assert.equal(app.onboardingMounts().length, 1);
  assert.equal(app.onboardingMounts()[0], app.main);
  assert.equal(app.repoMounts().length, 1);
  assert.equal(app.repoMounts()[0], app.settingsButton);
  assert.equal(app.repoVisible(), true);
  const feedback = app.findButton(app.repoTree(), "问题反馈（在 GitHub 打开）");
  assert.ok(feedback, "installed card should expose a direct feedback link");
  assert.equal(feedback.tag, "button");
  assert.match(feedback.props.class, /soft-secondary-action/);
  assert.match(feedback.props.class, /echo-button-sized echo-button-standard echo-button-control echo-button-secondary/);
  const opened = [];
  globalThis.window.electron = { ipcRenderer: { send: (...args) => opened.push(args) } };
  feedback.props.onClick();
  assert.deepEqual(opened, [[
    "open-external",
    "https://github.com/zhonglixun/echomusic-clear-glass-theme/issues",
  ]]);
  assert.equal(app.visible(), true);
  assert.deepEqual(app.changes, []);
  assert.equal(app.notices.length, 0);

  await app.click("暂不更换");
  assert.equal(app.visible(), false);
  assert.equal(app.data.get("lastSeenVersion"), manifest.version);
  assert.deepEqual(app.changes, []);
  deactivate();
  await app.start();
  assert.equal(app.onboardingMounts().length, 1);
  assert.equal(app.repoMounts().length, 2);
  assert.equal(app.notices.length, 0);
  assert.deepEqual(app.changes, []);

  // The manual chooser must remain available even after dismissing the guide.
  await app.click("应用晴空蓝", true);
  assert.deepEqual(app.changes, [JSON.stringify([manifest.id, "qinglan-sky"])]);
  const chooser = app.settingsTree();
  assert.ok(app.findLink(chooser, "https://github.com/zhonglixun/echomusic-clear-glass-theme"));
  assert.ok(app.findLink(chooser, "https://github.com/zhonglixun/echomusic-clear-glass-theme/issues"));
});

test("a manual choice respects dark mode and undo restores the exact previous theme", async (t) => {
  const app = host(t);
  await app.start();
  const mint = JSON.stringify([manifest.id, "qinglan-mint"]);
  await app.click("应用薄荷绿");
  assert.equal(app.theme.effectiveThemeKey, mint);
  await app.click("撤销");
  assert.equal(app.theme.effectiveThemeKey, originalTheme);
  assert.deepEqual(app.changes, [mint, originalTheme]);
  assert.equal(app.theme.isDark, true);
  assert.equal(app.notices.length, 0);
});

test("an existing user sees only one update notice across reloads", async (t) => {
  const app = host(t, { prior: "1.8.0" });
  await app.start();
  assert.equal(app.onboardingMounts().length, 0);
  assert.equal(app.repoMounts().length, 1);
  assert.equal(app.notices.length, 1);
  assert.equal(app.data.get("lastSeenVersion"), manifest.version);
  deactivate();
  await app.start();
  assert.equal(app.onboardingMounts().length, 0);
  assert.equal(app.repoMounts().length, 2);
  assert.equal(app.notices.length, 1);
  assert.deepEqual(app.changes, []);
});

for (const [reason, options] of [
  ["wallpaper", { route: { name: "wallpaper", path: "/wallpaper", fullPath: "/wallpaper" } }],
  ["hidden main window", { hidden: true }],
]) {
  test(reason + " cannot consume a first-use prompt", async (t) => {
    const app = host(t, options);
    await app.start();
    assert.equal(app.onboardingMounts().length, 0);
    assert.equal(app.notices.length, 0);
    assert.equal(app.data.has("lastSeenVersion"), false);
    assert.deepEqual(app.changes, []);
  });
}

test("deactivation cancels an in-flight first-use check", async (t) => {
  const app = host(t);
  let resume;
  const gate = new Promise((resolve) => { resume = resolve; });
  let started = false;
  app.ctx.storage.get = async () => {
    started = true;
    await gate;
    return undefined;
  };
  const activating = activate(app.ctx);
  await app.flush();
  assert.ok(started, "storage read should already be pending");
  deactivate();
  resume();
  await activating;
  await app.flush();
  assert.equal(app.onboardingMounts().length, 0);
  assert.equal(app.repoVisible(), false);
  assert.equal(app.notices.length, 0);
  assert.equal(app.data.size, 0);
  assert.deepEqual(app.changes, []);
});

test("a cold-start loading route waits for main and keeps the settings entry available", async (t) => {
  const app = host(t, { route: { path: "/", name: "loading" }, prior: manifest.version });
  const watchers = [];
  app.ctx.vue.watch = (_, fn) => {
    watchers.push(fn);
    return () => { const index = watchers.indexOf(fn); if (index >= 0) watchers.splice(index, 1); };
  };
  await app.start();
  assert.equal(app.visible(), false);
  app.ctx.router.currentRoute.value = management;
  for (const notify of [...watchers]) notify();
  await app.flush();
  assert.equal(app.onboardingMounts().length, 0);
  assert.equal(app.repoMounts().length, 1);
  assert.equal(app.repoVisible(), true);
  await app.click("应用薄荷绿", true);
  assert.equal(app.changes.length, 1);
});

test("a rollback never lowers the recorded version or repeats the notice", async (t) => {
  const app = host(t, { prior: "99.0.0" });
  await app.start();
  assert.equal(app.data.get("lastSeenVersion"), "99.0.0");
  assert.equal(app.notices.length, 0);
  assert.equal(app.onboardingMounts().length, 0);
  assert.equal(app.repoMounts().length, 1);
});

test("failed card lookup does not consume the first choice or open a modal", async (t) => {
  const app = host(t);
  document.querySelectorAll = () => [];
  await app.start();
  assert.equal(app.mounts.length, 0);
  assert.equal(app.notices.length, 0);
  assert.equal(app.data.size, 0);
  assert.equal(app.changes.length, 0);
});

test("a theme already selected is not replaced even with no version record", async (t) => {
  const app = host(t);
  const sky = JSON.stringify([manifest.id, "qinglan-sky"]);
  app.theme.desiredThemeKey = app.theme.effectiveThemeKey = sky;
  await app.start();
  assert.equal(app.visible(), false);
  assert.equal(app.notices.length, 0);
  assert.deepEqual(app.changes, []);
  assert.equal(app.data.get("lastSeenVersion"), manifest.version);
});

test("a newer selection by the host takes priority over undo", async (t) => {
  const app = host(t);
  await app.start();
  await app.click("应用晴空蓝");
  app.theme.desiredThemeKey = "host:solid";
  await app.click("撤销");
  assert.equal(app.theme.desiredThemeKey, "host:solid");
  assert.equal(app.changes.length, 1);
});
