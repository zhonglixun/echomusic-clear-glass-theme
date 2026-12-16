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

