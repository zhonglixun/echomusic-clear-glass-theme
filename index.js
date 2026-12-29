const PLUGIN_ID = 'clear-glass-theme';
const ACTIVE_CLASS = 'ql-theme-active';
const PLUGIN_REPO_URL = 'https://github.com/zhonglixun/echomusic-clear-glass-theme';
const PLUGIN_FEEDBACK_URL = PLUGIN_REPO_URL + '/issues';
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

const SIDEBAR_ICON_KEY_BY_LABEL = {
  '我最喜爱': 'favorite',
  '播放历史': 'history',
  '私人 FM': 'radio',
  '音乐云盘': 'cloud',
  '已购音乐': 'purchased',
};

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

const RECOMMENDATION_DIALOG = '.dialog-content:has([data-card-key] > button[data-card-action])';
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
  '2.3.0': {
    title: '晴岚 · 2.3.0',
    summary: '适配 EchoMusic 2.3.4-beta.5。鼠标经过、按下和选中各有反馈，移到已选项上也能看清当前选择。',
    repo: PLUGIN_REPO_URL,
    items: [
      '折叠侧栏用短刻线标出当前页面，展开后保留加粗的主题色文字。用键盘切换时，焦点也更清楚。',
      '深色模式下，当前歌曲恢复渐隐底色。鼠标移到已收藏的红心上时不再变色，点击也不会压暗整行。',
      '播放栏和歌词页的辅助按钮不再大幅缩放。「更多功能」里已开启的开关保留强调色，隐藏 ON / OFF 后也能辨认。',
      '修复「我最喜爱」顶部的智能分类筛选键误显示为播放图标，以及歌词页歌名在部分封面背景下看不清的问题。',
      '适配智能分类、每日推荐 VIP 加歌按钮、投放设备和音量补偿。加载中与不可用的操作有不同提示。',
      '调整私人 FM 菜单、歌曲详情页签、推荐偏好和主题选色卡片，区分鼠标悬停与当前选择。',
    ],
  },
  '2.2.0': {
    title: '晴岚 · 2.2.0',
    summary: '换上日月山岚新图标，重做卡片与播放键。保留渐变柔光，降低浏览和播放私人 FM 时的 CPU 开销。',
    repo: PLUGIN_REPO_URL,
    items: [
      '薄荷与晴空的深浅外观一起更新。侧栏和个人中心呼应同一片山景，卡片、按钮与悬浮播放栏各有层次。',
      '修复停留在私人 FM 界面播放时 CPU 占用持续偏高的问题。无需开启性能模式。',
      '私人 FM 播放键新增动态声纹，唱片外缘随封面一起旋转。滚出视野或被歌词页完全遮住时，动画暂停，音乐继续。',
      '重新整理每日推荐、排行榜和列表工具栏，统一播放、暂停与悬停反馈。',
      '补齐添加快捷入口、管理推荐、编辑侧边栏等面板的选中与拖动样式，拖动手柄改为六枚圆点。',
      '背景保留柔光，不再整窗循环变亮变暗。弹出菜单减少重复模糊，调整光感或更新歌单时不再反复扫描无关图标。',
    ],
  },
  '2.1.0': {
    title: '晴岚 · 2.1.0',
    summary: '适配 EchoMusic 2.3.4-beta.4：重设计新增的数据、热词与听歌回忆界面，并统一播放状态和反馈入口。',
    repo: PLUGIN_REPO_URL,
    items: [
      '适配新版歌曲详情：「数据」页重做读数带、指数趋势和主题浮层提示，「互动」页重做歌曲与歌手听歌回忆卡；补齐歌曲成就、详情标签页及新专辑资料样式。',
      '重做歌手页「热词」气泡云，选中项在浅色下使用更深的强调色确保可读，深色用明亮主题色配深墨字；同步整理歌手介绍与合作歌手弹窗，以及听歌回忆进度、时长和已听歌曲。',
      '重做音效弹窗的「伴唱」混音卡和滑杆；恢复白色滑块、主题色细环与中性轨道，不再被旧的全局滑杆样式染色。',
      '支持新版 AB 循环：主题化弹层、起止点操作、预览进度与主进度条区间标记；A / B 点与启用状态会在主播放栏、歌词底栏及更多功能里保持统一。',
      '播放栏、歌词底栏和「更多功能」里的开关状态默认只靠强调色表达，不再堆叠 ON / OFF 文字；音质与播放队列数量保留。可在「外观调整 → 播放栏 → 按钮状态文字」恢复文字提示。',
      '插件卡的「反馈」按钮沿用原生 secondary 按钮相同尺寸与状态样式，点击直达 GitHub Issues；插件「设置」与「外观调整」内同时提供 GitHub 仓库和问题反馈入口。',
      '补齐域名亲和性分数弹窗、网络选中态、危险状态和权限说明的主题材质；把新版独立弹层内部的控件色接回晴岚，避免外壳是主题、里面仍是原生灰。',
      '性能模式同步移除 KTV 切换胶囊的独立模糊和新增装饰阴影；KTV 与桌面歌词继续保持独立的沉浸式深色舞台。',
    ],
  },
  '2.0.0': {
    title: '晴岚 · 2.0.0',
    summary: '新图标、新的私人 FM，还有更方便的配色入口。已保留你的主题和设置。',
    repo: PLUGIN_REPO_URL,
    items: [
      '私人 FM 和首页共用山岚背景、玻璃播控卡与唱片。播放时只有当前唱片旋转。',
      '首次启用可直接在插件卡里选色，也可以跳过。以后点插件「设置」就能切换配色或调整外观。',
      '重新排布推荐页和播放栏。常态收起三个 OFF 角标，悬停或键盘聚焦时仍可查看。',
      '修复新歌速递的整块底色，让主题渐变自然延续到歌曲列表。',
      '区分歌手、专辑、歌单与 MV 的排版，优化搜索、榜单、菜单及空白页。',
      '修复面板雾白度调节，加入实时预览。性能模式下暂停 FM 装饰和旋转，关闭后恢复原有偏好。',
    ],
  },
  '1.9.1': {
    title: '晴岚 · 1.9.1',
    summary: '重构背景色场、卡片与播放栏材质层级，让四套外观更清透、更有空间层次。',
    repo: PLUGIN_REPO_URL,
    items: [
      '背景改为更干净的冷调色场，提高天青、薄荷与晴空蓝的色彩存在感，去掉容易发灰的暖色和紫色叠层。',
      '大内容面板改为明亮奶雾面，仅保留极淡边线和顶部受光；独立小卡片继续保留柔和轮廓与轻阴影。',
      '播放栏改为更透明的悬浮玻璃，使用独立的 12px 模糊、清晰内缘和更深扩散阴影，与哑光卡片拉开层次。',
      '统一卡片内部 hover：浅色使用明亮主题雾面，深色使用薄透主题色，并加入细边提示，不再出现灰暗色块。',
      '降低私人 FM 内卡的蓝色浓度和阴影重量，回归清透冰蓝玻璃，与外层奶雾面板保持同一材质体系。',
      '推荐面板的数字徽标、播放与筛选按钮改为主题浅色点缀，右上角添加入口去掉虚线并改为奶雾按钮。',
      '薄荷／晴空 × 浅色／深色四套主题同步更新，晴空深色继续保持独立蓝灰体系，不混入薄荷绿。',
    ],
  },
  '1.9.0': {
    title: '晴岚 · 1.9.0',
    summary: '适配 EchoMusic 2.3.4 新版界面，并重做首页私人 FM 与推荐面板图标体系。',
    repo: PLUGIN_REPO_URL,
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
    repo: PLUGIN_REPO_URL,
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
    repo: PLUGIN_REPO_URL,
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
    background: rgba(10, 24, 42, .29);
  }

  .qle-update-dialog {
    --qle-link: var(--ql-accent-strong, #2d60a8);
    position: relative;
    width: min(456px, calc(100vw - 40px));
    max-height: calc(100dvh - 40px);
    overflow: auto;
    overscroll-behavior: contain;
    box-sizing: border-box;
    padding: 24px 24px 20px;
    border: 1px solid var(--ql-card-edge, rgba(63, 99, 108, 0.18));
    border-radius: 20px;
    background: var(--ql-update-surface, #fbfdfc);
    color: var(--ql-text, #17363d);
    box-shadow: var(--ql-elevation-3, 0 22px 48px rgba(25, 58, 66, 0.18));
    font-family: inherit;
  }

  .qle-update-header {
    display: flex;
    gap: 12px;
    align-items: center;
    padding-right: 24px;
  }

  .qle-update-more {
    margin: 0 0 12px;
    color: var(--qle-link, var(--ql-accent-strong, #2d60a8));
    font-size: 13px;
  }

  .qle-update-more summary {
    cursor: pointer;
    width: fit-content;
    padding: 5px 0;
    font-weight: 600;
  }

  .qle-update-more[open] .qle-update-list { margin-top: 8px; }

  @layer base {
    .qle-update-dialog :is(summary, a, button):focus-visible {
      outline: 2px solid var(--qle-link) !important;
      outline-offset: 2px !important;
    }
  }

  html.dark .qle-update-dialog {
    background: var(--ql-update-surface, #142338);
    color: var(--ql-text, #edfafa);
    --qle-caption: var(--ql-muted, #b2c5dd);
    --qle-link: var(--ql-accent-strong, #97c8ff);
  }

  html[data-ql-shadow="off"] .qle-update-dialog { box-shadow: none; }

  .qle-update-kicker {
    margin-bottom: 3px;
    color: var(--qle-link, var(--ql-accent-strong, #2d60a8));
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
    color: var(--qle-caption, var(--ql-muted, #587177));
    font-size: 13px;
    line-height: 1.65;
  }

  .qle-update-list {
    display: grid;
    gap: 9px;
    margin: 0 0 12px;
    padding: 0;
    list-style: none;
  }

  .qle-update-item {
    position: relative;
    padding-left: 16px;
    color: inherit;
    font-size: 13px;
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
    padding-top: 12px;
    border-top: 1px solid var(--ql-hairline, rgba(80, 120, 150, .15));
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 14px;
  }

  .qle-update-feedback {
    min-width: 0;
    margin: 0;
    color: var(--qle-caption, var(--ql-muted, #587177));
    font-size: 12px;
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
    color: inherit;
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
    background: var(--ql-accent-strong, #2d60a8);
    cursor: pointer;
    font: inherit;
    font-size: 13px;
    font-weight: 600;
    transition: background-color 150ms ease;
  }

  .qle-update-confirm:hover {
    background: color-mix(in srgb, var(--ql-accent-strong, #2d60a8) 87%, var(--ql-text, #16363d));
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
    color: var(--qle-caption, var(--ql-muted, #587177));
    background: transparent;
    cursor: pointer;
    font: inherit;
    font-size: 17px;
  }

  .qle-update-close:hover {
    color: inherit;
    background: color-mix(in srgb, var(--ql-accent, #4c87d8) 9%, transparent);
  }

  .qle-update-dialog :is(.qle-update-repo, .qle-update-close):active {
    background: color-mix(in srgb, var(--qle-link) 16%, transparent);
  }

  .qle-update-confirm:active {
    background: color-mix(in srgb, var(--ql-accent-strong, #2d60a8) 76%, var(--ql-text, #16363d));
    transition-duration: 75ms;
  }
`;

let disposeWelcome = null;
let updateNoticeTimer = 0;
let updateNoticeDispose = null;
let updateNoticeCssDispose = null;

const DEFAULT_SETTINGS = {
  surface: 58,
  glow: 62,
  softShadow: true,
  playerGlass: true,
  showStatusBadges: false,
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
      'linear-gradient(152deg, #081a20 0%, #0d242c 42%, #112c35 72%, #0a1c23 100%)',
    description: '薄荷青背景与浅绿点缀。',
    gradient: layeredBackground(
      'radial-gradient(ellipse 88% 60% at 8% -10%, rgba(77,178,228,0.42) 0%, rgba(77,178,228,0.14) 38%, transparent 74%)',
      'radial-gradient(ellipse 76% 52% at 102% 6%, rgba(99,161,235,0.28) 0%, rgba(99,161,235,0.08) 44%, transparent 78%)',
      'radial-gradient(ellipse 90% 50% at 22% 112%, rgba(70,207,164,0.38) 0%, rgba(70,207,164,0.12) 45%, transparent 80%)',
      'linear-gradient(162deg, #c8e8f8 0%, #daf1fb 16%, #eaf8fc 34%, #f6fdfc 50%, #eefaf5 68%, #dcf4e9 100%)',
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
      'linear-gradient(152deg, #0a1422 0%, #0d1c31 42%, #13243e 72%, #0a182b 100%)',
    description: '天青蓝背景与蓝色点缀。',
    gradient: layeredBackground(
      'radial-gradient(ellipse 88% 60% at 6% -10%, rgba(78,143,236,0.44) 0%, rgba(78,143,236,0.14) 38%, transparent 74%)',
      'radial-gradient(ellipse 78% 54% at 100% 4%, rgba(116,148,241,0.30) 0%, rgba(116,148,241,0.09) 44%, transparent 78%)',
      'radial-gradient(ellipse 90% 52% at 24% 112%, rgba(104,162,238,0.36) 0%, rgba(104,162,238,0.11) 46%, transparent 80%)',
      'linear-gradient(162deg, #c5e1fb 0%, #d7ebfd 16%, #eaf5ff 34%, #f8fcff 50%, #edf4ff 68%, #dfe8ff 100%)',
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
    showStatusBadges: input.showStatusBadges === true,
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
    typeof value.showStatusBadges === 'boolean' &&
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
  const regions = [
    ['iconSidebar', '音乐菜单与歌单', '含折叠窄轨、菜单布局和歌单工具'],
    ['iconShortcuts', '常用功能', '含「添加快捷入口」面板中的功能图标'],
    ['iconTitlebar', '顶部工具', '含「更多应用」和固定到顶栏的入口'],
    ['iconPlayer', '播放栏操作', '悬停时轻染主题色，已开启的功能保留强调色'],
    ['iconContent', '内容区', '推荐入口和歌曲操作'],
  ];

  return defineComponent({
    name: 'QinglanThemeSettings',
    setup() {
      const rootRef = ref(null);
      const theme = ctx.theme.useTheme();
      const current = () => normalizeSettings(theme.settings.value);
      const patch = (value) => theme.updateSettings({ ...current(), ...value });

      onMounted(() => {
        nextTick(() => {
          const details = rootRef.value?.closest?.('details.theme-plugin-settings');
          if (details) details.open = true;
        });
      });

      const label = (title, hint) => h('div', { class: 'ql-setting-label' }, [
        h('span', title),
        hint ? h('small', hint) : null,
      ]);

      const switchRow = (settings, key, title, hint, disabled = false) =>
        h('div', { class: 'ql-setting-row', key }, [
          label(title, disabled ? '已暂停，原设置为' + (settings[key] ? '开' : '关') : hint),
          h('button', {
            type: 'button',
            class: 'ql-theme-switch',
            role: 'switch',
            'aria-checked': String(!disabled && settings[key]),
            'aria-label': title,
            disabled,
            onClick: () => patch({ [key]: !current()[key] }),
          }, [
            h('span', { class: 'ql-theme-switch-track' }, [
              h('span', { class: 'ql-theme-switch-knob' }),
            ]),
            h('span', { class: 'ql-theme-switch-state' }, disabled ? '停' : settings[key] ? '开' : '关'),
          ]),
        ]);

      const slider = (settings, key, title, min, max, disabled = false) =>
        h('label', { class: 'ql-setting-row ql-setting-range', key }, [
          h('span', title),
          h('input', {
            type: 'range',
            min, max, step: 1, disabled,
            style: { '--ql-progress': ((settings[key] - min) / (max - min) * 100) + '%' },
            value: settings[key],
            'aria-label': title,
            'aria-valuetext': settings[key] + '%',
            onInput: (event) => patch({ [key]: Number(event.target.value) }),
          }),
          h('span', { class: 'ql-setting-value' }, settings[key] + '%'),
        ]);

      const sample = () => h('div', { class: 'ql-material-sample', 'aria-hidden': 'true' }, [
        h('div', { class: 'ql-sample-card' }, [
          h('span', { class: 'ql-cover-sample' }),
          label(preset.title, '实时预览'),
        ]),
        h('div', { class: 'ql-sample-bar' }, [
          h('i'), h('span'), h('i'),
        ]),
      ]);

      return () => {
        const settings = current();
        const perf = settings.performanceMode;
        return h('div', { ref: rootRef, class: 'ql-appearance' }, [
          sample(),
          h('section', [
            h('h3', '材质'),
            switchRow(settings, 'performanceMode', '性能模式',
              perf ? '已暂停光感、阴影、透光与装饰动效，关闭后恢复。' : '减少模糊、阴影和装饰动效。'),
            slider(settings, 'surface', '面板雾白度', 32, 82),
            slider(settings, 'glow', '氛围光感', 0, 100, perf),
            switchRow(settings, 'softShadow', '卡片立体阴影', '', perf),
          ]),
          h('section', [
            h('h3', '播放栏'),
            switchRow(settings, 'playerGlass', '播放栏透光', '关闭后使用实色背景。', perf),
            switchRow(
              settings,
              'showStatusBadges',
              '按钮状态文字',
              '显示歌词、壁纸、AB 循环等开关的 ON / OFF；关闭时仅以强调色表示。',
            ),
          ]),
          h('section', [
            h('h3', '图标'),
            switchRow(settings, 'colorfulIcons', '多彩图标点缀', '收藏和星标保留状态色。'),
            h('details', { class: 'ql-region-options' }, [
              h('summary', settings.colorfulIcons ? '分区设置' : '分区设置 · 已暂停'),
              ...regions.map(([key, title, hint]) =>
                switchRow(settings, key, title, hint, !settings.colorfulIcons)),
            ]),
          ]),
          h('section', { class: 'ql-help-section' }, [
            h('h3', '帮助与反馈'),
            h('p', { class: 'ql-link-hint' }, '遇到问题或有建议，欢迎到 GitHub 仓库反馈。'),
            h('div', { class: 'ql-link-actions' }, [
              externalLink(h, '问题反馈', PLUGIN_FEEDBACK_URL, 'ql-link-button ql-link-button-primary'),
              externalLink(h, 'GitHub 仓库', PLUGIN_REPO_URL, 'ql-link-button'),
            ]),
          ]),
        ]);
      };
    },
  });
}

// 唱片的无障碍名称含完整曲名。用它验证分隔位置，避免拆开曲名里的「 · 」。
function fmTrackParts(label, subtitle) {
  const name = /^(?:播放|暂停) (.+)$/.exec(label || '')?.[1];
  if (!name || !subtitle.startsWith(name + ' · ')) return null;
  const artist = subtitle.slice(name.length + 3).trim();
  return artist ? [name, artist] : null;
}

// 只在封面就绪时做一次雾面小样。复用宿主已经解码的图片，不请求、读回或保存封面。
function makeFmHaze(image, button) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 48;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const { naturalWidth: w, naturalHeight: h } = image;
  const size = Math.min(w, h);
  ctx.filter = 'blur(1.65px)';
  // 48px 里预留两侧各 2px，和原盘 6px 的盘边对齐。
  try {
    ctx.drawImage(image, (w - size) / 2, (h - size) / 2, size, size, 2, 2, 44, 44);
  } catch {
    return null; // 图片仍在切换或无法绘制时，保留宿主封面。
  }

  const haze = document.createElement('span');
  haze.className = 'ql-fm-haze';
  haze.setAttribute('aria-hidden', 'true');
  haze.append(canvas);
  button.append(haze);
  // 懒加载完成时原盘可能已转过一段。只在挂载时对相，之后两者走同一条 CSS 时间线。
  const spin = (el) => el.getAnimations().find((a) => a.animationName === 'ql-fm-vinyl-spin');
  const original = spin(button.querySelector('.radio-vinyl-core'));
  const copy = spin(canvas);
  if (copy && original?.startTime != null && original.playState === 'running') copy.startTime = original.startTime;
  else if (copy && original?.currentTime != null) copy.currentTime = original.currentTime;
  return haze;
}

function observeFmLabels() {
  let panel = null;
  let current = null;
  let cover = null;
  const clearCover = () => {
    cover?.haze?.remove();
    cover = null;
  };
  const syncCover = (disc, label) => {
    const image = document.documentElement.dataset.qlPerf === 'off' &&
      disc?.querySelector('.radio-vinyl-core .cover-container img.cover-img');
    if (!image?.complete || !image.naturalWidth || !image.naturalHeight) return clearCover();
    const src = image.currentSrc;
    if (cover?.image === image && cover.src === src && (!cover.haze || cover.haze.parentNode === disc)) return;
    clearCover();
    if (label?.startsWith('暂停 ') && !panel.hasAttribute('data-ql-fm-sleep')) {
      cover = { image, src, haze: makeFmHaze(image, disc) };
    }
  };
  const reset = () => {
    if (!current) return;
    delete current.dataset.qlSong;
    delete current.dataset.qlArtist;
    current = null;
  };
  const sync = () => {
    if (!panel) return;
    const disc = panel.querySelector('.radio-disc.is-current:not(.fm-disc-leave-active) > button.radio-vinyl');
    const label = disc?.getAttribute('aria-label');
    syncCover(disc, label);
    const text = panel.querySelector('.radio-subtitle');
    const parts = text && fmTrackParts(label, text.textContent);
    if (!parts || text !== current) reset();
    if (!parts) return;
    current = text;
    if (text.dataset.qlSong !== parts[0]) text.dataset.qlSong = parts[0];
    if (text.dataset.qlArtist !== parts[1]) text.dataset.qlArtist = parts[1];
  };

  // 页面切换与推荐重排只看直接子项。深层观察限制在 FM，避开列表和播放进度。
  const track = new MutationObserver(sync);
  // 可见性独立于播放状态。让浏览器处理滚动区裁剪，不监听滚动或逐帧读取位置。
  let inView = true;
  const syncVisibility = () => {
    if (!panel) return;
    const sleeping = document.hidden || !inView;
    const wasAsleep = panel.hasAttribute('data-ql-fm-sleep');
    panel.toggleAttribute('data-ql-fm-sleep', sleeping);
    if (wasAsleep && !sleeping && !cover) sync();
  };
  const viewport = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.target !== panel) continue;
          inView = entry.isIntersecting;
          syncVisibility();
        }
      })
    : null;
  const detach = () => {
    viewport?.disconnect();
    document.removeEventListener('visibilitychange', syncVisibility);
    panel?.removeEventListener('load', sync, { capture: true });
    panel?.removeEventListener('error', sync, { capture: true });
    panel?.removeAttribute('data-ql-fm-sleep');
    panel = null;
    track.disconnect();
    clearCover();
    reset();
  };
  const attach = () => {
    layout.disconnect();
    const main = document.querySelector('.main-content');
    const outlet = main?.querySelector(':scope > div.flex-1');
    const cards = outlet?.querySelector('.home-cards');
    const fmView = outlet?.querySelector('.personal-fm-view');
    for (const el of [main, outlet, cards, fmView]) {
      if (el) layout.observe(el, { childList: true });
    }
    const next = fmView?.querySelector('.fm-play-section')
      ?? cards?.querySelector('.recommendation-panel[data-card="fm"]')
      ?? null;
    if (next !== panel) {
      detach();
      panel = next;
      if (panel) {
        inView = true;
        viewport?.observe(panel);
        document.addEventListener('visibilitychange', syncVisibility);
        panel.addEventListener('load', sync, { capture: true });
        panel.addEventListener('error', sync, { capture: true });
        syncVisibility();
        track.observe(document.documentElement, { attributeFilter: ['data-ql-perf'] });
        track.observe(panel, {
          childList: true, subtree: true, characterData: true,
          attributes: true, attributeFilter: ['aria-label', 'class', 'src'],
        });
        sync();
      }
    }
  };
  const layout = new MutationObserver(attach);
  attach();
  return () => {
    layout.disconnect();
    detach();
  };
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
      const pendingScans = new Set();
      let stopFm;

      const setData = (node, name, value) => {
        if (node.dataset[name] === value) return;
        if (value === undefined) delete node.dataset[name];
        else node.dataset[name] = value;
      };

      const replaceRankingGlyph = (icon) => {
        if (!icon || icon.querySelector('[data-ql-ranking-glyph="true"]')) return;
        if (!icon.dataset.qlRankingOriginal) {
          icon.dataset.qlRankingOriginal = icon.innerHTML;
        }
        icon.innerHTML = RANKING_SHORTCUT_ICON;
        icon.dataset.qlRankingIcon = 'true';
      };

      const markSidebarIcons = () => {
        const sidebar = document.getElementById('main-sidebar');
        if (!sidebar) return;
        sidebar.querySelectorAll('.sidebar-nav-item, .sidebar-rail-item').forEach((item) => {
          const label = item.classList.contains('sidebar-nav-item')
            ? item.querySelector('.sidebar-item-label')?.textContent?.trim()
            : item.getAttribute('aria-label')?.trim() || item.getAttribute('title')?.trim();
          setData(item, 'qlSemantic', SIDEBAR_ICON_KEY_BY_LABEL[label]);
        });
        sidebar
          .querySelectorAll('.shortcut-card[data-shortcut-key="ranking"] .shortcut-icon')
          .forEach(replaceRankingGlyph);
      };

      const markShortcutIcons = () => {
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
          setData(button, 'qlShortcutKey', key);
          if (key === 'ranking') replaceRankingGlyph(button.querySelector(':scope > svg:first-child'));
        });
      };

      const markRecommendationIcons = () => {
        // 只有管理推荐的已选行同时包含这两个标记。快捷入口也有“添加每日推荐”等同名按钮。
        const recommendations = document.querySelector(RECOMMENDATION_DIALOG);
        if (!recommendations) return;
        recommendations.querySelectorAll('[data-card-key]').forEach((row) => {
          if (row.dataset.cardKey) setData(row, 'qlCardKey', row.dataset.cardKey);
        });
        recommendations.querySelectorAll('button[aria-label^="添加"]').forEach((button) => {
          const label = button.getAttribute('aria-label').slice(2).trim();
          const key = DISCOVERY_CARD_KEY_BY_TITLE[label];
          if (key && button.parentElement) setData(button.parentElement, 'qlCardKey', key);
        });
      };

      const scheduleSemanticScan = (scan) => {
        pendingScans.add(scan);
        if (semanticFrame) return;
        semanticFrame = requestAnimationFrame(() => {
          semanticFrame = 0;
          for (const task of pendingScans) task();
          pendingScans.clear();
        });
      };

      const setRootStyle = (name, value) => {
        const next = String(value);
        if (root.style.getPropertyValue(name) !== next) root.style.setProperty(name, next);
      };

      const observeSidebar = () => {
        const sidebar = document.getElementById('main-sidebar');
        if (!sidebar) return false;
        stopFm ??= observeFmLabels();
        semanticObserver?.disconnect();
        // 头像、歌单和计数变化不需要重查菜单，更不需要重查弹窗。
        const targets = '.sidebar-nav-item, .sidebar-rail-item, .shortcut-card[data-shortcut-key="ranking"]';
        semanticObserver = new MutationObserver((records) => {
          for (const { target, addedNodes } of records) {
            const el = target.nodeType === Node.TEXT_NODE ? target.parentElement : target;
            if (el?.matches('[data-ql-ranking-icon]') && el.querySelector('[data-ql-ranking-glyph]')) continue;
            if (el?.closest(targets) || Array.from(addedNodes).some((node) =>
              node.nodeType === Node.ELEMENT_NODE && (node.matches(targets) || node.querySelector(targets)))) {
              scheduleSemanticScan(markSidebarIcons);
              return;
            }
          }
        });
        semanticObserver.observe(sidebar, {
          childList: true,
          subtree: true,
          characterData: true,
          attributeFilter: ['aria-label', 'title', 'data-shortcut-key'],
        });
        markSidebarIcons();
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
        if (target.closest('button[aria-label="添加快捷入口"], .shortcut-picker')) {
          scheduleSemanticScan(markShortcutIcons);
        } else if (target.closest('button[aria-label="管理推荐"]') || target.closest(RECOMMENDATION_DIALOG)) {
          scheduleSemanticScan(markRecommendationIcons);
        }
      };

      const apply = () => {
        const settings = normalizeSettings(theme.settings.value);
        const accent = String(theme.accentColor?.value || preset.accent);
        const isDark = Boolean(theme.isDark?.value);
        activeOwner = owner;
        if (!root.classList.contains(ACTIVE_CLASS)) root.classList.add(ACTIVE_CLASS);
        setData(root, 'qlTint', preset.tint);
        setData(root, 'qlPerf', settings.performanceMode ? 'on' : 'off');
        setData(root, 'qlShadow', settings.softShadow && !settings.performanceMode ? 'on' : 'off');
        setData(root, 'qlPlayer', settings.playerGlass && !settings.performanceMode ? 'glass' : 'solid');
        setData(root, 'qlBadges', settings.showStatusBadges ? 'shown' : 'hidden');
        setData(root, 'qlIcons', settings.colorfulIcons ? 'colorful' : 'native');
        setData(root, 'qlIconSidebar', settings.colorfulIcons && settings.iconSidebar ? 'on' : 'off');
        setData(root, 'qlIconShortcuts', settings.colorfulIcons && settings.iconShortcuts ? 'on' : 'off');
        setData(root, 'qlIconTitlebar', settings.colorfulIcons && settings.iconTitlebar ? 'on' : 'off');
        setData(root, 'qlIconPlayer', settings.colorfulIcons && settings.iconPlayer ? 'on' : 'off');
        setData(root, 'qlIconContent', settings.colorfulIcons && settings.iconContent ? 'on' : 'off');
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
        stopFm?.();
        semanticObserver?.disconnect();
        semanticObserver = null;
        sidebarMountObserver?.disconnect();
        sidebarMountObserver = null;
        document.removeEventListener('click', handleShortcutDialogClick, true);
        if (semanticFrame) cancelAnimationFrame(semanticFrame);
        semanticFrame = 0;
        pendingScans.clear();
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
        delete root.dataset.qlBadges;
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
        ensureSidebarObserver();
        markShortcutIcons();
        markRecommendationIcons();
        document.addEventListener('click', handleShortcutDialogClick, true);
      });
      watch(
        () =>
          JSON.stringify({
            settings: theme.settings.value,
            accent: theme.accentColor?.value,
            dark: theme.isDark?.value,
          }),
        apply,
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
      const dialog = ref(null);
      const previousFocus = document.activeElement;
      const close = () => {
        open.value = false;
        updateNoticeDispose?.();
        updateNoticeDispose = null;
        updateNoticeCssDispose?.();
        updateNoticeCssDispose = null;
      };

      const handleKeydown = (event) => {
        if (event.key === 'Escape') {
          event.stopPropagation();
          close();
        }
        if (event.key !== 'Tab' || !dialog.value) return;
        const controls = dialog.value.querySelectorAll('button, a[href], summary');
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey ? document.activeElement === first : document.activeElement === last) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        }
      };

      onMounted(() => {
        document.addEventListener('keydown', handleKeydown, true);
        dialog.value?.querySelector('.qle-update-confirm')?.focus({ preventScroll: true });
      });
      onBeforeUnmount(() => {
        document.removeEventListener('keydown', handleKeydown, true);
        if (previousFocus?.isConnected) previousFocus.focus?.({ preventScroll: true });
      });

      const list = (items) => h('ul', { class: 'qle-update-list' },
        items.map((item) => h('li', { class: 'qle-update-item' }, item)));

      return () => {
        if (!open.value) return null;
        return h('div', {
          class: 'qle-update-overlay',
          onClick: (event) => {
            if (event.target === event.currentTarget) close();
          },
        }, [
          h('section', {
            ref: dialog,
            class: 'qle-update-dialog',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': 'qle-update-title',
            'aria-describedby': 'qle-update-summary',
          }, [
            h('button', {
              type: 'button',
              class: 'qle-update-close',
              'aria-label': '关闭更新说明',
              onClick: close,
            }, '×'),
            h('header', { class: 'qle-update-header' }, [
              ctx.descriptor?.iconUrl
                ? h('img', { src: ctx.descriptor.iconUrl, alt: '', width: 44, height: 44 })
                : null,
              h('div', [
                h('div', { class: 'qle-update-kicker' }, '更新说明'),
                h('h2', { id: 'qle-update-title', class: 'qle-update-title' }, note.title),
              ]),
            ]),
            h('p', { id: 'qle-update-summary', class: 'qle-update-summary' }, note.summary),
            list(note.items.slice(0, 3)),
            note.items.length > 3 ? h('details', { class: 'qle-update-more' }, [
              h('summary', '其他改进（' + (note.items.length - 3) + '）'),
              list(note.items.slice(3)),
            ]) : null,
            h('footer', { class: 'qle-update-footer' }, [
              h('p', { class: 'qle-update-feedback' }, '遇到问题或有建议，欢迎到仓库反馈。'),
              h('div', { class: 'qle-update-actions' }, [
                h('a', {
                  class: 'qle-update-repo',
                  href: note.repo,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                }, '仓库'),
                h('button', {
                  type: 'button', class: 'qle-update-confirm', onClick: close,
                }, '知道了'),
              ]),
            ]),
          ]),
        ]);
      };
    },
  });
}

// 在其他主题下也可显示，样式只作用于晴岚自己的插件卡与设置。
const CHOOSER_CSS = `
  .plugin-card:has(> .ql-first-host) > .plugin-card-description {
    display: none;
  }

  .plugin-card > .ql-first-host {
    position: relative;
    min-width: 0;
    font-family: inherit;
  }

  .plugin-card-primary-actions > .ql-card-repo-host {
    display: contents;
  }

  .ql-repo-action {
    gap: 4px;
  }

  .ql-repo-action svg,
  .ql-help-link svg {
    flex: none;
  }

  .ql-first {
    --ink: #162c3b;
    --tone: #546877;
    --action: #235fba;
    --key: #235fba;
    --on: #fff;
    --tint: #357be61b;
    --stroke: #36557f21;
    --paper: #ffffff90;
    color: var(--ink);
    font-size: 13px;
    line-height: 1.45;
  }

  .ql-first.is-mint {
    --action: #116855;
    --key: #14765f;
    --tint: #278a7717;
  }

  .ql-first.is-night {
    --ink: #eff8ff;
    --tone: #bfcede;
    --action: #99c8ff;
    --key: #9ecaff;
    --on: #102338;
    --stroke: #d4eaff26;
    --tint: #91bdff23;
    --paper: #ffffff09;
  }

  .ql-first.is-night.is-mint {
    --action: #8fe5ce;
    --key: #84e2c3;
    --tint: #8fe5ce1a;
  }

  .ql-first-host .ql-first {
    padding: 12px 13px 11px;
    border-radius: 14px;
    background: var(--paper);
    border: 1px solid var(--stroke);
  }

  .ql-first-top, .ql-first-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .ql-first-top {
    margin-bottom: 8px;
    min-height: 24px;
  }

  .ql-first-top strong {
    color: var(--ink);
    font-size: 14px;
    font-weight: 650;
  }

  .ql-first button {
    font-family: inherit;
    color: inherit;
    cursor: pointer;
    border: 0;
    background: none;
    padding: 0;
    font-size: 13px;
    line-height: 1.4;
  }

  .ql-first button:disabled {
    cursor: not-allowed;
    opacity: .6;
  }

  @layer base {
    .ql-first :is(button, .ql-help-link):focus-visible {
      outline: 2px solid var(--action) !important;
      outline-offset: 2px !important;
    }
  }

  .ql-first .ql-text-link {
    color: var(--tone);
    font-size: 12px;
    min-height: 24px;
    padding-inline: 3px;
  }

  .ql-first .ql-text-link:enabled:hover {
    color: var(--action);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .ql-first .ql-chooser-links {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px 10px;
    margin-right: auto;
  }

  .ql-first .ql-help-link {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 24px;
    padding: 3px 4px;
    border-radius: 6px;
    color: var(--tone);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
    text-decoration: none;
    transition: color 150ms ease, background-color 150ms ease;
  }

  .ql-first .ql-help-link:hover {
    color: var(--action);
    background: var(--tint);
    text-decoration: none;
  }

  .ql-picks {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .ql-first .ql-pick {
    isolation: isolate;
    position: relative;
    min-height: 73px;
    overflow: hidden;
    border-radius: 12px;
    display: flex;
    align-items: flex-start;
    padding: 11px 12px;
    background: linear-gradient(120deg, var(--pale), var(--mid));
    color: var(--deep);
    box-shadow: inset 0 0 0 1px var(--edge);
    font-weight: 650;
    transition: box-shadow 140ms ease;
  }

  .ql-first .ql-pick-mint {
    --pale: #f2fff9;
    --mid: #a7ecdc;
    --deep: #085846;
    --edge: #1ea98328;
    --ridge: #31bda0;
    --peak: #5bdbb4;
  }

  .ql-first .ql-pick-sky {
    --pale: #f3faff;
    --mid: #afd9ff;
    --deep: #174677;
    --edge: #397cce27;
    --ridge: #3d87ed;
    --peak: #73bff9;
  }

  .ql-first.is-night .ql-pick-mint {
    --pale: #102c35;
    --mid: #176253;
    --deep: #c5ffea;
    --peak: #219279;
    --ridge: #27ba99;
  }

  .ql-first.is-night .ql-pick-sky {
    --pale: #14294b;
    --mid: #2d5186;
    --deep: #dfedff;
    --peak: #427acc;
    --ridge: #69afff;
  }

  .ql-pick-scenery {
    position: absolute;
    inset: 0;
    z-index: -1;
    background: radial-gradient(circle at 77% 32%, #fffffbee 0 6px, #ffffff44 7px, transparent 21px);
    transition: background-color 140ms ease;
  }

  .ql-pick-scenery::before, .ql-pick-scenery::after {
    content: '';
    position: absolute;
    bottom: -1px;
    width: 100%;
    height: 100%;
  }

  .ql-pick-scenery::before {
    left: 0;
    background: linear-gradient(155deg, var(--peak), transparent 94%);
    clip-path: ellipse(64% 46% at 24% 102%);
  }

  .ql-pick-scenery::after {
    right: 0;
    background: linear-gradient(190deg, var(--ridge) 22%, transparent 94%);
    mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 72' preserveAspectRatio='none'%3E%3Cpath d='M0 71C72 66 96 19 161 33V74H0Z'/%3E%3C/svg%3E") center/100% 100% no-repeat;
  }

  .ql-pick-name {
    font-size: 14px;
    letter-spacing: .03em;
  }

  .ql-first .ql-pick[aria-pressed=false]:enabled:hover {
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--deep) 30%, transparent);
  }

  .ql-first .ql-pick[aria-pressed=true] {
    box-shadow: inset 0 0 0 2px var(--ridge);
  }

  .ql-first .ql-pick:enabled:hover .ql-pick-scenery {
    background-color: rgb(255 255 255 / 12%);
  }

  .ql-first .ql-pick:enabled:active .ql-pick-scenery {
    background-color: rgb(12 41 70 / 10%);
    transition-duration: 75ms;
  }

  .ql-current-label {
    position: absolute;
    left: 12px;
    top: 34px;
    font-weight: 500;
    font-size: 11px;
  }

  .ql-first-caption {
    margin-top: 8px;
    color: var(--tone);
    font-size: 12px;
  }

  .ql-first-actions {
    margin-top: 10px;
    gap: 8px;
    justify-content: flex-end;
  }

  .ql-first-actions button:not(.ql-text-link) {
    min-height: 33px;
    border-radius: 10px;
    font-weight: 600;
    padding: 6px 15px;
    transition: background-color 120ms ease;
  }

  .ql-first-actions .ql-done {
    color: var(--on);
    background: var(--key);
  }

  .ql-first-actions .ql-go-adjust {
    color: var(--action);
    background: var(--tint);
  }

  .ql-first-actions .ql-done:enabled:hover {
    background: color-mix(in srgb, var(--key) 86%, var(--ink));
  }

  .ql-first-actions .ql-go-adjust:enabled:hover {
    background: color-mix(in srgb, var(--key) 18%, transparent);
  }

  .ql-first-actions .ql-done:enabled:active {
    background-color: color-mix(in srgb, var(--key) 75%, var(--ink));
    transition-duration: 75ms;
  }

  .ql-first-actions .ql-go-adjust:enabled:active {
    background-color: color-mix(in srgb, var(--key) 25%, transparent);
    transition-duration: 75ms;
  }

  @media (prefers-reduced-motion: reduce) {
    .ql-first :is(button, .ql-pick-scenery, .ql-help-link) { transition: none !important; }
  }

  @media (max-width: 650px) {
    .ql-first .ql-pick { padding: 9px 8px; }
    .ql-first .ql-first-actions button { padding-inline: 9px; }
  }
`;

// 首次启用与后续升级共用版本记录。只在用户主动选择时改变配色。
const THEME_CHOICES = PRESETS.map(({ id, tint }) => ({
  key: JSON.stringify([PLUGIN_ID, id]),
  tint,
  label: tint === 'mint' ? '薄荷绿' : '晴空蓝',
}));

function externalLinkIcon(h, size = 14) {
  return h('svg', {
    viewBox: '0 0 24 24',
    width: size,
    height: size,
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  }, [
    h('path', { d: 'M12 6h6v6' }),
    h('path', { d: 'M18 6l-9 9' }),
    h('path', { d: 'M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5' }),
  ]);
}

function externalLink(h, text, href, className) {
  return h('a', {
    class: className,
    href,
    target: '_blank',
    rel: 'noopener noreferrer',
    title: href,
  }, [externalLinkIcon(h), h('span', text)]);
}

function openExternalUrl(url) {
  try {
    const ipc = window.electron?.ipcRenderer;
    if (ipc && typeof ipc.send === 'function') {
      ipc.send('open-external', url);
      return;
    }
  } catch {
    // 非 Electron 环境继续使用浏览器方式打开。
  }
  window.open(url, '_blank', 'noopener,noreferrer');
}

function createRepoAction(ctx) {
  const { h, defineComponent } = ctx.vue;
  return defineComponent({
    name: 'QinglanFeedbackAction',
    setup() {
      return () => h('button', {
        type: 'button',
        class: [
          'ql-repo-action',
          'app-focus-ring-soft inline-flex items-center justify-center echo-button-motion',
          'active:scale-[0.98] disabled:opacity-60 disabled:active:scale-100 disabled:cursor-not-allowed',
          'soft-secondary-action echo-button-sized echo-button-standard echo-button-control echo-button-secondary',
        ].join(' '),
        title: '到 GitHub 提交问题或建议',
        'aria-label': '问题反馈（在 GitHub 打开）',
        onClick: () => openExternalUrl(PLUGIN_FEEDBACK_URL),
      }, [externalLinkIcon(h, 14), h('span', '反馈')]);
    },
  });
}

function createColorChooser(ctx, { dismiss, adjust }) {
  const { h, defineComponent, ref, nextTick } = ctx.vue;
  const theme = ctx.stores.theme;
  const inline = !!dismiss;

  return defineComponent({
    name: inline ? 'QinglanFirstChoice' : 'QinglanChooser',
    setup() {
      const root = ref(null);
      const change = ref(null);
      const error = ref('');

      async function focusAfterRender(selector) {
        await nextTick();
        root.value?.querySelector(selector)?.focus({ preventScroll: true });
      }

      function select(choice, event) {
        if (theme.preview || choice.key === theme.effectiveThemeKey) return;
        const previous = theme.desiredThemeKey;
        try {
          theme.selectTheme(choice.key);
          if (theme.effectiveThemeKey !== choice.key) {
            if (theme.desiredThemeKey === choice.key) theme.selectTheme(previous);
            error.value = '暂时无法应用，请前往主题中心查看。';
            return;
          }
          change.value = { previous, selected: choice.key };
          error.value = '';
          if (inline && event?.detail === 0) focusAfterRender('.ql-go-adjust');
        } catch {
          error.value = '暂时无法应用，请前往主题中心查看。';
        }
      }

      function undo(event) {
        const last = change.value;
        if (!last || theme.preview || theme.desiredThemeKey !== last.selected) return;
        try {
          theme.selectTheme(last.previous);
          change.value = null;
          error.value = '';
          if (event?.detail === 0) focusAfterRender('.ql-pick');
        } catch {
          error.value = '原主题当前不可用，请在主题中心重新选择。';
        }
      }

      const action = (text, onClick, className) =>
        h('button', { type: 'button', class: className, onClick }, text);

      const swatch = (choice) => {
        const selected = choice.key === theme.effectiveThemeKey;
        return h('button', {
          type: 'button',
          key: choice.key,
          class: 'ql-pick ql-pick-' + choice.tint,
          'aria-pressed': String(selected),
          'aria-label': '应用' + choice.label,
          disabled: !!theme.preview,
          onClick: (event) => select(choice, event),
        }, [
          h('span', { class: 'ql-pick-scenery', 'aria-hidden': 'true' }),
          h('span', { class: 'ql-pick-name' }, choice.label),
          selected ? h('span', { class: 'ql-current-label' }, '使用中') : null,
        ]);
      };

      return () => {
        const current = THEME_CHOICES.find((item) => item.key === theme.effectiveThemeKey);
        const canUndo = current && current.key === change.value?.selected && !theme.preview;
        const confirmed = inline && canUndo;
        let caption = '点击即应用，可在这里撤销本次更换。';
        if (theme.preview) caption = '请先完成主题中心里的预览。';
        else if (confirmed) caption = '可在「外观调整」中修改雾白度、阴影和性能模式。';
        else if (current) caption = '正在使用' + current.label + '，可随时切换。';

        return h('section', {
          ref: root,
          class: ['ql-first', { 'is-night': theme.isDark, 'is-mint': current?.tint === 'mint' }],
          'aria-label': '晴岚配色',
          onKeydown: (event) => {
            if (inline && event.key === 'Escape') {
              event.preventDefault();
              event.stopPropagation();
              dismiss();
            }
          },
        }, [
          inline ? h('div', { class: 'ql-first-top' }, [
            h('strong', { role: 'status' }, confirmed ? '已应用 · ' + current.label : '选一款配色'),
            confirmed ? action('撤销', undo, 'ql-text-link') : action('暂不更换', dismiss, 'ql-text-link'),
          ]) : null,
          !confirmed ? h('div', { class: 'ql-picks' }, THEME_CHOICES.map(swatch)) : null,
          h('div', { class: 'ql-first-caption', role: 'status' }, error.value || caption),
          current && !theme.preview ? h('div', { class: 'ql-first-actions' }, [
            !inline ? h('div', { class: 'ql-chooser-links' }, [
              externalLink(h, 'GitHub 仓库', PLUGIN_REPO_URL, 'ql-help-link'),
              externalLink(h, '问题反馈', PLUGIN_FEEDBACK_URL, 'ql-help-link'),
            ]) : null,
            action('外观调整', adjust, 'ql-go-adjust'),
            !inline && canUndo ? action('撤销', undo, 'ql-text-link') : null,
            inline ? action('完成', dismiss, 'ql-done') : null,
          ]) : null,
        ]);
      };
    },
  });
}

function setupWelcome(ctx) {
  if (!ctx.router?.currentRoute || !ctx.vue) return;
  const router = ctx.router;
  const theme = ctx.stores?.theme;
  const route = () => router?.currentRoute?.value;
  const onPluginPage = () => route()?.name === 'plugin-management';
  const isMain = () => /^\/main(?:\/|$)/.test(route()?.path || '');
  const isOurs = () => THEME_CHOICES.some((choice) => choice.key === theme?.effectiveThemeKey);
  let stopped = false;
  let disposeCard;
  let stopWatching;
  let stopWaiting;
  let settingsButton;
  let disposeStyles;
  let disposeSettings;
  let disposeRepoAction;
  let stopRepoWatch;
  let repoRetryTimer = 0;
  let frame;

  function dismiss() {
    stopWatching?.();
    stopWatching = null;
    const button = settingsButton;
    settingsButton = null;
    button?.removeEventListener('click', dismiss);
    const restoreFocus = !stopped && onPluginPage() && button &&
      document.activeElement?.closest?.('.ql-first-host');
    disposeCard?.();
    disposeCard = null;
    if (restoreFocus) button.focus?.({ preventScroll: true });
  }

  async function adjust() {
    if (stopped || !onPluginPage() || !isOurs() || theme.preview) return;
    dismiss();
    // 宿主没有公开的抽屉 API。仅在用户请求后匹配一次，找不到则留在主题中心。
    if (!router.push) return ctx.theme.openThemes?.();
    const onThemes = () => !stopped && route()?.name === 'themes' && isOurs() && !theme.preview;
    try {
      await router.push({ name: 'themes' });
      await ctx.vue.nextTick();
      if (!onThemes()) return;
      const button = document.querySelector('.theme-center .theme-heading-actions > button.theme-action');
      if (!button || button.disabled || button.textContent.trim() !== '外观调整') return;
      if (button.getAttribute('aria-expanded') === 'false') button.click();
      await ctx.vue.nextTick();
      if (!onThemes()) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        if (!onThemes() || button.getAttribute('aria-expanded') !== 'true') return;
        document.querySelector('.theme-adjustments-drawer .ql-appearance')
          ?.scrollIntoView({ block: 'start', behavior: 'instant' });
      });
    } catch {
      if (!stopped && onPluginPage()) ctx.theme.openThemes?.();
    }
  }

  function findOurInstalledCard() {
    return Array.from(document.querySelectorAll('.plugin-card-grid article.plugin-card:not(.marketplace-card)'))
      .find((el) => el.querySelector('.plugin-card-id')?.textContent.trim() === 'ID: ' + PLUGIN_ID);
  }

  function disposeRepoButton() {
    if (repoRetryTimer) {
      window.clearTimeout(repoRetryTimer);
      repoRetryTimer = 0;
    }
    disposeRepoAction?.();
    disposeRepoAction = null;
  }

  function mountRepoButton() {
    if (stopped || !isMain() || !onPluginPage() || !ctx.ui?.mount) return false;
    if (document.querySelector('.plugin-card-primary-actions > .ql-card-repo-host .ql-repo-action')) {
      return true;
    }
    const target = findOurInstalledCard()
      ?.querySelector('.plugin-card-primary-actions > .plugin-settings-btn');
    if (!target) return false;
    try {
      const dispose = ctx.ui.mount(target, createRepoAction(ctx), {
        className: 'ql-card-repo-host',
        position: 'after',
      });
      if (typeof dispose !== 'function') return false;
      disposeRepoAction = dispose;
      return true;
    } catch (error) {
      report(error);
      return false;
    }
  }

  function scheduleRepoButton(allowRetry = true) {
    ctx.vue.nextTick(() => {
      if (stopped || !isMain() || !onPluginPage() || disposeRepoAction) return;
      if (mountRepoButton() || !allowRetry) return;
      // 插件管理页是异步路由。只在该页做一次短延迟补挂，不常驻轮询。
      repoRetryTimer = window.setTimeout(() => {
        repoRetryTimer = 0;
        if (!stopped && isMain() && onPluginPage()) scheduleRepoButton(false);
      }, 160);
    });
  }

  function syncRepoButton() {
    disposeRepoButton();
    if (onPluginPage()) scheduleRepoButton();
  }

  function mountChoice() {
    const card = findOurInstalledCard();
    const main = card?.querySelector('.plugin-card-main');
    if (!main || card.querySelector('.ql-first-host')) return false;
    disposeCard = ctx.ui.mount(main, createColorChooser(ctx, { dismiss, adjust }), {
      className: 'ql-first-host',
      position: 'after',
    });
    if (!card.querySelector('.ql-first-host .ql-first')) {
      dismiss();
      return false;
    }
    stopWatching = ctx.vue.watch(() => route()?.fullPath, dismiss);
    settingsButton = card.querySelector('.plugin-settings-btn');
    settingsButton?.addEventListener('click', dismiss, { once: true });
    return true;
  }

  async function showUpdate(note, version) {
    updateNoticeTimer = 0;
    if (stopped || !isMain() || document.visibilityState !== 'visible') return;
    updateNoticeCssDispose = ctx.css.inject(UPDATE_NOTICE_CSS, { id: 'clear-glass-theme-update-notice' });
    updateNoticeDispose = ctx.ui.teleport(createUpdateNotice(ctx, note), {
      id: 'clear-glass-theme-update-notice-root',
    });
    await ctx.storage.set('lastSeenVersion', version);
  }

  async function start() {
    if (stopped || !isMain()) return;
    const chooserAvailable = theme?.selectTheme && ctx.ui?.settings?.define && ctx.css?.inject;
    if (chooserAvailable) {
      disposeStyles = ctx.css.inject(CHOOSER_CSS, { id: 'qinglan-color-chooser' });
      disposeSettings = ctx.ui.settings.define({
        title: '晴岚配色',
        description: '点击切换配色，深浅模式沿用 EchoMusic 设置。',
        component: createColorChooser(ctx, { adjust }),
      });
    }

    const version = String(ctx.manifest?.version || '').trim();
    if (!version || !ctx.storage?.get || !ctx.storage?.set) return;
    const previous = await ctx.storage.get('lastSeenVersion');
    if (stopped || !isMain()) return;
    if (previous) {
      // 兼容引导上线前的安装。降级也不回写较低版本，避免升回来时重复通知。
      if (compareVersions(version, previous) <= 0) return;
      const note = UPDATE_NOTES[version];
      if (note && ctx.ui?.teleport && ctx.css?.inject) {
        updateNoticeTimer = window.setTimeout(() => showUpdate(note, version).catch(report), 900);
      }
      return;
    }

    // 第一次激活不再显示更新说明。只有可见的插件管理页才会尝试内嵌选择器。
    await ctx.vue.nextTick();
    if (stopped || !isMain() || document.visibilityState !== 'visible') return;
    if (chooserAvailable && ctx.ui.mount && onPluginPage() && !isOurs() && !theme.preview) {
      if (!mountChoice()) return;
    }
    await ctx.storage.set('lastSeenVersion', version);
  }

  function report(error) {
    if (!stopped) console.warn(`[${PLUGIN_ID}] 配色引导或更新说明暂不可用`, error);
  }

  // 冷启动可能停在加载页。只等待主窗口的第一次进入，不跟随壁纸或迷你窗口。
  function enter() {
    if (stopped || !isMain()) return;
    stopWaiting?.();
    stopWaiting = null;
    start().catch(report);
  }

  stopRepoWatch = ctx.vue.watch(
    () => onPluginPage() ? (route()?.fullPath || 'plugin-management') : '',
    syncRepoButton,
    { flush: 'post' },
  );
  if (onPluginPage()) scheduleRepoButton();

  if (isMain()) enter();
  else if (['/', '/login', ''].includes(route()?.path || '')) {
    stopWaiting = ctx.vue.watch(() => route()?.path, enter);
  }

  return () => {
    stopped = true;
    stopWaiting?.();
    stopRepoWatch?.();
    stopRepoWatch = null;
    disposeRepoButton();
    if (frame != null) cancelAnimationFrame(frame);
    dismiss();
    disposeSettings?.();
    disposeStyles?.();
  };
}

export function activate(ctx) {
  if (!ctx.theme || typeof ctx.theme.register !== 'function') {
    throw new Error('晴岚主题需要支持 ctx.theme 的 EchoMusic 版本');
  }

  if (disposeWelcome) deactivate();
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
    `[${PLUGIN_ID}] 已注册两款主题，可从插件设置或主题中心选择：${PRESETS.map((item) => item.title).join(' / ')}`,
  );
  disposeWelcome = setupWelcome(ctx);
}

export function deactivate() {
  disposeWelcome?.();
  disposeWelcome = null;
  if (updateNoticeTimer) window.clearTimeout(updateNoticeTimer);
  updateNoticeTimer = 0;
  updateNoticeDispose?.();
  updateNoticeDispose = null;
  updateNoticeCssDispose?.();
  updateNoticeCssDispose = null;
}
