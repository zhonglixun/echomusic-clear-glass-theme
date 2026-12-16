const PLUGIN_ID = 'clear-glass-theme';
const ACTIVE_CLASS = 'ql-theme-active';
const RANKING_SHORTCUT_ICON = `
  <g data-ql-ranking-glyph="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
    <path d="M4 22h16"/>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
  </g>
`;

const SHORTCUT_ICON_KEY_BY_LABEL = {
  '歌曲推荐': 'home',
  '为您推荐': 'home',
  '推荐歌单': 'explore',
  '探索发现': 'explore',
  '分类歌单': 'playlist-categories',
  '新歌速递': 'new-song',
  '歌手推荐': 'artist-recommendations',
  '免费听': 'free-listen',
  '刷歌': 'discover-flow',
  '私人 FM': 'personal-fm',
  '每日推荐': 'recommend',
  '排行榜': 'ranking',
  '已购音乐': 'purchased',
  '一起听': 'listen-together',
};

const DISCOVERY_CARD_KEY_BY_TITLE = {
  '私人 FM': 'fm',
  '每日推荐': 'daily',
  '私人专属好歌': '3001',
  '风格推荐': 'style',
  '新歌速递': 'new',
  '喜欢这首歌的 TA 也喜欢': '3014',
  '潮流尝鲜': '3005',
  '小众宝藏佳作': '3004',
  'VIP 专属推荐': '3006',
  '曲风盲盒·随机心动': '3103',
  '喜欢「…」的 TA 也喜欢': '3102',
  '概念免费听': '3107',
  '概念 er 新推': '3101',
};

const UPDATE_NOTES = {
  '1.9.0': {
    title: '晴岚 · 1.9.0',
    summary: '适配 EchoMusic 2.3.4 新版界面，并重做首页私人 FM 与推荐面板图标体系。',
    repo: 'https://github.com/zhonglixun/echomusic-clear-glass-theme',
    items: [
      '适配 EchoMusic 2.3.4 新版首页推荐面板、推荐歌单分组、管理推荐与添加到弹窗，以及侧栏新增入口。',
      '首页私人 FM 重做为主题柔光卡与渐变唱片，补充半透层次、主题播放控制、音频柱与当前曲目旋转状态。',
      '当前播放的 FM 唱片会随播放状态匀速旋转，暂停时停在当前角度。',
      '推荐面板与「管理推荐」补齐功能语义图标，新增歌曲推荐、推荐歌单、分类歌单、新歌速递、歌手推荐、已购音乐和私人 FM 配色。',
      '更多应用、添加快捷入口、侧栏布局面板、折叠窄轨与固定顶栏图标保持同一功能同色。',
      '清理「添加到」弹窗中播放队列的异常虚线外壳，统一队列与歌单的普通、悬停和选中状态。',
      '同步新版进度条、提示浮层、内容面板与推荐歌曲行材质，修正新版界面的状态衔接。',
    ],
  },
  '1.8.1': {
    title: '晴岚 · 1.8.1',
    summary: '晴空深色与入口图标完成统一，背景恢复更干净的轻盈呼吸。',
    repo: 'https://github.com/zhonglixun/echomusic-clear-glass-theme',
    items: [
      '晴空深色改用独立蓝灰中性色：背景、侧栏、卡片、浮层与播控栏不再残留薄荷青。',
      '首页排行榜卡将 TOP 文本替换为与侧栏一致的奖杯图标，同一功能保持统一识别。',
      '背景收掉重叠云斑和乳白中间层，只以单层合成透明度恢复低开销呼吸。',
      '补齐更多应用、添加快捷入口、侧栏布局面板与折叠窄轨中的重复图标配色，并同步设置说明。',
      '排行榜金色提亮，浅色首页 TOP 方块同步调整。',
    ],
  },
  '1.8.0': {
    title: '晴岚 · 1.8.0',
    summary: '性能架构重构与材质体系重做合并发布，界面更轻、更清晰。',
    repo: 'https://github.com/zhonglixun/echomusic-clear-glass-theme',
    items: [
      '性能架构重构：移除持续动画与全屏装饰层，毛玻璃节点从 55 个降至侧栏、播放栏和真实弹层等固定区域。',
      '背景保留静态多色柔雾与清透氛围，同时减少合成层和滚动开销。',
      '薄荷绿 / 晴空蓝 × 浅色 / 深色四套外观统一升级，名称与图标同步标识双色主题。',
      '卡片材质重做：采用近实色奶白纸面、中性柔和阴影和极轻雾透感，减少彩色阴影与内高光。',
      '浅色与深色播控栏分别优化轮廓，晴空深色改用蓝色强调，不再偏绿。',
      '功能卡恢复可见 hover，常用功能、排行榜、每日推荐和分区图标继续对齐。',
      '外观调整继续提供性能模式、卡片阴影、播放栏、透明度和分区图标开关。',
    ],
  },
};

const UPDATE_NOTICE_CSS = `
  .qle-update-overlay {
    position: fixed;
    inset: 0;
    z-index: 2147483000;
    display: grid;
    place-items: center;
    padding: 20px;
    background: color-mix(in srgb, var(--ql-text, #17363d) 13%, transparent);
  }

  .qle-update-dialog {
    position: relative;
    width: min(430px, calc(100vw - 40px));
    box-sizing: border-box;
    padding: 24px 24px 20px;
    border: 1px solid var(--ql-card-edge, rgba(63, 99, 108, 0.18));
    border-radius: 20px;
    background: var(--ql-update-surface, #fbfdfc);
    color: var(--ql-text, #17363d);
    box-shadow: var(--ql-elevation-3, 0 22px 48px rgba(25, 58, 66, 0.18));
    font-family: inherit;
  }

  .qle-update-kicker {
    margin-bottom: 6px;
    color: var(--ql-accent-strong, #2d60a8);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  .qle-update-title {
    margin: 0;
    font-size: 21px;
    font-weight: 700;
    line-height: 1.25;
  }

  .qle-update-summary {
    margin: 8px 0 16px;
    color: var(--ql-muted, #587177);
    font-size: 13px;
    line-height: 1.65;
  }

  .qle-update-list {
    display: grid;
    gap: 9px;
    margin: 0 0 20px;
    padding: 0;
    list-style: none;
  }

  .qle-update-item {
    position: relative;
    padding-left: 16px;
    color: var(--ql-text, #17363d);
    font-size: 12px;
    line-height: 1.6;
  }

  .qle-update-item::before {
    position: absolute;
    top: 0.62em;
    left: 0;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--ql-accent, #4c87d8);
    content: '';
  }

  .qle-update-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 14px;
  }

  .qle-update-feedback {
    min-width: 0;
    margin: 0;
    color: var(--ql-muted, #587177);
    font-size: 11px;
    line-height: 1.55;
  }

  .qle-update-actions {
    display: flex;
    flex: 0 0 auto;
    gap: 8px;
  }

  .qle-update-repo {
    display: inline-flex;
    min-width: 76px;
    align-items: center;
    justify-content: center;
    padding: 8px 16px;
    border: 1px solid var(--ql-card-edge, rgba(63, 99, 108, 0.18));
    border-radius: 999px;
    color: var(--ql-text, #17363d);
    background: transparent;
    text-decoration: none;
    font-size: 13px;
    font-weight: 600;
    transition:
      color 150ms ease,
      background-color 150ms ease,
      border-color 150ms ease;
  }

  .qle-update-repo:hover {
    border-color: var(--ql-selected-line, rgba(76, 135, 216, 0.34));
    background: color-mix(in srgb, var(--ql-accent, #4c87d8) 8%, transparent);
  }

  .qle-update-confirm {
    min-width: 92px;
    padding: 9px 18px;
    border: 0;
    border-radius: 999px;
    color: var(--ql-on-primary, #ffffff);
    background: var(--ql-accent, #4c87d8);
    cursor: pointer;
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    transition: background-color 150ms ease;
  }

  .qle-update-confirm:hover {
    background: var(--ql-accent-strong, #2d60a8);
  }

  .qle-update-close {
    position: absolute;
    top: 14px;
    right: 14px;
    display: grid;
    width: 28px;
    height: 28px;
    place-items: center;
    border: 0;
    border-radius: 8px;
    color: var(--ql-muted, #587177);
    background: transparent;
    cursor: pointer;
    font: inherit;
    font-size: 17px;
  }

  .qle-update-close:hover {
    color: var(--ql-text, #17363d);
    background: color-mix(in srgb, var(--ql-accent, #4c87d8) 9%, transparent);
  }
`;

let updateNoticeTimer = 0;
let updateNoticeDispose = null;
let updateNoticeCssDispose = null;

const DEFAULT_SETTINGS = {
  surface: 58,
  glow: 62,
  softShadow: true,
  playerGlass: true,
  performanceMode: false,
  colorfulIcons: true,
  iconSidebar: true,
  iconShortcuts: true,
  iconTitlebar: true,
  iconPlayer: true,
  iconContent: true,
};

const layeredBackground = (...layers) => layers.join(',');

const PRESETS = [
  {
    id: 'qinglan-mint',
    title: '晴岚 · 薄荷',
    tint: 'mint',
    accent: '#2f9c84',
    darkAccent: '#82dec5',
    accentStrong: '#1b7462',
    accent2: '#5b92ad',
    accent3: '#c98470',
    accent4: '#8b82c4',
    darkAccent2: '#9bc9df',
    darkAccent3: '#efb4a2',
    darkAccent4: '#c1b8ef',
    shell: '#ebf8f1',
    sidebar: '#f3fbf6',
    main: '#f8fcf9',
    darkShell: '#0d2027',
    darkSidebar: '#112830',
    darkMain: '#132d35',
    darkCard: '#17343c',
    darkElevated: '#193940',
    darkPlayer: '#142e36',
    darkText: '#eefafa',
    darkSecondary: '#a8c4c8',
    darkBorder: '#29464d',
    darkFloatingBackground: '#152f37',
    darkFloatingCard: '#1a3941',
    darkFloatingText: '#effafa',
    darkFloatingSecondary: '#a8c4c8',
    darkFloatingBorder: '#2c4b52',
    darkGradient:
      'linear-gradient(135deg, #0a1c22 0%, #102830 42%, #122b36 72%, #0b1c24 100%)',
    description: '薄荷青背景与浅绿点缀。',
    gradient: layeredBackground(
      'radial-gradient(ellipse 155% 32% at 16% -10%, rgba(85,188,236,0.26) 0%, rgba(255,255,255,0.21) 43%, transparent 82%)',
      'radial-gradient(ellipse 118% 26% at 96% 4%, rgba(143,180,232,0.19) 0%, rgba(255,255,255,0.17) 45%, transparent 84%)',
      'radial-gradient(ellipse 146% 34% at 33% 110%, rgba(96,225,183,0.28) 0%, rgba(255,255,255,0.16) 44%, transparent 84%)',
      'radial-gradient(ellipse 96% 24% at 102% 92%, rgba(245,188,161,0.11) 0%, rgba(255,255,255,0.12) 42%, transparent 86%)',
      'radial-gradient(ellipse 138% 32% at 55% 47%, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0.11) 52%, transparent 88%)',
      'linear-gradient(177deg, #c6e8f8 0%, #d9f0fb 12%, #edf8fc 30%, #fbfdfd 48%, #f4fcf8 64%, #e6f9ef 82%, #eafbf3 100%)',
    ),
  },
  {
    id: 'qinglan-sky',
    title: '晴岚 · 晴空',
    tint: 'sky',
    accent: '#4c87d8',
    darkAccent: '#82b8f4',
    accentStrong: '#2d60a8',
    accent2: '#748fd8',
    accent3: '#cb877c',
    accent4: '#9b87cf',
    darkAccent2: '#a9bdf4',
    darkAccent3: '#efb3aa',
    darkAccent4: '#c8b7f0',
    shell: '#ecf3fe',
    sidebar: '#f4f9ff',
    main: '#f8fbff',
    darkShell: '#0c1726',
    darkSidebar: '#101c2e',
    darkMain: '#132238',
    darkCard: '#18283f',
    darkElevated: '#1b2d47',
    darkPlayer: '#16263b',
    darkText: '#eef5ff',
    darkSecondary: '#afc1d9',
    darkBorder: '#2b425e',
    darkFloatingBackground: '#16263b',
    darkFloatingCard: '#1a2c45',
    darkFloatingText: '#eff6ff',
    darkFloatingSecondary: '#afc1d9',
    darkFloatingBorder: '#2d4563',
    darkGradient:
      'linear-gradient(135deg, #0a1422 0%, #0f1d30 42%, #14243b 72%, #0c1828 100%)',
    description: '天青蓝背景与蓝色点缀。',
    gradient: layeredBackground(
      'radial-gradient(ellipse 155% 32% at 14% -10%, rgba(94,156,234,0.28) 0%, rgba(255,255,255,0.20) 43%, transparent 82%)',
      'radial-gradient(ellipse 122% 27% at 95% 2%, rgba(126,202,238,0.20) 0%, rgba(255,255,255,0.17) 45%, transparent 84%)',
      'radial-gradient(ellipse 146% 34% at 31% 110%, rgba(125,158,232,0.22) 0%, rgba(255,255,255,0.17) 44%, transparent 84%)',
      'radial-gradient(ellipse 102% 25% at 103% 90%, rgba(199,176,236,0.16) 0%, rgba(255,255,255,0.12) 43%, transparent 86%)',
      'radial-gradient(ellipse 96% 22% at 84% 105%, rgba(245,185,165,0.10) 0%, rgba(255,255,255,0.11) 42%, transparent 88%)',
      'radial-gradient(ellipse 140% 32% at 56% 47%, rgba(255,255,255,0.31) 0%, rgba(255,255,255,0.11) 52%, transparent 88%)',
      'linear-gradient(177deg, #c6e2fa 0%, #d9ecfc 12%, #eef7fe 30%, #fbfdff 48%, #f5f7ff 64%, #e9efff 82%, #edf2ff 100%)',
    ),
  },
];

function buildTheme(preset) {
  return {
    id: preset.id,
    title: preset.title,
    description: preset.description,
    type: 'default',
    defaultMode: 'light',
    variants: {
      light: {
        accent: preset.accent,
        tokens: {
          shell: preset.shell,
          sidebar: preset.sidebar,
          main: preset.main,
          card: '#ffffff',
          elevated: '#ffffff',
          player: '#f5fbfb',
          text: '#16363d',
          secondary: '#5b777d',
          border: '#d5e9ea',
        },
        floating: {
          background: '#fbfefe',
          card: '#f1fbfa',
          text: '#16363d',
          secondary: '#5b777d',
          border: '#d5e9ea',
        },
        background: { gradient: preset.gradient },
      },
      dark: {
        accent: preset.darkAccent,
        tokens: {
          shell: preset.darkShell,
          sidebar: preset.darkSidebar,
          main: preset.darkMain,
          card: preset.darkCard,
          elevated: preset.darkElevated,
          player: preset.darkPlayer,
          text: preset.darkText,
          secondary: preset.darkSecondary,
          border: preset.darkBorder,
        },
        floating: {
          background: preset.darkFloatingBackground,
          card: preset.darkFloatingCard,
          text: preset.darkFloatingText,
          secondary: preset.darkFloatingSecondary,
          border: preset.darkFloatingBorder,
        },
        background: { gradient: preset.darkGradient },
      },
    },
  };
}

function normalizeSettings(value) {
  const input = value && typeof value === 'object' ? value : {};
  const glow = Number(input.glow);
  return {
    surface: Math.min(82, Math.max(32, Number(input.surface) || DEFAULT_SETTINGS.surface)),
    glow: Math.min(100, Math.max(0, Number.isFinite(glow) ? glow : DEFAULT_SETTINGS.glow)),
    softShadow: input.softShadow !== false,
    playerGlass: input.playerGlass !== false,
    performanceMode: input.performanceMode === true,
    colorfulIcons: input.colorfulIcons !== false,
    iconSidebar: input.iconSidebar !== false,
    iconShortcuts: input.iconShortcuts !== false,
    iconTitlebar: input.iconTitlebar !== false,
    iconPlayer: input.iconPlayer !== false,
    iconContent: input.iconContent !== false,
  };
}

function validateSettings(value) {
  if (!value || typeof value !== 'object') return false;
  return (
    Number.isFinite(value.surface) &&
    value.surface >= 32 &&
    value.surface <= 82 &&
    Number.isFinite(value.glow) &&
    value.glow >= 0 &&
    value.glow <= 100 &&
    typeof value.softShadow === 'boolean' &&
    typeof value.playerGlass === 'boolean' &&
    typeof value.performanceMode === 'boolean' &&
    typeof value.colorfulIcons === 'boolean' &&
    typeof value.iconSidebar === 'boolean' &&
    typeof value.iconShortcuts === 'boolean' &&
    typeof value.iconTitlebar === 'boolean' &&
    typeof value.iconPlayer === 'boolean' &&
    typeof value.iconContent === 'boolean'
  );
}

function createSettingsComponent(ctx, preset) {
  const { defineComponent, h, ref, nextTick, onMounted } = ctx.vue;
  const rootRef = ref(null);

  const rowStyle =
    'display:grid;gap:6px;min-width:0';
  const labelStyle = 'display:grid;gap:3px;min-width:0';
  const titleStyle = 'font-size:13px;font-weight:600';
  const hintStyle = 'font-size:11px;opacity:.58;line-height:1.55';
  const rangeStyle =
    `width:100%;accent-color:${preset.accent};height:18px;margin:0;cursor:pointer`;

  const settingRow = (title, hint, control) =>
    h('div', { style: rowStyle }, [
      h('div', { style: labelStyle }, [
        h('span', { style: titleStyle }, title),
        h('span', { style: hintStyle }, hint),
      ]),
      control,
    ]);

  return defineComponent({
    name: 'QinglanThemeSettings',
    setup() {
      const theme = ctx.theme.useTheme();
      const current = () => normalizeSettings(theme.settings.value);
      const patch = (value) => theme.updateSettings({ ...current(), ...value });

      onMounted(() => {
        nextTick(() => {
          const details = rootRef.value?.closest?.('details.theme-plugin-settings');
          if (details) details.open = true;
        });
      });

      const slider = (key, min, max, suffix = '%') => {
        const value = current()[key];
        return h('div', { style: 'display:flex;align-items:center;gap:10px' }, [
          h('input', {
            type: 'range',
            min: String(min),
            max: String(max),
            step: '1',
            value: String(value),
            'aria-label': key,
            style: rangeStyle,
            onInput: (event) => patch({ [key]: Number(event.target.value) }),
          }),
          h(
            'span',
            {
              style:
                'font-size:11px;font-variant-numeric:tabular-nums;opacity:.62;min-width:34px;text-align:right',
            },
            `${value}${suffix}`,
          ),
        ]);
      };

      const switchRow = (title, hint, key, disabled = false, compact = false) =>
        h(
          'div',
          {
            style: [
              'display:flex;align-items:center;justify-content:space-between;gap:16px;min-width:0',
              compact ? 'min-height:34px' : 'min-height:48px',
              disabled ? 'opacity:.42' : '',
            ].join(';'),
          },
          [
            h('div', { style: 'display:grid;gap:3px;min-width:0' }, [
              h('span', { style: `font-size:${compact ? 12 : 13}px;font-weight:${compact ? 500 : 600}` }, title),
              hint
                ? h('span', { style: 'font-size:11px;opacity:.58;line-height:1.55' }, hint)
                : null,
            ]),
            h(
              'button',
              {
                type: 'button',
                class: 'ql-theme-switch',
                role: 'switch',
                'aria-checked': String(Boolean(current()[key])),
                'aria-label': title,
                disabled,
                onClick: () => patch({ [key]: !current()[key] }),
              },
              [
                h('span', { class: 'ql-theme-switch-track' }, [
                  h('span', { class: 'ql-theme-switch-knob' }),
                ]),
                h(
                  'span',
                  { class: 'ql-theme-switch-state' },
                  current()[key] ? '开' : '关',
                ),
              ],
            ),
          ],
        );

      return () =>
        h('div', { ref: rootRef, style: 'display:grid;gap:16px;padding:4px 0 8px' }, [
          switchRow(
            '性能模式',
            '一键关闭残留毛玻璃、装饰光层、卡片阴影和播放栏透光；默认关闭。',
            'performanceMode',
          ),
          settingRow('面板雾白度', '提高后卡片更实，降低后更通透。', slider('surface', 32, 82)),
          settingRow('氛围光感', '只影响背景柔光，不影响文字对比度。', slider('glow', 0, 100)),
          switchRow(
            '卡片立体阴影',
            '只为独立卡片、封面与真实浮层添加克制的双层投影；关闭后恢复平面材质。',
            'softShadow',
          ),
          switchRow(
            '播放栏透光',
            '开启后承接后方背景与两侧主题柔光；关闭后使用更实心的云母底色。',
            'playerGlass',
          ),
          switchRow(
            '多彩图标点缀（总开关）',
            '只控制指定区域内导航与入口图标的装饰色；实际收藏红心、星标等状态色始终保留。',
            'colorfulIcons',
          ),
          h(
            'div',
            {
              style:
                'display:grid;gap:3px;margin-top:-5px;padding:2px 0 2px 13px',
            },
            [
              h('span', { style: 'font-size:10px;font-weight:600;letter-spacing:.08em;opacity:.48' }, '分区控制'),
              switchRow(
                '侧栏 · 音乐菜单与歌单',
                '「音乐菜单」、侧边栏布局面板和折叠窄轨中的对应图标，以及歌单标题旁的刷新、添加和排序按钮。',
                'iconSidebar',
                !current().colorfulIcons,
                true,
              ),
              switchRow(
                '侧栏 · 常用功能',
                '「常用功能」列表与「添加快捷入口」面板中的功能图标及「＋」添加入口；自定义入口保留原生色。',
                'iconShortcuts',
                !current().colorfulIcons,
                true,
              ),
              switchRow(
                '标题栏 · 顶部工具',
                '顶部工具栏与「更多应用」菜单中的功能图标，以及搜索框放大镜；固定到顶栏后保持同一颜色。',
                'iconTitlebar',
                !current().colorfulIcons,
                true,
              ),
              switchRow(
                '播放栏 · 操作图标',
                '悬停、按下或激活时转为主题色；静止状态沿用原生对比度，收藏红心保持红色。',
                'iconPlayer',
                !current().colorfulIcons,
                true,
              ),
              switchRow(
                '内容区 · 入口与歌曲操作',
                '排行榜卡片的点缀色、「外观调整」入口，以及歌曲行操作的悬停反馈。',
                'iconContent',
                !current().colorfulIcons,
                true,
              ),
            ],
          ),
        ]);
    },
  });
}

let activeOwner = null;

function createBackdrop(ctx, preset) {
  const { defineComponent, h, watch, onMounted, onBeforeUnmount } = ctx.vue;

  return defineComponent({
    name: 'QinglanBackdrop',
    setup() {
      const theme = ctx.theme.useTheme();
      const root = document.documentElement;
      const owner = {};
      let semanticObserver = null;
      let sidebarMountObserver = null;
      let semanticFrame = 0;

      const replaceRankingGlyph = (icon) => {
        if (!icon || icon.querySelector('[data-ql-ranking-glyph="true"]')) return;
        if (!icon.dataset.qlRankingOriginal) {
          icon.dataset.qlRankingOriginal = icon.innerHTML;
        }
        icon.innerHTML = RANKING_SHORTCUT_ICON;
        icon.dataset.qlRankingIcon = 'true';
      };

      const markSemanticIcons = () => {
        semanticFrame = 0;
        const sidebar = document.getElementById('main-sidebar');
        if (sidebar) {
          sidebar.querySelectorAll('.sidebar-nav-item').forEach((item) => {
            const label = item.querySelector('.sidebar-item-label')?.textContent?.trim() || '';
            let semantic = '';
            if (label === '我最喜爱') semantic = 'favorite';
            else if (label === '播放历史') semantic = 'history';
            else if (label === '私人 FM') semantic = 'radio';
            else if (label === '音乐云盘') semantic = 'cloud';
            else if (label === '已购音乐') semantic = 'purchased';
            if (semantic) item.dataset.qlSemantic = semantic;
            else delete item.dataset.qlSemantic;
          });

          sidebar.querySelectorAll('.sidebar-rail-item').forEach((item) => {
            const label =
              item.getAttribute('aria-label')?.trim() ||
              item.getAttribute('title')?.trim() ||
              '';
            let semantic = '';
            if (label === '我最喜爱') semantic = 'favorite';
            else if (label === '播放历史') semantic = 'history';
            else if (label === '私人 FM') semantic = 'radio';
            else if (label === '音乐云盘') semantic = 'cloud';
            else if (label === '已购音乐') semantic = 'purchased';
            if (semantic) item.dataset.qlSemantic = semantic;
            else delete item.dataset.qlSemantic;
          });

          sidebar
            .querySelectorAll('.shortcut-card[data-shortcut-key="ranking"] .shortcut-icon')
            .forEach(replaceRankingGlyph);
        }

        document.querySelectorAll('.shortcut-candidates button').forEach((button) => {
          const ariaLabel = button.getAttribute('aria-label')?.trim() || '';
          const label =
            ariaLabel
              .replace(/^(?:添加|移除|至少保留一个入口：)/, '')
              .trim() ||
            Array.from(button.querySelector('span')?.childNodes || [])
              .filter((node) => node.nodeType === Node.TEXT_NODE)
              .map((node) => node.textContent || '')
              .join('')
              .trim();
          const key = SHORTCUT_ICON_KEY_BY_LABEL[label];
          if (key) button.dataset.qlShortcutKey = key;
          else delete button.dataset.qlShortcutKey;
        });

        document
          .querySelectorAll('.shortcut-candidates button[data-ql-shortcut-key="ranking"] > svg:first-child')
          .forEach(replaceRankingGlyph);

        document.querySelectorAll('.dialog-content [data-card-key]').forEach((row) => {
          const key = row.dataset.cardKey;
          if (key) row.dataset.qlCardKey = key;
        });
        document
          .querySelectorAll('.dialog-content button[aria-label^="添加"], .dialog-content button[aria-label^="移除"]')
          .forEach((button) => {
            const label = (button.getAttribute('aria-label') || '')
              .replace(/^(?:添加|移除)/, '')
              .trim();
            const key = DISCOVERY_CARD_KEY_BY_TITLE[label];
            if (!key) return;
            const row = button.closest('[data-card-key]') || button.parentElement;
            if (row) row.dataset.qlCardKey = key;
          });
      };

      const scheduleSemanticScan = () => {
        if (semanticFrame) return;
        semanticFrame = requestAnimationFrame(markSemanticIcons);
      };

      const setRootStyle = (name, value) => {
        const next = String(value);
        if (root.style.getPropertyValue(name) !== next) root.style.setProperty(name, next);
      };

      const observeSidebar = () => {
        const sidebar = document.getElementById('main-sidebar');
        if (!sidebar) return false;
        semanticObserver?.disconnect();
        semanticObserver = new MutationObserver(scheduleSemanticScan);
        semanticObserver.observe(sidebar, {
          childList: true,
          subtree: true,
          characterData: true,
        });
        scheduleSemanticScan();
        return true;
      };

      const ensureSidebarObserver = () => {
        if (observeSidebar()) return;
        sidebarMountObserver?.disconnect();
        sidebarMountObserver = new MutationObserver(() => {
          if (!observeSidebar()) return;
          sidebarMountObserver?.disconnect();
          sidebarMountObserver = null;
        });
        sidebarMountObserver.observe(document.body, { childList: true, subtree: true });
      };

      const handleShortcutDialogClick = (event) => {
        const target = event.target instanceof Element ? event.target : null;
        if (!target) return;
        if (
          target.closest(
            'button[aria-label="添加快捷入口"], .shortcut-candidates button, button[aria-label="管理推荐"], .dialog-content',
          )
        ) {
          scheduleSemanticScan();
        }
      };

      const apply = () => {
        const settings = normalizeSettings(theme.settings.value);
        const accent = String(theme.accentColor?.value || preset.accent);
        const isDark = Boolean(theme.isDark?.value);
        activeOwner = owner;
        root.classList.add(ACTIVE_CLASS);
        root.dataset.qlTint = preset.tint;
        root.dataset.qlPerf = settings.performanceMode ? 'on' : 'off';
        root.dataset.qlShadow = settings.softShadow && !settings.performanceMode ? 'on' : 'off';
        root.dataset.qlPlayer = settings.playerGlass && !settings.performanceMode ? 'glass' : 'solid';
        root.dataset.qlIcons = settings.colorfulIcons ? 'colorful' : 'native';
        root.dataset.qlIconSidebar = settings.colorfulIcons && settings.iconSidebar ? 'on' : 'off';
        root.dataset.qlIconShortcuts = settings.colorfulIcons && settings.iconShortcuts ? 'on' : 'off';
        root.dataset.qlIconTitlebar = settings.colorfulIcons && settings.iconTitlebar ? 'on' : 'off';
        root.dataset.qlIconPlayer = settings.colorfulIcons && settings.iconPlayer ? 'on' : 'off';
        root.dataset.qlIconContent = settings.colorfulIcons && settings.iconContent ? 'on' : 'off';
        setRootStyle('--ql-accent', accent);
        setRootStyle('--ql-accent-strong', isDark ? accent : preset.accentStrong);
        setRootStyle('--ql-accent-2', isDark ? preset.darkAccent2 : preset.accent2);
        setRootStyle('--ql-accent-3', isDark ? preset.darkAccent3 : preset.accent3);
        setRootStyle('--ql-accent-4', isDark ? preset.darkAccent4 : preset.accent4);
        setRootStyle('--ql-surface-alpha', (settings.surface / 100).toFixed(2));
        setRootStyle('--ql-surface-soft', Math.max(0.14, settings.surface / 100 - 0.2).toFixed(2));
        setRootStyle('--ql-surface-strong', Math.min(0.9, settings.surface / 100 + 0.18).toFixed(2));
        setRootStyle('--ql-glow-alpha', (settings.performanceMode ? 0 : settings.glow / 100).toFixed(2));
      };

      const clear = () => {
        semanticObserver?.disconnect();
        semanticObserver = null;
        sidebarMountObserver?.disconnect();
        sidebarMountObserver = null;
        document.removeEventListener('click', handleShortcutDialogClick, true);
        if (semanticFrame) cancelAnimationFrame(semanticFrame);
        semanticFrame = 0;
        if (activeOwner !== owner) return;
        activeOwner = null;
        document.querySelectorAll('#main-sidebar [data-ql-semantic]').forEach((item) => {
          delete item.dataset.qlSemantic;
        });
        document.querySelectorAll('.shortcut-candidates [data-ql-shortcut-key]').forEach((item) => {
          delete item.dataset.qlShortcutKey;
        });
        document.querySelectorAll('.dialog-content [data-ql-card-key]').forEach((item) => {
          delete item.dataset.qlCardKey;
        });
        document.querySelectorAll('[data-ql-ranking-icon="true"]').forEach((icon) => {
          if (icon.dataset.qlRankingOriginal) icon.innerHTML = icon.dataset.qlRankingOriginal;
          delete icon.dataset.qlRankingOriginal;
          delete icon.dataset.qlRankingIcon;
        });
        root.classList.remove(ACTIVE_CLASS);
        delete root.dataset.qlTint;
        delete root.dataset.qlPerf;
        delete root.dataset.qlShadow;
        delete root.dataset.qlPlayer;
        delete root.dataset.qlIcons;
        delete root.dataset.qlIconSidebar;
        delete root.dataset.qlIconShortcuts;
        delete root.dataset.qlIconTitlebar;
        delete root.dataset.qlIconPlayer;
        delete root.dataset.qlIconContent;
        [
          '--ql-accent',
          '--ql-accent-strong',
          '--ql-accent-2',
          '--ql-accent-3',
          '--ql-accent-4',
          '--ql-surface-alpha',
          '--ql-surface-soft',
          '--ql-surface-strong',
          '--ql-glow-alpha',
        ].forEach((name) => root.style.removeProperty(name));
      };

      onMounted(() => {
        apply();
        markSemanticIcons();
        ensureSidebarObserver();
        document.addEventListener('click', handleShortcutDialogClick, true);
      });
      watch(
        () =>
          JSON.stringify({
            settings: theme.settings.value,
            accent: theme.accentColor?.value,
            dark: theme.isDark?.value,
          }),
        () => {
          apply();
          scheduleSemanticScan();
        },
      );
      onBeforeUnmount(clear);

      return () =>
        h(
          'div',
          {
            class: 'ql-atmosphere',
            'aria-hidden': 'true',
            style: {
              position: 'absolute',
              inset: 0,
              overflow: 'hidden',
              pointerEvents: 'none',
            },
          },
          [
            h('i', { class: 'ql-halo ql-halo-a' }),
            h('i', { class: 'ql-wash ql-wash-a' }),
          ],
        );
    },
  });
}

function compareVersions(left, right) {
  const a = String(left).split('.').map((part) => Number.parseInt(part, 10) || 0);
  const b = String(right).split('.').map((part) => Number.parseInt(part, 10) || 0);
  const length = Math.max(a.length, b.length);
  for (let index = 0; index < length; index += 1) {
    const delta = (a[index] || 0) - (b[index] || 0);
    if (delta !== 0) return delta > 0 ? 1 : -1;
  }
  return 0;
}

function createUpdateNotice(ctx, note) {
  const { defineComponent, h, onBeforeUnmount, onMounted, ref } = ctx.vue;

  return defineComponent({
    name: 'QinglanUpdateNotice',
    setup() {
      const open = ref(true);

      const close = () => {
        open.value = false;
        updateNoticeDispose?.();
        updateNoticeDispose = null;
        updateNoticeCssDispose?.();
        updateNoticeCssDispose = null;
      };

      const handleKeydown = (event) => {
        if (event.key === 'Escape') close();
      };

      onMounted(() => document.addEventListener('keydown', handleKeydown));
      onBeforeUnmount(() => document.removeEventListener('keydown', handleKeydown));

      return () => {
        if (!open.value) return null;
        return h(
          'div',
          {
            class: 'qle-update-overlay',
            onClick: (event) => {
              if (event.target === event.currentTarget) close();
            },
          },
          [
            h(
              'section',
              {
                class: 'qle-update-dialog',
                role: 'dialog',
                'aria-modal': 'true',
                'aria-labelledby': 'qle-update-title',
                onClick: (event) => event.stopPropagation(),
              },
              [
                h(
                  'button',
                  {
                    type: 'button',
                    class: 'qle-update-close',
                    'aria-label': '关闭更新说明',
                    onClick: close,
                  },
                  '×',
                ),
                h('div', { class: 'qle-update-kicker' }, 'UPDATE NOTES'),
                h('h2', { id: 'qle-update-title', class: 'qle-update-title' }, note.title),
                h('p', { class: 'qle-update-summary' }, note.summary),
                h(
                  'ul',
                  { class: 'qle-update-list' },
                  note.items.map((item) => h('li', { class: 'qle-update-item' }, item)),
                ),
                h(
                  'div',
                  { class: 'qle-update-footer' },
                  [
                    h(
                      'p',
                      { class: 'qle-update-feedback' },
                      '遇到问题或有建议，欢迎到仓库反馈。',
                    ),
                    h(
                      'div',
                      { class: 'qle-update-actions' },
                      [
                        h(
                          'a',
                          {
                            class: 'qle-update-repo',
                            href: note.repo,
                            target: '_blank',
                            rel: 'noopener noreferrer',
                          },
                          '仓库',
                        ),
                        h(
                          'button',
                          {
                            type: 'button',
                            class: 'qle-update-confirm',
                            autofocus: '',
                            onClick: close,
                          },
                          '知道了',
                        ),
                      ],
                    ),
                  ],
                ),
              ],
            ),
          ],
        );
      };
    },
  });
}

async function showUpdateNotice(ctx, note) {
  const version = String(ctx.manifest?.version || '').trim();
  if (!version || !ctx.vue || !ctx.ui?.teleport || !ctx.css?.inject) return;

  const previous = await ctx.storage.get('lastSeenVersion');
  if (previous === version) return;
  if (previous && compareVersions(version, String(previous)) <= 0) {
    await ctx.storage.set('lastSeenVersion', version);
    return;
  }

  updateNoticeCssDispose?.();
  updateNoticeDispose?.();
  updateNoticeCssDispose = ctx.css.inject(UPDATE_NOTICE_CSS, {
    id: 'clear-glass-theme-update-notice',
  });
  updateNoticeDispose = ctx.ui.teleport(createUpdateNotice(ctx, note), {
    id: 'clear-glass-theme-update-notice-root',
  });
  await ctx.storage.set('lastSeenVersion', version);
}

function scheduleUpdateNotice(ctx) {
  if (!ctx.storage?.get || !ctx.storage?.set || !ctx.ui?.teleport || !ctx.css?.inject) return;
  const version = String(ctx.manifest?.version || '').trim();
  const note = UPDATE_NOTES[version];
  if (!note) return;

  if (updateNoticeTimer) window.clearTimeout(updateNoticeTimer);
  updateNoticeTimer = window.setTimeout(() => {
    updateNoticeTimer = 0;
    showUpdateNotice(ctx, note).catch((error) => {
      console.warn(`[${PLUGIN_ID}] 更新说明展示失败`, error);
    });
  }, 900);
}

export function activate(ctx) {
  if (!ctx.theme || typeof ctx.theme.register !== 'function') {
    throw new Error('晴岚主题需要支持 ctx.theme 的 EchoMusic 版本');
  }

  for (const preset of PRESETS) {
    ctx.theme.register({
      ...buildTheme(preset),
      settings: {
        defaults: DEFAULT_SETTINGS,
        validate: validateSettings,
        component: createSettingsComponent(ctx, preset),
      },
      decorations: {
        background: createBackdrop(ctx, preset),
      },
    });
  }

  console.info(
    `[${PLUGIN_ID}] 已注册两款主题，请在「主题中心」中选择：${PRESETS.map((item) => item.title).join(' / ')}`,
  );
  scheduleUpdateNotice(ctx);
}

export function deactivate() {
  if (updateNoticeTimer) window.clearTimeout(updateNoticeTimer);
  updateNoticeTimer = 0;
  updateNoticeDispose?.();
  updateNoticeDispose = null;
  updateNoticeCssDispose?.();
  updateNoticeCssDispose = null;
}
