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
const paper = JSON.stringify([manifest.id, "qinglan-paper"]);

// Only mimic host boundaries. The chooser and its event handlers are the actual
// Vue component returned by the plugin, without running a browser or a clock.
function host(t, { prior, route = management, hidden = false } = {}) {
  const data = new Map(prior ? [["lastSeenVersion", prior]] : []);
  const changes = [];
  const patches = [];
  const modes = [];
  const mounts = [];
  const mountOptions = new Map();
  const notices = [];
  const timers = new Map();
  const renders = new Map();
  let timerId = 0;
  let renderSettings;

  const theme = {
    desiredThemeKey: originalTheme,
    effectiveThemeKey: originalTheme,
    isDark: true,
    preview: null,
    accentMode: "theme",
    themeSettings: {},
    updateThemeSettings(patch) {
      patches.push(patch);
      this.themeSettings = { ...this.themeSettings, ...patch };
    },
    setMode(mode) {
      modes.push(mode);
      this.accentMode = mode;
    },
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
      h(tag, props, children) {
        if (tag?.name === "QinglanQuickPalette") return tag.setup(props ?? {})();
        return { tag, props, children: children ?? props };
      },
      nextTick: (fn) => Promise.resolve().then(fn),
      watch: () => () => {},
      onMounted() {},
      onBeforeUnmount() {},
    },
    ui: {
      settings: { define: (entry) => { renderSettings = entry.component.setup(); } },
      mount(target, component, options) {
        mounts.push(target);
        mountOptions.set(target, options);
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

  function findNode(node, matches) {
    if (!node) return;
    if (matches(node)) return node;
    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        const match = findNode(child, matches);
        if (match) return match;
      }
    }
  }

  function findButton(node, name) {
    return findNode(node, (item) => item.tag === "button" &&
      (item.props?.["aria-label"] === name || item.children === name));
  }

  function findLink(node, href) {
    return findNode(node, (item) => item.tag === "a" && item.props?.href === href);
  }

  return {
    ctx, data, changes, mounts, notices, main, settingsButton, theme, renders, flush,
    findLink, findButton, findNode, patches, modes, mountOptions,
    onboardingMounts: () => mounts.filter((target) => target === main),
    repoMounts: () => mounts.filter((target) => target === settingsButton),
    visible: () => Boolean(renders.get(main)?.()),
    repoVisible: () => Boolean(renders.get(settingsButton)?.()),
    repoTree: () => renders.get(settingsButton)?.(),
    settingsTree: () => renderSettings?.(),
    async start() {
      await activate(ctx);
      await flush();
    },
    async click(name, inSettings = false) {
      const tree = inSettings ? renderSettings?.() : renders.get(main)?.();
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

test("an existing sky user can try paper and undo without an automatic migration", async (t) => {
  const app = host(t, { prior: manifest.version });
  const sky = JSON.stringify([manifest.id, "qinglan-sky"]);
  app.theme.desiredThemeKey = app.theme.effectiveThemeKey = sky;
  await app.start();
  assert.deepEqual(app.changes, []);
  assert.equal(app.visible(), false);
  assert.ok(!app.findButton(app.settingsTree(), "主题色 · 风铃蓝"));
  await app.click("应用留白", true);
  assert.equal(app.theme.effectiveThemeKey, paper);
  await app.click("主题色 · 风铃蓝", true);
  assert.deepEqual(app.patches, [{ paperAccent: "#6292ff" }]);
  const stale = app.findButton(app.settingsTree(), "主题色 · 新叶绿");
  // A queued click must not write to a preview or to the theme restored by undo.
  app.theme.preview = {};
  await stale.props.onClick();
  app.theme.preview = null;
  await app.click("撤销", true);
  await stale.props.onClick();
  assert.deepEqual(app.patches, [{ paperAccent: "#6292ff" }]);
  assert.deepEqual(app.changes, [paper, sky]);
});

test("first-use paper chooser changes only the paper accent without opening adjustments", async (t) => {
  const app = host(t);
  await app.start();
  await app.click("应用留白");
  await app.click("主题色 · 新叶绿");
  const tree = app.renders.get(app.main)();
  assert.equal(String(app.findButton(tree, "主题色 · 新叶绿").props["aria-pressed"]), "true");
  const more = app.findNode(tree, (item) => item.props?.class === "ql-quick-more");
  assert.ok(more?.children.includes("自选色"));
  assert.deepEqual(app.patches, [{ paperAccent: "#2fbe6f" }]);
  assert.deepEqual(app.changes, [paper]);
  assert.deepEqual(app.modes, []);
});

for (const mode of ["cover", "custom"]) {
  test(`paper respects the global ${mode} accent until the user chooses to follow the theme`, async (t) => {
    const app = host(t, { prior: manifest.version });
    app.theme.accentMode = mode;
    await app.start();
    await app.click("应用留白", true);
    assert.equal(app.theme.accentMode, mode);
    assert.deepEqual(app.modes, []);
    await app.click("跟随主题", true);
    assert.deepEqual(app.modes, ["theme"]);
    assert.deepEqual(app.patches, []);
  });
}

test("active paper mounts its palette after the theme tabs and cleans up on deactivation", async (t) => {
  const route = { name: "themes", path: "/main/themes", fullPath: "/main/themes" };
  const app = host(t, { prior: manifest.version, route });
  app.theme.desiredThemeKey = app.theme.effectiveThemeKey = paper;
  const tabs = {};
  document.querySelector = (selector) => selector.endsWith(".theme-browse-tabs") ? tabs : null;
  await app.start();
  assert.deepEqual(app.mountOptions.get(tabs), { position: "after", className: "ql-quick-host" });
  assert.ok(app.findButton(app.renders.get(tabs)(), "主题色 · 风铃蓝"));
  deactivate();
  assert.equal(app.renders.has(tabs), false);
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

test("3.0.1 offers Tide as a separate link in the one-time upgrade notice only", async (t) => {
  const app = host(t, { prior: "3.0.0" });
  app.ctx.manifest = { ...manifest, version: "3.0.1" };
  const routes = [];
  app.ctx.router.push = (route) => routes.push(route);
  await app.start();
  const render = app.notices[0].setup();
  const dialog = render();
  const card = app.findNode(dialog, (node) => node.props?.class === "qle-update-tide");
  assert.ok(card);
  assert.ok(app.findNode(card, (node) => node.tag === "small" && node.children.includes("独立插件")));
  assert.ok(app.findNode(card, (node) => node.tag === "p" && /在线插件.*搜不到.*可能.*官方审核/.test(node.children)));
  assert.match(app.findNode(card, (node) => node.tag === "img").props.src, /^data:image\/svg\+xml,/);
  const link = app.findLink(card, "https://github.com/zhonglixun/echomusic-tide-player");
  assert.equal(link.props.target, "_blank");
  assert.equal(link.props.rel, "noopener noreferrer");
  assert.ok(app.findLink(dialog, "https://github.com/zhonglixun/echomusic-clear-glass-theme"));
  assert.ok(!app.findButton(dialog, "去看看留白"));
  app.findButton(dialog, "知道了").props.onClick();
  assert.equal(render(), null);
  assert.deepEqual([routes, app.changes, app.patches, app.modes], [[], [], [], []]);
  deactivate();
  await app.start();
  assert.equal(app.notices.length, 1);
});

test("3.0 locates the paper card after host navigation without selecting it", async (t) => {
  const app = host(t, { prior: "2.3.0" });
  const events = [];
  let after;
  app.ctx.manifest = { ...manifest, version: "3.0.0" };
  app.theme.accentMode = "cover";
  app.ctx.theme.openThemes = () => events.push("open");
  app.ctx.router.afterEach = (callback) => {
    after = callback;
    return () => { after = null; };
  };
  const tab = { textContent: "主题", getAttribute: () => "false", click: () => events.push("tab") };
  const card = (name) => ({
    querySelector: () => ({ textContent: name }),
    click: () => events.push("select"),
    focus: () => events.push("focus " + name),
    scrollIntoView: () => events.push("scroll " + name),
  });
  await app.start();
  const render = app.notices[0].setup();
  const dialog = render();
  assert.match(app.findNode(dialog, (node) => node.tag === "h2").children, /新增.*主题.*留白/);
  assert.match(app.findNode(dialog, (node) => node.props?.id === "qle-update-summary").children, /推荐.*留白/);
  assert.ok(app.findLink(dialog, "https://github.com/zhonglixun/echomusic-clear-glass-theme"));
  assert.ok(!app.findLink(dialog, "https://github.com/zhonglixun/echomusic-tide-player"));
  assert.ok(app.findNode(dialog, (node) => node.props?.class === "qle-update-preview"));
  assert.deepEqual(events, []);
  app.findButton(dialog, "去看看留白").props.onClick();
  assert.equal(render(), null);
  assert.deepEqual(events, ["open"]);
  document.querySelectorAll = (selector) => selector.includes(".custom-tab-item") ? [tab] :
    selector.includes(".theme-select-card") ? [card("晴岚 · 留白副本"), card("晴岚 · 留白")] : [];
  const target = { name: "themes", path: "/main/themes" };
  app.ctx.router.currentRoute.value = target;
  after(target, management);
  await app.flush();
  assert.equal(after, null);
  assert.deepEqual(events, ["open", "tab", "scroll 晴岚 · 留白", "focus 晴岚 · 留白"]);
  assert.deepEqual([app.changes, app.patches, app.modes], [[], [], []]);
});

test("3.0 does not navigate on dismissal, during preview, or when paper is in use", async (t) => {
  const app = host(t, { prior: "2.3.0" });
  app.ctx.manifest = { ...manifest, version: "3.0.0" };
  const routes = [];
  await app.start();
  const render = app.notices[0].setup();
  const explore = () => app.findButton(render(), "去看看留白");
  assert.ok(!explore(), "no route API");
  app.ctx.router.push = (route) => routes.push(route);
  const stale = explore();
  app.theme.preview = {};
  assert.ok(!explore());
  stale.props.onClick();
  app.theme.preview = null;
  app.theme.desiredThemeKey = app.theme.effectiveThemeKey = paper;
  assert.ok(!explore());
  assert.doesNotMatch(app.findNode(render(), (node) => node.props?.id === "qle-update-summary").children, /推荐试试/);
  app.findButton(render(), "知道了").props.onClick();
  app.theme.desiredThemeKey = app.theme.effectiveThemeKey = originalTheme;
  stale.props.onClick();
  assert.equal(render(), null);
  assert.deepEqual([routes, app.changes, app.patches, app.modes], [[], [], [], []]);
});

test("the invitation is scoped to the paper release and uses the router on older hosts", async (t) => {
  const app = host(t, { prior: "2.2.0" });
  const routes = [];
  app.ctx.router.push = (route) => routes.push(route);
  app.ctx.manifest = { ...manifest, version: "2.3.0" };
  await app.start();
  assert.ok(!app.findButton(app.notices[0].setup()(), "去看看留白"));
  deactivate();
  app.ctx.manifest.version = "3.0.0";
  await app.start();
  app.findButton(app.notices[1].setup()(), "去看看留白").props.onClick();
  await app.flush();
  assert.deepEqual(routes, [{ name: "themes" }]);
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
