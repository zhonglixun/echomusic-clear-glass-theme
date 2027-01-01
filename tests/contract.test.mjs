import assert from "node:assert/strict";
import { getEventListeners } from "node:events";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const manifest = JSON.parse(
  await readFile(new URL("../manifest.json", import.meta.url), "utf8"),
);
const source = JSON.parse(
  await readFile(new URL("../echo-plugins.json", import.meta.url), "utf8"),
);
const css = await readFile(new URL("../style.css", import.meta.url), "utf8");
const script = await readFile(new URL("../index.js", import.meta.url), "utf8");
const fm = await import("data:text/javascript;base64," +
  Buffer.from(script + "\nexport { fmTrackParts, observeFmLabels, finishModeColors, ICON_CSS, TOOL_SIGNS, NAV_SIGNS, CARD_SIGNS, DISCOVERY_CARD_KEY_BY_TITLE };").toString("base64"));

const mockVue = {
  defineComponent: (value) => value,
  h: (...args) => args,
  ref: (value) => ({ value }),
  nextTick: () => {},
  onMounted: () => {},
  onBeforeUnmount: () => {},
  watch: () => {},
};

test("manifest and plugin source are consistent", () => {
  assert.equal(manifest.id, "clear-glass-theme");
  assert.equal(manifest.name, source.name);
  assert.equal(manifest.capabilities?.theme, true);
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
  const entry = source.plugins.find((plugin) => plugin.id === manifest.id);
  assert.ok(entry, "echo-plugins.json is missing this plugin");
  assert.equal(entry.path, "");
  assert.equal(entry.repo, "https://github.com/zhonglixun/echomusic-clear-glass-theme");
});

test("plugin files required by the manifest exist", async () => {
  for (const file of [manifest.main ?? "index.js", manifest.style, manifest.icon]) {
    if (file) await access(new URL(`../${file}`, import.meta.url));
  }
});

test("keeps both existing themes and registers paper as a separate opt-in theme", async () => {
  const plugin = await import("../index.js");
  const registrations = [];
  plugin.activate({
    vue: mockVue,
    theme: {
      register(value) {
        registrations.push(value);
      },
    },
  });

  assert.deepEqual(
    registrations.map((theme) => theme.id),
    ["qinglan-mint", "qinglan-sky", "qinglan-paper"],
  );
  for (const theme of registrations) {
    assert.ok(theme.variants.light);
    assert.ok(theme.variants.dark);
    assert.equal(theme.settings.validate(theme.settings.defaults), true);
    assert.equal(theme.settings.defaults.performanceMode, false);
    assert.equal(theme.settings.defaults.showStatusBadges, false);
  }
  const [mint, sky, paper] = registrations;
  for (const legacy of [mint, sky]) {
    assert.equal("paperAccent" in legacy.settings.defaults, false);
    assert.equal(legacy.resolve, undefined);
  }
  assert.equal(paper.title, "晴岚 · 留白");
  assert.equal(paper.settings.defaults.paperAccent, "#008df6");
  for (const paperAccent of ["", "#123", "blue", "#000000ff", "var(--ink)", null, 0]) {
    assert.equal(paper.settings.validate({ ...paper.settings.defaults, paperAccent }), false);
  }
  const resolve = (paperAccent, isDark) =>
    paper.resolve({ isDark, settings: { ...paper.settings.defaults, paperAccent } }).accent;
  assert.equal(resolve("#008DF6", false), paper.variants.light.accent);
  assert.equal(resolve("#008df6", true), paper.variants.dark.accent);
  assert.equal(resolve("#15ad89", true), "#5ce1bc");
  assert.equal(resolve("#6292ff", true), "#a3c3ff");
  assert.equal(resolve("#2fbe6f", true), "#8be9ae");
  for (const { variants } of [sky, mint]) {
    // Removed swatches remain valid custom HEX values, not aliases for the new colors.
    assert.equal(resolve(variants.light.accent, false), variants.light.accent);
  }
  assert.equal(resolve("#8A318B", false), "#8a318b");
  assert.notEqual(resolve("#ffffff", false), "#ffffff");
  assert.notEqual(resolve("#000000", true), "#000000");
  assert.notEqual(mint.variants.dark.tokens.shell, sky.variants.dark.tokens.shell);
  assert.notEqual(
    mint.variants.dark.background.gradient,
    sky.variants.dark.background.gradient,
  );
  assert.match(sky.variants.dark.background.gradient, /#0a1422/);
});

test("shortcut palette keeps twelve unique functional colors", () => {
  const keys = [
    "home",
    "explore",
    "free-listen",
    "discover-flow",
    "personal-fm",
    "recommend",
    "ranking",
    "purchased",
    "listen-together",
    "playlist-categories",
    "new-song",
    "artist-recommendations",
  ];

  for (const selector of [
    "html.ql-theme-active[data-ql-tint='mint']",
    "html.ql-theme-active[data-ql-tint='sky']",
    "html.ql-theme-active.dark[data-ql-tint='mint']",
    "html.ql-theme-active.dark[data-ql-tint='sky']",
    "html.ql-theme-active[data-ql-tint='paper']",
    "html.ql-theme-active.dark[data-ql-tint='paper']",
  ]) {
    const start = css.indexOf(`${selector} {`);
    assert.ok(start >= 0, `missing palette: ${selector}`);
    const end = css.indexOf("}", start);
    const block = css.slice(start, end);
    const colors = [...block.matchAll(/--ql-icon-([a-z-]+):\s*(#[0-9a-f]{6});/gi)];
    assert.equal(colors.length, 12, `${selector} must define twelve colors`);
    assert.equal(
      new Set(colors.map((match) => match[2].toLowerCase())).size,
      12,
      `${selector} colors must be unique`,
    );
    assert.deepEqual(
      colors.map((match) => match[1]).sort(),
      [...keys].sort(),
    );
  }
  const ink = fm.ICON_CSS;
  for (const key of keys) {
    assert.ok(ink.includes(`.shortcut-card[data-shortcut-key='${key}']`), key);
    assert.ok(ink.includes(`.shortcut-candidates button[data-ql-shortcut-key='${key}']`), key);
  }
});

test("redrawn icons are opt-out per region and share one definition across themes and menus", () => {
  const ink = fm.ICON_CSS;
  assert.match(ink, /^@media \(forced-colors:none\)/);
  assert.doesNotMatch(ink, /data-ql-tint|undefined|NaN/);
  const areas = new Set(["sidebar", "shortcuts", "titlebar", "player", "content"]);
  for (const rule of ink.split("\n")) {
    assert.match(rule, /html\.ql-theme-active\[data-ql-icons='colorful'\]\[data-ql-icon-(sidebar|shortcuts|titlebar|player|content)='on'\]/);
    if (rule.includes("display:none")) assert.ok(rule.includes(":not(.animate-spin,.is-loading"));
  }
  for (const [area, selector, line, fill] of fm.TOOL_SIGNS) {
    assert.ok(areas.has(area) && (line || fill), selector);
    assert.ok(ink.includes(`[data-ql-icon-${area}='on'] svg:is(${selector})`), selector);
  }
  for (const key of ["favorites", "cloud", "history", "personal-fm", "local", "purchased", "download"]) {
    assert.ok(fm.NAV_SIGNS[key] && ink.includes(`.sidebar-layout-item-row[data-sidebar-item-key='${key}']`));
  }
  for (const key of Object.values(fm.DISCOVERY_CARD_KEY_BY_TITLE)) {
    assert.ok(fm.CARD_SIGNS[key]);
    assert.ok(ink.includes(`.recommendation-panel[data-card='${key}'], .dialog-content [data-ql-card-key='${key}']`));
  }
  for (const key of ["listen-together", "free-listen", "discover-flow"]) {
    assert.ok(ink.includes(`[data-titlebar-key='[null,"${key}"]'].titlebar-action`));
  }
  assert.match(ink, /正在读取收藏状态/);
  assert.match(ink, /正在切换至/);
  assert.match(ink, /返回更多功能/);
});

test("favorite controls use the same outline before and after filling the heart", () => {
  const heart = fm.NAV_SIGNS.favorites[2];
  const icon = (part) => fm.TOOL_SIGNS.find(([, selector]) => selector.includes(part)).slice(2);
  assert.equal(fm.CARD_SIGNS["3014"][1], heart);
  assert.deepEqual(icon(".sidebar-rail-tab[aria-label='收藏歌单']"), [heart]);
  assert.deepEqual(icon(".recommendation-panel button[aria-label='收藏']"), [heart]);
  assert.deepEqual(icon(".recommendation-panel button[aria-label='取消收藏']"), [heart, heart]);
  assert.deepEqual(icon("正在读取收藏状态"), [heart]);
  assert.deepEqual(icon(".playerbar-chip-icon).is-favorite"), [heart, heart]);
});

test("paper preserves host library names, stacked layout and native cover dimensions", () => {
  const sidebar = css.slice(css.indexOf("/* 留白 · 侧栏"), css.indexOf("/* 留白 · 资料"));
  assert.match(sidebar, /\.sidebar \.user-info-card \{[^}]*background: var\(--ql-paper-tray\)/);
  assert.match(sidebar, /\[aria-label='我的乐库'\] > div \{[^}]*background: var\(--ql-paper-tray\)/);
  assert.doesNotMatch(sidebar, /--ql-caption|\.sidebar-item-label::after|display:\s*grid|font-size:\s*0\b|38px/);
  assert.match(css, /--ql-picker-surface: var\(--ql-update-surface\)/);
});

test("critical CSS contracts remain active", () => {
  assert.match(css, /html\.ql-theme-active/);
  assert.match(css, /\.action-icon:not\(\.playback-action, \.plugin-card-failure-btn\)/);
  assert.match(css, /button\.action-icon\.playback-action\[aria-expanded='true'\]/);
  assert.match(css, /\.lyric-page-tool-btn/);
  assert.match(css, /border-radius:\s*50%\s*!important/);
  assert.match(css, /html\.ql-theme-active\[data-ql-perf='on'\]/);
  assert.match(css, /backdrop-filter:\s*none\s*!important/);
  assert.match(css, /--ql-elevation-2:/);
  assert.match(css, /\.feature-icon\.gradient-primary/);
  assert.match(css, /\.feature-icon\.gradient-secondary::before/);
  assert.match(css, /\.dark\[data-ql-tint='sky'\] \.theme-background-base/);
  assert.match(css, /\.app-tooltip-surface/);
  assert.match(css, /data-ql-shadow='off'/);
  assert.match(css, /--ql-blur-sm:/);
  assert.doesNotMatch(css, /data-ql-perf='on'\]\s*\*/);
  assert.doesNotMatch(css, /@keyframes ql-drift/);
  assert.match(script, /semanticObserver\.observe\(sidebar/);
  assert.doesNotMatch(script, /addEventListener\('scroll'/);
});

test("semantic icon colors cover repeated sidebar surfaces", () => {
  assert.match(script, /SHORTCUT_ICON_KEY_BY_LABEL/);
  assert.match(script, /\.shortcut-candidates button/);
  assert.match(script, /\.sidebar-rail-item/);
  assert.match(script, /添加快捷入口.*面板中的功能图标/);
  assert.match(script, /折叠窄轨/);
  assert.match(css, /\.shortcut-candidates button\[data-ql-shortcut-key\]/);
  assert.match(css, /\.sidebar-layout-item-row\[data-sidebar-item-key='favorites'\]/);
  assert.match(css, /\.sidebar-rail-item\[data-ql-semantic='favorite'\]/);
  assert.match(css, /data-titlebar-key\*='"tasks"'/);
  assert.match(css, /titlebar-more-row\[data-titlebar-key\*='"free-listen"'\]/);
  assert.match(script, /更多应用.*固定到顶栏/);
  assert.match(script, /歌曲推荐.*home/);
  assert.match(script, /分类歌单.*playlist-categories/);
  assert.match(script, /新歌速递.*new-song/);
  assert.match(script, /歌手推荐.*artist-recommendations/);
  assert.match(css, /\.recommendation-panel/);
  assert.match(css, /\.playlist-collection-section/);
  assert.match(css, /\.recommendation-panel h3::before/);
  assert.match(css, /\.dialog-content\.add-to-dialog \.add-to-queue/);
  assert.match(css, /\[data-ql-card-key\]/);
  assert.match(script, /DISCOVERY_CARD_KEY_BY_TITLE/);
});

test("choice panels use local surfaces and keep native selection and sorting semantics", () => {
  const manager = ".dialog-content:has([data-card-key] > button[data-card-action])";
  // Only the recommendation manager owns those rows. Other dialogs can also say 添加每日推荐.
  assert.ok(script.includes(manager));
  assert.doesNotMatch(script, /\.dialog-content button\[aria-label\^="添加"\]/);
  const start = css.indexOf("/* ── 入口与配置面板");
  assert.notEqual(start, -1);
  const controls = css.slice(start).split("\n/* ──")[0];
  assert.ok(controls.includes(manager));
  for (const host of [".shortcut-picker", ".sidebar-layout-popover", ".import-playlist-dialog",
    ".listening-preferences-dialog", ".cloud-upload-dialog", ".account-switcher-dialog",
    ".task-panel-dialog", ".playlist-order-dialog", ".favorite-classification-dialog"]) {
    assert.ok(controls.includes(host), host);
  }
  assert.match(controls, /--control-muted-bg: var\(--ql-mica-control\)/);
  assert.match(controls, /:is\(\.shortcut-candidates, \.shortcut-artists, \.shortcut-playlists\) > button/);
  assert.match(controls, /\[aria-pressed='true'\]\s*\{[^}]*background: var\(--control-active-bg\)/);
  assert.match(controls, /:enabled:hover:not\(\.is-active, \[aria-pressed='true'\]\)/);
  assert.match(controls, /&\.sortable-chosen/);
  const grip = controls.match(/& \[data-card-key\]\s*\{[^{}]*&::after\s*\{([^{}]*)\}/)?.[1];
  assert.ok(grip, "the drag affordance belongs to the sortable row");
  assert.equal((grip.match(/%3Ccircle\b/g) ?? []).length, 6);
  assert.match(grip, /pointer-events: none/);
  assert.doesNotMatch(grip, /radial-gradient/);
  assert.doesNotMatch(controls, /\.order-(?:row|drag-preview)[^{]*\{[^}]*(?:height:|transform:|position:)/);
  for (const [, value] of controls.matchAll(/backdrop-filter:\s*([^;]+);/g)) {
    assert.match(value, /^none\b/);
  }
});

test("FM uses the full current title as the delimiter and leaves empty tips alone", () => {
  const split = fm.fmTrackParts;
  assert.deepEqual(split("暂停 雪 · 光", "雪 · 光 · A · B"), ["雪 · 光", "A · B"]);
  assert.deepEqual(split("播放 新歌", "新歌 · 歌手"), ["新歌", "歌手"]);
  assert.equal(split("", "猜你喜欢 · 根据口味"), null);
  assert.equal(split("播放 上首", "下首 · 歌手"), null);
  assert.equal(split("播放 新歌", "新歌 · "), null);
});

function installGlobals(t, env) {
  const saved = Object.keys(env).map((key) => [key, globalThis[key]]);
  t.after(() => {
    for (const [key, value] of saved) {
      if (value === undefined) delete globalThis[key];
      else globalThis[key] = value;
    }
  });
  Object.assign(globalThis, env);
}

test("mode changes read all states before settling only running color transitions", (t) => {
  const colors = ["color", "background-color", "border-top-color", "box-shadow", "fill", "stroke", "filter"];
  const finished = [];
  const motions = [...colors, "opacity", "transform", undefined].map((transitionProperty) => ({
    transitionProperty,
    get playState() {
      assert.equal(finished.length, 0, "reading after finish() forces another style recalculation");
      return "running";
    },
    finish: () => finished.push(transitionProperty),
  }));
  motions.push({ transitionProperty: "color", playState: "paused", finish: assert.fail });
  motions.push({ transitionProperty: "fill", playState: "running", playbackRate: 0, finish: assert.fail });
  installGlobals(t, { document: { getAnimations: () => motions } });
  fm.finishModeColors();
  assert.deepEqual(finished, colors);
});

test("light and dark switches leave selection to the host without a full-window snapshot", () => {
  assert.doesNotMatch(script, /startViewTransition|\.display-mode-row/);
  assert.doesNotMatch(css, /:active-view-transition-type\(ql-mode/);
});

function fmFixture(t) {
  const mutations = new Map(), intersections = new Map();
  const observer = (targets) => class {
    constructor(callback) { this.callback = callback; }
    observe(target) { targets.set(target, this.callback); }
    disconnect() {
      for (const [target, callback] of targets) if (callback === this.callback) targets.delete(target);
    }
  };
  const node = (children) => ({ querySelector: (key) => children[key] ?? null });
  const sleep = "data-ql-fm-sleep";
  const panel = () => {
    const attrs = new Set();
    const title = { dataset: {}, textContent: "新歌 · 歌手" };
    const disc = { getAttribute: () => "播放 新歌", ...node({}) };
    return Object.assign(new EventTarget(), {
      ...node({
        ".radio-subtitle": title,
        ".radio-disc.is-current:not(.fm-disc-leave-active) > button.radio-vinyl": disc,
      }),
      title, disc,
      toggleAttribute: (key, on) => on ? attrs.add(key) : attrs.delete(key),
      removeAttribute: (key) => attrs.delete(key),
      hasAttribute: (key) => attrs.has(key),
    });
  };
  const home = panel(), page = panel();
  const routes = { ".home-cards": node({ '.recommendation-panel[data-card="fm"]': home }) };
  const outlet = node(routes);
  const document = Object.assign(new EventTarget(), { hidden: false, documentElement: { dataset: { qlPerf: "off" } } },
    node({ ".main-content": node({ ":scope > div.flex-1": outlet }) }));
  const hide = (hidden) => {
    document.hidden = hidden;
    document.dispatchEvent(new Event("visibilitychange"));
  };
  installGlobals(t, { document, MutationObserver: observer(mutations), IntersectionObserver: observer(intersections) });
  return { home, page, document, hide, outlet, routes, mutations, intersections, sleep, node };
}

test("FM sleeps only offscreen or hidden, follows the active route and releases observers", (t) => {
  const { home, page, document, hide, outlet, routes, mutations, intersections, sleep, node } = fmFixture(t);
  const stop = fm.observeFmLabels();
  const report = intersections.get(home);
  assert.equal(home.hasAttribute(sleep), false);
  report([{ target: home, isIntersecting: false }]);
  assert.equal(home.hasAttribute(sleep), true);
  hide(true);
  report([{ target: home, isIntersecting: true }]);
  assert.equal(home.hasAttribute(sleep), true, "intersection cannot wake a hidden window");
  hide(false);
  assert.equal(home.hasAttribute(sleep), false);
  report([{ target: home, isIntersecting: false }]);
  delete routes[".home-cards"];
  routes[".personal-fm-view"] = node({ ".fm-play-section": page });
  mutations.get(outlet)([{ type: "childList", target: outlet }]);
  assert.deepEqual([...intersections.keys()], [page]);
  report([{ target: home, isIntersecting: false }]); // A queued callback from the previous route.
  assert.equal(home.hasAttribute(sleep), false);
  assert.equal(page.hasAttribute(sleep), false);
  assert.equal(getEventListeners(home, "load").length, 0);
  assert.equal(getEventListeners(home, "error").length, 0);
  hide(true);
  assert.equal(page.hasAttribute(sleep), true);
  stop();
  assert.equal(page.hasAttribute(sleep), false);
  assert.equal(intersections.size, 0);
  assert.equal(mutations.size, 0);
  assert.equal(getEventListeners(document, "visibilitychange").length, 0);
  assert.equal(getEventListeners(page, "load").length, 0);
  assert.equal(getEventListeners(page, "error").length, 0);

  hide(false);
  delete globalThis.IntersectionObserver;
  const fallback = fm.observeFmLabels();
  assert.equal(page.hasAttribute(sleep), false);
  assert.equal(page.title.dataset.qlSong, "新歌", "without IO the panel still shows the current track");
  fallback();
});

test("FM bakes the current cover once, keeps its phase and drops stale or hidden art", (t) => {
  const { home, document, hide, mutations } = fmFixture(t);
  const spin = { animationName: "ql-fm-vinyl-spin", startTime: 105, playState: "running" };
  const image = { complete: true, currentSrc: "a", naturalWidth: 480, naturalHeight: 320 };
  const draws = [];
  let layer, playing = false;
  home.disc.getAttribute = () => (playing ? "暂停 " : "播放 ") + "新歌";
  home.disc.querySelector = (key) => key.endsWith("img.cover-img") ? image : { getAnimations: () => [spin] };
  home.disc.append = (el) => { layer = el; el.parentNode = home.disc; };
  document.createElement = (tag) => {
    if (tag === "canvas") {
      const animation = { animationName: spin.animationName };
      return {
        getContext: () => ({ drawImage: (img, ...args) => draws.push([img.currentSrc, ...args]) }),
        getAnimations: () => [animation],
      };
    }
    assert.equal(tag, "span");
    return {
      setAttribute(key, value) { this[key] = value; },
      append(canvas) { this.canvas = canvas; },
      remove() { layer = null; },
    };
  };
  const stop = fm.observeFmLabels();
  const sync = mutations.get(home);
  assert.equal(draws.length, 0, "a queued but idle disc needs no texture");
  playing = true;
  sync();
  assert.equal(layer["aria-hidden"], "true");
  assert.equal(layer.canvas.getAnimations()[0].startTime, spin.startTime);
  assert.deepEqual(draws, [["a", 80, 0, 320, 320, 2, 2, 44, 44]]);
  home.dispatchEvent(new Event("load"));
  playing = false;
  sync();
  playing = true;
  sync();
  assert.equal(draws.length, 1, "no resampling on a duplicate event or pause/resume");
  hide(true);
  image.currentSrc = "b";
  sync();
  assert.equal(layer, null);
  assert.equal(draws.length, 1);
  hide(false);
  assert.equal(draws[1][0], "b");
  document.documentElement.dataset.qlPerf = "on";
  mutations.get(document.documentElement)();
  assert.equal(layer, null);
  home.dispatchEvent(new Event("load"));
  assert.equal(draws.length, 2);
  stop();
});

test("playing FM bypasses live card blur and rotates the haze with the disc", () => {
  assert.match(css, /\.radio-hero:has\(\s*\.radio-play\[aria-label='暂停私人 FM'\],\s*\.radio-disc\.is-current:not\(\.fm-disc-leave-active\) > button\.radio-vinyl\[aria-label\^='暂停 '\]\s*\) \.radio-card\s*\{\s*--ql-fm-blur: none;/);
  assert.match(css, /\.ql-fm-haze > canvas,\s*[^{}]*\.radio-vinyl-core\s*\{\s*animation: ql-fm-vinyl-spin 18s steps\(540, end\)/);
  assert.match(css, /\.radio-hero \.ql-fm-haze \{[^{}]*pointer-events: none;/);
  const helpers = script.slice(script.indexOf("function makeFmHaze("), script.indexOf("let activeOwner ="));
  assert.doesNotMatch(helpers, /requestAnimationFrame|setInterval|setTimeout|fetch\(|getImageData|toDataURL|new Image\(/);
});

test("the atmosphere is static and sleeping FM motion pauses without losing its position", () => {
  assert.doesNotMatch(css, /ql-atmosphere-breathe/);
  for (const [rule] of css.matchAll(/\.ql-(?:atmosphere|wash|halo)\b[^{}]*\{[^{}]*\}/g)) {
    assert.doesNotMatch(rule, /\banimation(?:-name)?:(?!\s*none\b)/);
  }
  const sleep = css.match(/\[data-ql-fm-sleep\][^}]+/)?.[0];
  assert.ok(sleep);
  assert.ok(sleep.includes("body:has(> .lyric-overlay-host:not([data-entering], [data-leaving]))"));
  for (const target of [".radio-vinyl-core", ".ql-fm-haze > canvas", ".radio-play::before", ".radio-play::after"]) {
    assert.ok(sleep.includes(target), target);
  }
  assert.match(sleep, /animation-play-state:\s*paused\s*!important/);
  assert.doesNotMatch(sleep, /\banimation(?:-name)?:/);
});

test("FM spins the cover and colored rim together only while the current track is playing", () => {
  const vinyl = css.slice(css.indexOf(".radio-hero .radio-vinyl {"), css.indexOf("@keyframes ql-fm-vinyl-spin"));
  assert.doesNotMatch(vinyl, /\bscale:|scale\(/);
  assert.match(vinyl, /button\.radio-vinyl\s*\{\s*padding: 0/);
  assert.match(vinyl, /\.radio-hero \.radio-vinyl-core\s*\{[^}]*padding: 6px;[^}]*animation: none !important/);
  const playing = vinyl.match(/\.radio-disc\.is-current:not\(\.fm-disc-leave-active\)\s*>\s*button\.radio-vinyl\[aria-label\^='暂停 '\]:has\(> \.radio-vinyl-core\.is-spinning\)\s*\{([^}]*)/);
  assert.ok(playing, "require both the live playback label and settled spin key");
  assert.match(playing[1], /box-shadow: var\(--ql-disc-current\)/);
  assert.match(playing[1], /--ql-disc-motion: running/);
  assert.match(playing[1], /& > \.radio-vinyl-core\s*\{\s*background: linear-gradient/);
  const spin = vinyl.match(/@media \(prefers-reduced-motion: no-preference\)\s*\{\s*html\.ql-theme-active\[data-ql-perf='off'\][^{}]+\.is-current \.radio-vinyl-core\s*\{([^}]*)/);
  assert.ok(spin, "keep rotation off in performance and reduced-motion modes");
  assert.match(spin[1], /animation: ql-fm-vinyl-spin [^;]*paused !important/);
  assert.match(spin[1], /animation-play-state: var\(--ql-disc-motion, paused\) !important/);
  assert.equal((css.match(/animation:\s*ql-fm-vinyl-spin\b/g) ?? []).length, 1);
  assert.match(css, /@keyframes ql-fm-vinyl-spin\s*\{\s*from \{ rotate: 0deg; \}\s*to \{ rotate: 360deg; \}/);
  assert.match(css, /data-ql-shadow='off'[^{}]+\{[^}]+--ql-disc-current: none/);
});

test("ridge keys follow the native transport and FM independently without replacing loading spinners", () => {
  assert.match(css, /& \.radio-hero \.radio-play,\s*& \.player-bar button\.player-toggle \{ --ql-play-fill: var\(--ql-accent\);/);
  assert.match(css, /\.player-toggle:is\(:hover, :focus-visible, :active\) \{\s*--ql-play-fill: var\(--ql-play-key\);/);
  const pause = css.match(/\.player-toggle\[aria-label='暂停'\],([^{}]+)\{([^{}]+)\}/);
  assert.ok(pause, "the bottom bar follows the global transport");
  assert.match(pause[1], /\.radio-play\[aria-label='暂停私人 FM'\]/);
  assert.match(pause[1], /\.radio-disc\.is-current:not\(\.fm-disc-leave-active\) > \.radio-vinyl\[aria-label\^='暂停 '\]/);
  assert.match(pause[1], /\.radio-play:not\(\[aria-label\],/);
  assert.match(pause[2], /--ql-ridge-shape:/);
  assert.match(css, /:not\(\.is-loading, \[aria-busy='true'\]\) > svg\s*\{[^{}]*mask: var\(--ql-ridge-shape\)/);
  assert.match(css, /\.radio-play-spinner\s*\{[^{}]*border-top-color: currentColor/);
  assert.match(css, /\.radio-hero \.radio-play\s*\{[^{}]*grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(css, /@media \(prefers-reduced-motion: no-preference\)\s*\{[^{}]*data-ql-perf='off'[^{}]*\.radio-play:not\([^)]*\.is-loading[^)]*\)\s*\{\s*&::before \{ animation: var\(--ql-wave-motion, none\)/);
});

test("material settings expose effective states without losing stored preferences", async () => {
  const { activate } = await import("../index.js");
  const presets = [];
  const settings = { value: {} };
  const useTheme = () => ({
    settings,
    updateSettings: (update) => { settings.value = update; },
  });
  const h = (tag, attributes, children) => ({
    tag,
    attributes: Array.isArray(attributes) || typeof attributes !== "object" ? {} : attributes,
    children: children === undefined && Array.isArray(attributes) ? attributes : [children].flat(),
  });
  activate({ vue: { ...mockVue, h }, theme: { useTheme, register: (x) => presets.push(x) } });
  const walk = (el) => el?.tag ? [el, ...el.children.flatMap(walk)] : [];
  for (const preset of presets) {
    settings.value = { ...preset.settings.defaults, glow: 47, iconTitlebar: false };
    const render = preset.settings.component.setup();
    const get = (label) => walk(render()).find((x) => x.attributes["aria-label"] === label).attributes;
    const links = walk(render()).filter((x) => x.tag === "a");
    assert.deepEqual(
      links.map((link) => link.attributes.href).sort(),
      [
        "https://github.com/zhonglixun/echomusic-clear-glass-theme",
        "https://github.com/zhonglixun/echomusic-clear-glass-theme/issues",
      ],
    );
    for (const link of links) {
      assert.equal(link.attributes.target, "_blank");
      assert.equal(link.attributes.rel, "noopener noreferrer");
    }
    const before = { ...settings.value };
    get("性能模式").onClick();
    for (const name of ["卡片立体阴影", "播放栏透光", "氛围光感"]) assert.equal(get(name).disabled, true);
    assert.equal(get("面板雾白度").disabled, false);
    assert.equal(get("播放栏透光")["aria-checked"], "false");
    assert.equal(settings.value.playerGlass, true);
    assert.equal(get("按钮状态文字")["aria-checked"], "false");
    get("按钮状态文字").onClick();
    assert.equal(settings.value.showStatusBadges, true);
    get("按钮状态文字").onClick();
    assert.equal(settings.value.showStatusBadges, false);
    get("性能模式").onClick();
    assert.deepEqual(settings.value, before);
    get("多彩图标点缀").onClick();
    assert.equal(get("顶部工具").disabled, true);
    get("多彩图标点缀").onClick();
    assert.deepEqual(settings.value, before);
    get("面板雾白度").onInput({ target: { value: "82" } });
    assert.equal(settings.value.surface, 82);
  }
});

test("paper swatches, picker and HEX commit through per-theme settings only", async () => {
  const { activate } = await import("../index.js");
  const entries = [];
  const settings = { value: {} };
  const h = (tag, props, children) => ({ tag, props, children: children ?? props });
  const useTheme = () => ({ settings, updateSettings: (value) => { settings.value = value; } });
  activate({ vue: { ...mockVue, h }, theme: { useTheme, register: (entry) => entries.push(entry) } });
  const walk = (node) => node?.tag
    ? [node, ...(Array.isArray(node.children) ? node.children.flatMap(walk) : [])] : [];
  for (const entry of entries.slice(0, 2)) {
    settings.value = entry.settings.defaults;
    assert.ok(!walk(entry.settings.component.setup()()).some((el) => el.props?.class === "ql-palette"));
  }
  const paper = entries[2];
  settings.value = { ...paper.settings.defaults, performanceMode: true };
  const render = paper.settings.component.setup();
  const find = (name) => walk(render()).find((el) =>
    el.props?.["aria-label"] === name || el.children === name).props;
  const swatches = () => walk(render()).filter((el) => el.props?.["aria-label"]?.startsWith("主题色 · "));
  assert.equal(swatches().length, 14);
  assert.equal(new Set(swatches().map((el) => el.props.style["--swatch"])).size, 14);
  assert.equal(find("主题色 · 风铃蓝").style["--swatch"], "#6292ff");
  assert.equal(find("主题色 · 新叶绿").style["--swatch"], "#2fbe6f");
  for (const { variants } of entries.slice(0, 2)) {
    assert.ok(!swatches().some(({ props }) => props.style["--swatch"] === variants.light.accent));
  }
  for (const { props } of swatches()) {
    props.onClick();
    assert.equal(settings.value.paperAccent, props.style["--swatch"]);
    assert.equal(paper.settings.validate(settings.value), true);
    assert.equal(swatches().filter((el) => el.props["aria-pressed"] === "true").length, 1);
  }
  find("自定义留白主题色").onChange({ target: { value: "#975214" } });
  const field = find("主题色 HEX");
  field.onInput({ target: { value: "not-hex" } });
  field.onBlur();
  assert.equal(settings.value.paperAccent, "#975214");
  assert.equal(find("主题色 HEX")["aria-invalid"], "true");
  field.onInput({ target: { value: "B730AE" } });
  field.onKeydown({ key: "Enter", preventDefault() {} });
  assert.equal(settings.value.paperAccent, "#b730ae");
  const reopened = walk(paper.settings.component.setup()());
  assert.equal(reopened.find((el) => el.props?.["aria-label"] === "主题色 HEX").props.value, "#B730AE");
  find("恢复默认").onClick();
  assert.deepEqual(settings.value, { ...paper.settings.defaults, performanceMode: true });
});

test("paper follows explicit host overrides and releases its colors when switching themes", async (t) => {
  const { activate } = await import("../index.js");
  const { document } = fmFixture(t);
  const root = document.documentElement;
  const styles = new Map();
  root.style = {
    setProperty: styles.set.bind(styles), getPropertyValue: styles.get.bind(styles),
    removeProperty: styles.delete.bind(styles),
  };
  root.classList = { contains: () => false, add() {}, remove() {} };
  document.getElementById = () => null;
  document.querySelectorAll = () => [];
  const entries = [];
  const host = { accentMode: "theme" };
  const theme = { settings: { value: { paperAccent: "#8054dd" } }, accentColor: { value: "#008df6" } };
  let apply, clear;
  activate({
    vue: { ...mockVue, onMounted: (fn) => { apply = fn; }, onBeforeUnmount: (fn) => { clear = fn; } },
    theme: { register: (entry) => entries.push(entry), useTheme: () => theme },
    stores: { theme: host },
  });
  const mount = (entry) => {
    const render = entry.decorations.background.setup();
    assert.equal(render()[2].find(([tag]) => tag === "style")?.[2], fm.ICON_CSS);
    apply();
    return clear;
  };
  const [mint, sky, paper] = entries;
  const releaseMint = mount(mint);
  const releasePaper = mount(paper);
  releaseMint();
  assert.equal(styles.get("--ql-accent"), "#8054dd");
  assert.equal(styles.has("--ql-accent-2"), false);
  for (const source of ["cover", "custom"]) {
    host.accentMode = source;
    apply();
    assert.equal(styles.get("--ql-accent"), theme.accentColor.value);
    assert.equal(theme.settings.value.paperAccent, "#8054dd");
  }
  host.accentMode = "theme";
  apply();
  assert.equal(styles.get("--ql-accent"), "#8054dd");
  const releaseSky = mount(sky);
  releasePaper();
  assert.equal(root.dataset.qlTint, "sky");
  assert.equal(styles.has("--ql-on-accent"), false);
  assert.equal(styles.has("--ql-accent-2"), true);
  releaseSky();
  assert.equal(styles.size, 0);
});

test("all three themes share the adjustable sheet recipe with independent day and night colors", () => {
  for (const surface of ["panel-surface", "card-surface", "card-surface-hover"]) {
    const recipes = [...css.matchAll(new RegExp(`--ql-frost-${surface}:\\s*([^;]+);`, "g"))];
    assert.equal(recipes.length, 1, `avoid divergent ${surface} rules for individual tints`);
    const gradient = recipes[0][1];
    assert.match(gradient, /var\(--ql-sheet-light\)/);
    assert.match(gradient, /var\(--ql-sheet-shade\)/);
    assert.equal(gradient.match(/var\(--ql-fog-adjust\)/g)?.length, gradient.match(/rgb\(/g)?.length);
  }
  const shades = new Map();
  for (const [, selector, rgb] of css.matchAll(/(html\.ql-theme-active[^{]*?)\s*\{[^{}]*?--ql-sheet-shade:\s*([\d ]+);/g)) {
    const mode = selector.includes(".dark") && !selector.includes(":not(.dark)") ? "dark" : "light";
    const tint = selector.match(/data-ql-tint='(\w+)'/)?.[1] ?? "mint";
    shades.set(`${mode}/${tint}`, rgb.trim().split(/\s+/).map(Number));
  }
  for (const mode of ["dark", "light"]) {
    const mint = shades.get(`${mode}/mint`);
    const sky = shades.get(`${mode}/sky`);
    assert.ok(mint && sky);
    assert.ok(sky[2] - sky[1] > mint[2] - mint[1], `${mode}: sky must be bluer than mint`);
  }
  for (const tint of ["mint", "sky", "paper"]) {
    assert.ok(Math.max(...shades.get(`dark/${tint}`)) < Math.min(...shades.get(`light/${tint}`)));
  }
});

test("illustrations never intercept clicks or animate, and disappear in performance mode", () => {
  for (const target of [".profile-overview .profile-growth-card::after", ".user-info-card, .profile-overview)::before",
    ".recommendation-panel[data-card='daily']::before"]) {
    const rule = css.split(`${target} {`)[0];
    assert.ok(rule.length < css.length, target);
    assert.ok(rule.slice(rule.lastIndexOf("}")).includes("data-ql-perf='off'"));
    const body = css.slice(rule.length + target.length + 2).split("}")[0];
    assert.match(body, /pointer-events: none/);
    assert.match(body, /var\(--ql-glow-alpha\)/);
    assert.doesNotMatch(body, /\b(?:animation|filter|backdrop-filter):/);
  }
});

test("discovery pages keep the player gap at the end of scrollable content in all themes", () => {
  assert.match(css, /html\.ql-theme-active \.main-content :is\(\.home-view, \.explore-view\) \{\s*padding-bottom: 16px;/);
  assert.match(css, /\.main-workspace \{\s*gap: 0 !important;/);
});

test("paper separates page and section headings without resizing media or collapsing titles", () => {
  const titles = css.match(/html\.ql-theme-active\[data-ql-tint='paper'\] \{\s*& :is\(\s*\.home-title,[^]*?\n}/)?.[0];
  assert.ok(titles);
  assert.match(titles, /\.explore-title[^{]*\{[^}]*26px\);[^}]*font-weight: 700;/);
  assert.match(titles, /\.recommendation-panel [^{]*h3,[^{]*\.playlist-collection-section [^{]*h2[^{]*\{[^}]*19px\);[^}]*font-weight: 600;/);
  assert.match(titles, /\.home-recommend-header,[^{]*\{[^}]*margin-bottom: 24px;/);
  assert.match(titles, /\.fm-pool-tabs \{ margin-inline-start: 0;/);
  assert.doesNotMatch(titles, /\.sliver-header|\.song-title|\.radio-title|[,(]\s*h[123]\b/);
});

test("paper shares one recommendation header and body across the home catalog except FM", () => {
  const panels = css.match(/& \.home-cards > \.recommendation-panel:not\(\[data-card='fm'\]\) \{[^]*?\n  }/)?.[0];
  assert.ok(panels, "style the shared panel, not just the daily key");
  assert.doesNotMatch(panels, /data-card='(?:daily|3001)'/);
  assert.match(panels, /& > \.flex-col > \.relative \{\s*isolation: isolate;\s*&::before \{[^}]*background: var\(--ql-paper-sheet\);[^}]*pointer-events: none/);
  assert.match(panels, /& h3 ~ button\[aria-label='播放'\] \{[^}]*width: 41px/);
  assert.match(panels, /\.grid > :has\(> \.recommendation-song-row\) \{\s*align-content: center;/);
  assert.match(panels, /\.flex-col:has\(button\[aria-expanded\]\) \{\s*flex-flow: row wrap;/);
  assert.doesNotMatch(panels, /\b(?:height|grid-template-columns|overflow):/);
});

test("static play keys stay separate from row overlays and the global pause state", () => {
  const block = css.match(/@media \(forced-colors: none\)\s*\{\s*html\.ql-theme-active :is\(([^{}]+?)\):not\(\.is-loading, \[aria-busy='true'\]\) > svg/);
  assert.ok(block);
  for (const key of [".action-row-wrap > button.action-btn.primary", ".batch-actions > button.batch-action.primary",
    ".sliver-collapsed-actions > button.action-icon.text-primary-text:not([aria-haspopup], [aria-pressed])",
    ".recommendation-panel h3 ~ button[aria-label='播放']"]) {
    assert.ok(block[1].includes(key), key);
  }
  assert.doesNotMatch(block[1], /row-play-btn|recommendation-song-row/);
  // A selected Favorites filter has the very same accent classes as Play.
  assert.equal(block[1].match(/\.sliver-collapsed-actions/g)?.length, 1);
  assert.doesNotMatch(css, /\.profile-growth-fill\s*\{[^}]*\bwidth:/);
  assert.doesNotMatch(css, /\.recommendation-song-row\s*\{[^{}]*\b(?:height|padding|transform):/);
});

test("cover lyrics keep their own text polarity when it differs from the library", () => {
  assert.match(css, /\.song-list-row \.song-title\)\s*\{\s*color: var\(--ql-text\)/);
  assert.doesNotMatch(css, /(?:html\.ql-theme-active\s+|:is\(|,\s*)\.song-title\b/);
  assert.match(css, /\.song-list-row\.is-active \.song-title\s*\{\s*color: var\(--ql-accent-strong\)/);
});

test("beta.5 classification, cast and daily actions keep host geometry and state", () => {
  const cards = css.slice(css.indexOf("html.ql-theme-active .favorite-classification-dialog {")).split("\n}")[0];
  assert.match(cards, /\.classification-card\s*\{/);
  assert.match(cards, /&\.is-selected/);
  assert.match(cards, /\[aria-busy='true'\]/);
  assert.match(cards, /:focus-visible\s*\{\s*border-color: var\(--ql-accent-strong\)/);
  assert.doesNotMatch(cards, /(?:height|width|gap|padding|margin|position|transform|display):/);
  assert.doesNotMatch(css, /\.classification-(?:row|virtual-space|native-scroll)\b|\.xiaomi-qr-(?:button|mask)\b/);
  assert.match(css, /\.cast-groups button\.cast-device, \.cast-panel button\.cast-device-row/);
  const modes = css.split(".xiaomi-mode-btn {")[1]?.split("\n}")[0];
  assert.match(modes, /&\.active\s*\{[^}]*--ql-key-cap/);
  const vip = css.split("[aria-label='加载 VIP 额外 30 首每日推荐']")[1]?.split("\n  }")[0];
  assert.match(vip, /:disabled:not\(:has\(> \.animate-spin\)\)/);
  assert.match(vip, /> \.animate-spin\s*\{\s*position: absolute/);
});

test("FM keeps feedback neutral and reserves danger for the blacklist action", () => {
  assert.match(css, /\.is-danger,\s*html\.ql-theme-active \.song-context-item\[data-action='blacklist'\]\s*\{[^{}]*--control-danger-text/);
  assert.doesNotMatch(css, /\[data-action='dislike'\]/);
  assert.match(css, /&:not\(:disabled, \[aria-disabled='true'\]\):hover\s*\{[^}]*--control-danger-hover-bg/);
});

test("status badges default to color-only feedback", () => {
  const badges = css.match(
    /html\.ql-theme-active\[data-ql-badges='hidden'\][^{}]*:is\(\.playerbar-action-badge, \.playerbar-more-badge\)\s*\{[^}]+\}/,
  )?.[0];
  assert.ok(badges);
  assert.match(badges, /:is\(\.player-bar, \.lyric-bar, \.playerbar-more-popover\)/);
  assert.match(badges, /\.playback-action, \.playerbar-use-item/);
  assert.match(badges, /\.playerbar-action-badge, \.playerbar-more-badge/);
  for (const label of [
    "开启桌面歌词", "关闭桌面歌词", "开启动态歌词壁纸", "关闭动态歌词壁纸",
    "开启任务栏歌词", "关闭任务栏歌词", "AB 循环", "投放", "正在投放到",
  ]) assert.ok(badges.includes(label), label);
  assert.doesNotMatch(badges, /音质|队列|badge-accent|badge-muted/);
  assert.match(script, /setData\(root, 'qlBadges', settings\.showStatusBadges \? 'shown' : 'hidden'\)/);
  assert.match(script, /delete root\.dataset\.qlBadges/);
  assert.match(script, /'按钮状态文字'/);
  assert.match(script, /关闭时仅以强调色表示/);
  assert.match(css, /:is\(\.fm-pool-tabs, \.radio-strategy-switch\) \.custom-tab-slider\s*\{\s*visibility: hidden !important/);
  assert.match(css, /\.song-list-row\.is-context-target/);
  assert.match(css, /\.song-search-clear::after/);
});

test("navigation preserves the current location independently of icon colors", () => {
  const rail = css.match(/\.sidebar\.is-rail :is\(\.sidebar-rail-item,[^]*?\n}/)?.[0];
  assert.ok(rail);
  assert.match(rail, /aria-current='page'/);
  assert.match(rail, /&::before\s*\{[^}]*pointer-events: none;[^}]*background: var\(--ql-accent-strong\)/);
  assert.match(css, /:is\(\.sidebar-item-label, \.shortcut-label\) \{ font-weight: 600/);
  assert.match(css, /:not\(:has\(> \.sidebar-playlist-action:active\)\)/);
  assert.match(css, /\.comment-main-tab-list,[^{]*> \.tab-trigger/);
  assert.doesNotMatch(css, /\.comment-page \.comment-main-tab-trigger/);
});

test("all themes exclude only the empty favorites count slot from the underline", () => {
  assert.match(css, /html\.ql-theme-active \.favorites-tab-list > \.tab-trigger:has\(> \.badge-label > \.count-slot:empty\) > \.active-line \{\s*width: calc\(100% - 30px - 4px\);\s*}/);
});

test("More uses toggle state, not arbitrary accent badges or the visibility setting", () => {
  const menu = css.match(/\.playerbar-more-popover \.playerbar-use-item,[^]*?\n}/)?.[0];
  assert.ok(menu);
  assert.match(menu, /弹幕已开启 · 设置与发送/);
  assert.match(menu, /:is\(\[aria-label='AB 循环'\], \[aria-label='投放'\]\):has\(> \.playerbar-more-badge\.badge-accent\)/);
  assert.match(menu, /&:hover \{ background-color: var\(--ql-selected-over\)/);
  assert.doesNotMatch(menu, /音质|队列|data-ql-badges/);
  assert.match(css, /\.lyric-bar \.playback-action,[^{]*:focus-visible\s*\{\s*--ql-focus-ink: var\(--color-primary-text\)/);
});

test("song interactions preserve playing layers, favorite semantics and native row metrics", () => {
  const current = css.match(/\.song-list-row\.is-active\s*\{([^}]*)}/)?.[1];
  assert.ok(current);
  assert.match(current, /background-image: var\(--ql-active-row-bg\)/);
  assert.doesNotMatch(current, /\b(?:height|padding|margin|transform|background):/);
  assert.doesNotMatch(css, /\.dark \.song-list-row\.is-active\s*\{[^}]*background:/);
  assert.match(css, /:active:not\(:has\(button:active, a:active, \.song-list-row-inner \.cursor-pointer:active\)\)/);
  assert.match(css, /\.song-actions button:not\(\.song-action-favorite\):enabled/);
  assert.match(css, /\.song-action-favorite\[aria-pressed='true'\] svg\s*\{\s*color: var\(--ql-heart\)/);
});

test("busy, disabled and keyboard feedback remain distinct without pointer listeners", () => {
  assert.match(css, /:not\(\s*:where\(\.quality-popover \.pm-item:is\(\.is-pending, \.is-loading, \.is-locked\)\)/);
  assert.match(css, /cursor: var\(--ql-disabled-cursor, not-allowed\)/);
  for (const state of ["&:has(> .animate-spin)", "&[aria-busy='true']", "&.connecting"]) {
    const rule = css.split(state + " {")[1]?.split("}")[0];
    assert.ok(rule?.includes("--ql-disabled-cursor: wait"), state);
  }
  assert.match(css, /@layer base\s*\{[^{}]*\.mini-queue-item:focus-visible[^{}]*\{[^}]*outline: 2px solid/);
  assert.doesNotMatch(script, /addEventListener\(['"](?:pointer|mouse)(?:over|enter|move|leave)/);
});

test("the welcome choice stays marked when hovering an alternative", () => {
  assert.match(script, /\.ql-pick\[aria-pressed=false\]:enabled:hover\s*\{[^}]*1px/);
  assert.match(script, /\.ql-pick\[aria-pressed=true\]\s*\{[^}]*2px var\(--ridge\)/);
  assert.match(script, /selected \? h\('span', \{ class: 'ql-current-label' \}, '使用中'\)/);
  assert.match(script, /\.ql-pick:enabled:active \.ql-pick-scenery/);
});

test("notice keeps the logo and first three highlights visible, with all others expandable", () => {
  assert.match(script, /ctx\.descriptor\??\.iconUrl/);
  assert.match(script, /list\(note\.items\.slice\(0, 3\)\)/);
  assert.match(script, /list\(note\.items\.slice\(3\)\)/);
  assert.match(script, /h\('details', \{ class: 'qle-update-more'/);
  assert.match(script, /lastSeenVersion/);
});

test("release metadata and upgrade notice stay in sync", async () => {
  const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.version, manifest.version);
  assert.ok(script.includes("'" + manifest.version + "': {"));
  assert.ok(script.includes("title: '晴岚 · " + manifest.version + "'"));
});

test("README uses the current plugin name and ships its local previews", async () => {
  const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");
  assert.ok(readme.includes("# " + manifest.name));
  const images = new Set(Array.from(readme.matchAll(/(?:src(?:set)?="|\]\()(\.\/[^")]+\.(?:svg|webp|png))/g),
    (match) => match[1]));
  assert.ok(images.has("./" + manifest.icon));
  for (const file of images) await access(new URL("../" + file, import.meta.url));
});

test("FM controls and discs share one presentation on both routes", () => {
  assert.ok(script.includes("fmView?.querySelector('.fm-play-section')"));
  assert.ok(script.includes('cards?.querySelector(\'.recommendation-panel[data-card="fm"]\')'));
  assert.ok(css.includes(":is(.recommendation-panel[data-card='fm'], .personal-fm-view .fm-play-section)"));
  for (const selector of [".radio-card", ".radio-play", ".radio-dislike", ".radio-mode-switch",
    ".radio-vinyl", ".radio-vinyl-core"]) {
    assert.ok(css.includes(".radio-hero " + selector + " {"), selector);
  }
  assert.doesNotMatch(css, /\.recommendation-panel\[data-card='fm'\] \.radio-/);
  assert.match(css, /:is\(\.fm-pool-tabs, \.radio-strategy-switch\) \.custom-tab-slider/);
});

test("new-song toolbar does not paint across the scrolling viewport", () => {
  assert.match(css, /\.new-song-container \.new-song-toolbar::before,\s*html\.ql-theme-active \.new-song-container \.new-song-toolbar::after\s*\{\s*content: none !important;/);
});

test("2.3.4-beta.4 additions inherit the theme without touching native layouts", () => {
  // New pages and dialogs.
  for (const selector of [
    ".song-data-panel .metrics-grid",
    ".song-data-panel .chart-tooltip",
    ".song-interaction-panel .memory-card",
    ".song-interaction-panel .singer-memory-avatar",
    ".artist-hotword-hero",
    ".artist-hotword-bubble.is-active",
    ".artist-memory-overview",
    ".artist-cooperate-item",
    ".stem-mix-card.is-enabled",
    ".stem-mix-slider .echo-slider-thumb",
    ".ab-loop-preview",
    ".ab-loop-point-button",
    ".domain-affinity-dialog .affinity-score-row",
    ".domain-affinity-dialog .affinity-network-option.is-selected",
    ".song-achievement-item",
  ]) {
    assert.ok(css.includes(selector), selector);
  }
  assert.match(css, /\.chart-tooltip\s*\{[^}]*background: var\(--ql-update-surface\) !important/);
  assert.match(css, /\.stem-mix-slider \.echo-slider-thumb\s*\{[^}]*background: var\(--control-thumb-bg\) !important/);
  assert.match(css, /html\.ql-theme-active\.dark \.artist-hotword-bubble\.is-active[^{]*\{[^}]*color: var\(--ql-on-primary\) !important/);
  assert.match(css, /\[data-ql-perf='on'\] \.ktv-effect-pill\s*\{[^}]*backdrop-filter: none !important/);
  // These additions change paint only; virtual lists, stack rules and component widths stay with the host.
  const newSurfaceRules = css.slice(css.indexOf("EchoMusic 2.3.4-beta.4：新增数据"));
  assert.doesNotMatch(newSurfaceRules, /\.metrics-grid\s*\{[^}]*(width|height|position:|display:)/);
  assert.doesNotMatch(newSurfaceRules, /\.memory-card\s*\{[^}]*(width|height|position:|display:)/);
  assert.doesNotMatch(newSurfaceRules, /\.artist-hotword-bubble[^{]*\{[^}]*(position:|width:|height:|font-size:)/);
});

test("repo and feedback entries stay reachable from the installed card and settings", () => {
  assert.match(script, /const PLUGIN_REPO_URL = 'https:\/\/github\.com\/zhonglixun\/echomusic-clear-glass-theme'/);
  assert.match(script, /const PLUGIN_FEEDBACK_URL = PLUGIN_REPO_URL \+ '\/issues'/);
  assert.match(script, /function createRepoAction\(ctx\)/);
  assert.match(script, /className: 'ql-card-repo-host'/);
  assert.match(script, /target: '_blank',\s+rel: 'noopener noreferrer'/);
  assert.match(script, /'soft-secondary-action echo-button-sized echo-button-standard echo-button-control echo-button-secondary'/);
  assert.match(script, /onClick: \(\) => openExternalUrl\(PLUGIN_FEEDBACK_URL\)/);
  assert.match(script, /ipc\.send\('open-external', url\)/);
  assert.match(script, /\.ql-repo-action\s*\{\s*gap: 4px;\s*\}/);
  assert.match(script, /'GitHub 仓库', PLUGIN_REPO_URL/);
  assert.match(script, /'问题反馈', PLUGIN_FEEDBACK_URL/);
  assert.match(script, /h\('h3', '帮助与反馈'\)/);
  assert.match(css, /html\.ql-theme-active \.ql-appearance \.ql-link-button\s*\{/);
  assert.match(css, /html\.ql-theme-active \.ql-appearance \.ql-link-button-primary\s*\{/);
});
