import assert from "node:assert/strict";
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

test("registers exactly the two public themes", async () => {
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
    ["qinglan-mint", "qinglan-sky"],
  );
  for (const theme of registrations) {
    assert.ok(theme.variants.light);
    assert.ok(theme.variants.dark);
    assert.equal(theme.settings.validate(theme.settings.defaults), true);
    assert.equal(theme.settings.defaults.performanceMode, false);
  }
  const [mint, sky] = registrations;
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
});

test("critical CSS contracts remain active", () => {
  assert.match(css, /html\.ql-theme-active/);
  assert.match(css, /\.action-icon:not\(\.playback-action\)/);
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


test("FM uses the full current title as the delimiter and leaves empty tips alone", async () => {
  const isolated = await import("data:text/javascript;base64," +
    Buffer.from(script + "\nexport { fmTrackParts };").toString("base64"));
  const split = isolated.fmTrackParts;
  assert.deepEqual(split("暂停 雪 · 光", "雪 · 光 · A · B"), ["雪 · 光", "A · B"]);
  assert.deepEqual(split("播放 新歌", "新歌 · 歌手"), ["新歌", "歌手"]);
  assert.equal(split("", "猜你喜欢 · 根据口味"), null);
  assert.equal(split("播放 上首", "下首 · 歌手"), null);
  assert.equal(split("播放 新歌", "新歌 · "), null);
  assert.match(css, /data-ql-perf='off'[^{}]+\.is-current \.radio-vinyl-core\.is-spinning/);
  assert.match(css, /data-ql-perf='on'[^{}]+\.radio-vinyl-core\s*\{\s*animation: none/);
  assert.match(css, /data-ql-shadow='off'[^{}]+\{[^}]+--ql-disc-current: none/);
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
    const before = { ...settings.value };
    get("性能模式").onClick();
    for (const name of ["卡片立体阴影", "播放栏透光", "氛围光感"]) assert.equal(get(name).disabled, true);
    assert.equal(get("面板雾白度").disabled, false);
    assert.equal(get("播放栏透光")["aria-checked"], "false");
    assert.equal(settings.value.playerGlass, true);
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

test("four variants share adjustable surfaces and only quiet the three idle overlay badges", () => {
  const surfaces = [...css.matchAll(/--ql-frost-(?:panel|card)-surface:\s*([^;]+);/g)];
  assert.ok(surfaces.length >= 6);
  for (const match of surfaces) assert.match(match[1], /var\(--ql-fog-adjust\)/);
  const badges = css.match(/[^{}]*\.playerbar-action-badge\.badge-muted\s*\{[^}]+\}/)?.[0];
  assert.ok(badges);
  for (const label of ["开启桌面歌词", "开启任务栏歌词", "开启动态歌词壁纸"]) assert.ok(badges.includes(label));
  assert.match(badges, /:hover, :focus-visible/);
  assert.doesNotMatch(badges, /音质|播放队列/);
  assert.match(css, /:is\(\.fm-pool-tabs, \.radio-strategy-switch\) \.custom-tab-slider\s*\{\s*visibility: hidden !important/);
  assert.match(css, /\.song-list-row\.is-context-target/);
  assert.match(css, /\.song-search-clear::after/);
  assert.match(css, /\.is-danger:not\(:disabled/);
});

test("notice keeps the logo and first three highlights visible, with all others expandable", () => {
  assert.match(script, /ctx\.descriptor\??\.iconUrl/);
  assert.match(script, /list\(note\.items\.slice\(0, 3\)\)/);
  assert.match(script, /list\(note\.items\.slice\(3\)\)/);
  assert.match(script, /h\('details', \{ class: 'qle-update-more'/);
  assert.match(script, /href: note\.repo/);
  assert.match(script, /lastSeenVersion/);
});

test("release metadata and upgrade notice stay in sync", async () => {
  const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.version, manifest.version);
  assert.ok(script.includes("'" + manifest.version + "': {"));
  assert.ok(script.includes("title: '晴岚 · " + manifest.version + "'"));
});

test("FM controls and discs share one presentation on both routes", () => {
  assert.ok(script.includes("fmView?.querySelector('.fm-play-section')"));
  assert.ok(script.includes('cards?.querySelector(\'.recommendation-panel[data-card="fm"]\')'));
  assert.ok(css.includes(":is(.recommendation-panel[data-card='fm'], .personal-fm-view .fm-play-section)"));
  for (const selector of [".radio-card", ".radio-play", ".radio-dislike", ".radio-mode-switch",
    ".radio-vinyl", ".radio-disc.is-current .radio-vinyl-core.is-spinning"]) {
    assert.ok(css.includes(".radio-hero " + selector + " {"), selector);
  }
  assert.doesNotMatch(css, /\.recommendation-panel\[data-card='fm'\] \.radio-/);
  assert.match(css, /:is\(\.fm-pool-tabs, \.radio-strategy-switch\) \.custom-tab-slider/);
});

test("new-song toolbar does not paint across the scrolling viewport", () => {
  assert.match(css, /\.new-song-container \.new-song-toolbar::before,\s*html\.ql-theme-active \.new-song-container \.new-song-toolbar::after\s*\{\s*content: none !important;/);
});
