const PLUGIN_ID = 'clear-glass-theme';
const ACTIVE_CLASS = 'ql-theme-active';
const PLUGIN_REPO_URL = 'https://github.com/zhonglixun/echomusic-clear-glass-theme';
const PLUGIN_FEEDBACK_URL = PLUGIN_REPO_URL + '/issues';
const SIDEBAR_ICON_KEY_BY_LABEL = {
  '我最喜爱': 'favorite',
  '播放历史': 'history',
  '私人 FM': 'radio',
  '音乐云盘': 'cloud',
  '已购音乐': 'purchased',
  '本地音乐': 'local',
  '下载管理': 'download',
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

// 三款主题共用 24 格墨线、日夜两档点彩。只认宿主内置项，不替换资源封面。
const HEART = 'M12 20.2 4.4 12.6A5.1 5.1 0 1 1 12 5.82 5.1 5.1 0 1 1 19.6 12.6Z';
const NAV_SIGNS = {
  home: ['fa5c41', 'ff9177', 'M15.5 3.9a9 9 0 1 0 4.6 10.5M21 2.7v3.1q0 1.1-.9 1.8L17 10',
    'M11.5 8.9a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 1 1 0-7.2M11.5 11.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 1 0 0-2.6',
    'M15.5 3.9a9 9 0 1 0 4.6 10.5l-1.6.5c-4.9 1.5-8.2-4-5-8Z'],
  explore: ['1687ed', '6ebaff', 'M3 13.6A9 9 0 0 1 13.6 3M21 10.4A9 9 0 0 1 10.4 21M8 11l5 5-8 3Z',
    'M20.2 3.1q1.2-.5.7.7l-4.2 10q-.3.8-1 .2L10 8.3q-.6-.7.2-1Z'],
  'playlist-categories': ['049e95', '4ddbc2', 'M3 12V6.5Q3 4 5.5 4H9l3 3h6.5Q21 7 21 9.5v8q0 2.5-2.5 2.5h-13Q3 20 3 17.5V12M3 12h18',
    'M6 14h9q-3 3.5-9 4Z'],
  'free-listen': ['168fa8', '8fd7df', 'M4 5h16q1 0 1 1v3a3 3 0 0 0 0 6v3q0 1-1 1H4q-1 0-1-1v-3a3 3 0 0 0 0-6V6q0-1 1-1Z',
    'M10 9q0-.9.9-.5l4.3 2.9q.9.6 0 1.2l-4.3 2.9q-.9.4-.9-.5Z'],
  'new-song': ['df783f', 'f6ad89', 'M12 3a9 9 0 1 0 9 9m-6.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
    'M18 1q1 0 1.2 1.4.6 2 2.4 2.5Q23 5 23 6t-1.4 1.1q-1.8.5-2.4 2.5Q19 11 18 11t-1.2-1.4q-.5-2-2.4-2.5Q13 7 13 6t1.4-1.1q1.9-.5 2.4-2.5Q17 1 18 1Z'],
  'discover-flow': ['8769bd', 'bcadff', 'M8 4h9q3 0 3 3v10q0 3-3 3H8q-3 0-3-3V7q0-3 3-3ZM2 9v6',
    'M10 8.5q0-1 .9-.5l5.1 3.4q.8.6 0 1.2L10.9 16q-.9.5-.9-.5Z'],
  'personal-fm': ['ff574a', 'ff8e80', 'M4.5 6a10 10 0 0 0 0 12m15-12a10 10 0 0 1 0 12M7.5 11v5m9-8v5',
    'M10.4 6q0-1.6 2-2.4 1.2-.5 1.2.7V18q0 1.6-2 2.4-1.2.5-1.2-.7Z'],
  recommend: ['de6274', 'ffa0b1', 'M7.5 2.5v4m9-4v4M3 9.5h18M6 4.5h12q3 0 3 3V18q0 3-3 3H6q-3 0-3-3V7.5q0-3 3-3Z',
    'M12 18.7 8.8 15.5A2.15 2.15 0 1 1 12 12.65 2.15 2.15 0 1 1 15.2 15.5Z'],
  ranking: ['ffa400', 'ffce49', 'M6.5 6H2.4q.1 5.6 5.2 6.3M17.5 6h4.1q-.1 5.6-5.2 6.3M6.5 4h11v5.2q0 6.6-5.5 6.6T6.5 9.2ZM12 16v4.5m-4 0h8',
    'M8.6 10.2Q12 10 15.4 6.8v2.4q0 4.5-3.4 4.5-3 0-3.4-3.5Z'],
  'artist-recommendations': ['5d83ae', '94b9df', 'M14 7.6a4.2 4.2 0 1 1-8.4 0 4.2 4.2 0 1 1 8.4 0M2.7 20.5c0-7.5 14.2-7.5 14.2 0m.4-6.2q4 1.2 4 5.1',
    'M16 3.4c6.1.6 6.1 7.8 0 8.4q-.8.1-.4-.8 2-3.4 0-6.8-.4-.9.4-.8Z'],
  purchased: ['3d9b6e', '9bcba7', 'M8 8V6.5a4 4 0 1 1 8 0V8M6.4 7h11.2q2 0 2.2 2l1 9.5Q21 21 18.5 21h-13Q3 21 3.2 18.5l1-9.5q.2-2 2.2-2Z',
    'M8 13q.8-.9 1.6 0l1.5 1.6 3.4-3.4q.8-.9 1.6 0 .8.8 0 1.6l-4.2 4.3q-.8.8-1.6 0L8 14.6q-.8-.8 0-1.6Z'],
  'listen-together': ['9462b3', 'd2a6ee', 'M3 16v-4a9 9 0 0 1 18 0v4M7.5 12.5v8H7a4 4 0 1 1 0-8ZM16.5 12.5v8h.5a4 4 0 1 0 0-8Z',
    'M10.7 11.8q0-1.2 1.7-1.9.9-.4.9.7v6q0 1.2-1.7 1.9-.9.4-.9-.7Z'],
  favorites: ['f24962', 'ff8097', HEART,
    'M10.6 16.7Q16.3 12.2 18 6.6a3.1 3.1 0 0 1 .2 4.6l-5.3 5.3q-1.1 1.1-2.3.2Z'],
  cloud: ['508ee0', '82befc', 'M7.1 19H6a4.6 4.6 0 0 1-.3-9.2 6.3 6.3 0 0 1 12.5-.6A5 5 0 0 1 17 19h-.6',
    'M13.6 8.7q1.4-.5 1.4.9v7.3c0 3.6-6.1 3.5-6.1.5q0-3 4-2.7V10q0-1 .7-1.3Z'],
  history: ['4b84bc', '92c4fc', 'M3.6 8.1a9 9 0 1 1-.2 7.1M2.5 4v5h5',
    'M10.1 8.4q0-1.2 1.1-.6l5.3 3.5q1 .7 0 1.4l-5.3 3.5q-1.1.6-1.1-.6Z'],
  local: ['6584ac', '90b2db', 'M2.8 6.4q0-2.4 2.4-2.4H9l3 2.5h6.8q2.4 0 2.4 2.4v8.6q0 2.5-2.4 2.5H5.2q-2.4 0-2.4-2.5Z',
    'M5 14q8 0 14-4v6.5q0 1.3-1.3 1.3H6.3Q5 17.8 5 16.5Z'],
  download: ['5183b5', '97c1e9', 'M3 14v3q0 3.5 3.5 3.5h11Q21 20.5 21 17v-3',
    'M10.7 3.8q0-1.3 1.6-1.7 1-.3 1 .8V12l3.2-3.1q.9-.9 1.7 0 .9.8 0 1.7l-5.3 5.3q-.9.9-1.8 0l-5.3-5.3q-.9-.9 0-1.7.8-.9 1.7 0l3.2 3.1Z'],
};

// 首页标题和「管理推荐」共用同一套图形和语义色。
const CARD_SIGNS = {
  'fm': ['icon-personal-fm', ...NAV_SIGNS['personal-fm'].slice(2, 4)],
  'daily': ['icon-recommend', ...NAV_SIGNS['recommend'].slice(2, 4)],
  'style': ['icon-explore', "M3 7H7M13 7H21M3 17H11M17 17H21M12.7 7A2.8 2.8 0 1 1 7.1 7 2.8 2.8 0 1 1 12.7 7M16.9 17A2.8 2.8 0 1 1 11.3 17 2.8 2.8 0 1 1 16.9 17"],
  '3001': ['icon-free-listen', "M2.7 16V12a9.3 9.3 0 0 1 18.6 0V16M7.7 12.5V20.5H6.7A4 4 0 0 1 6.7 12.5ZM16.3 12.5V20.5H17.3A4 4 0 0 0 17.3 12.5ZM12 11.1V17.5"],
  '3004': ['icon-listen-together', "M2 9 6 3.8H18L22 9 12 20.8ZM2 9H22M8.5 9 12 4 15.5 9 12 20.8Z", "", 1.7],
  '3005': ['icon-discover-flow', "M10 4.4C10.7 9.9 12.8 12.1 18.2 12.8C12.8 13.5 10.7 15.6 10 21.2C9.3 15.6 7.2 13.5 1.8 12.8C7.2 12.1 9.3 9.9 10 4.4ZM18.6 2V8.3M15.5 5.2H21.7"],
  '3006': ['icon-new-song', "M2.6 7.7H21.4V12H2.6ZM4.2 12V19Q4.2 21 6.2 21H17.8Q19.8 21 19.8 19V12M12 7.7V21M12 7.5C4 8.8 4 2.6 7.2 2.6Q9.6 2.6 12 7.5C20 8.8 20 2.6 16.8 2.6Q14.4 2.6 12 7.5Z"],
  '3014': ['heart', HEART],
  '3101': ['star', "M12 2.5 15.1 8.5 21.8 9.5 17 14.3 18.1 21 12 17.8 5.9 21 7 14.3 2.2 9.5 8.9 8.5Z"],
  '3102': ['icon-explore', "M9.5 16.4V5.7L18.6 3.3V8M9.5 16.4A3.6 3.1 0 1 1 2.3 16.4A3.6 3.1 0 1 1 9.5 16.4M13.3 20Q13.3 14.7 20.9 14.7M17.8 11.5 21.2 14.7 17.8 17.9"],
  '3103': ['icon-listen-together', "M2.8 6H5.2C10.8 6 13.2 18 18.8 18H21.2M18.2 15 21.2 18 18.2 21M2.8 18H5.2Q7.5 18 9.7 14.7M14.4 9.3Q16.5 6 18.8 6H21.2M18.2 3 21.2 6 18.2 9"],
  '3107': ['icon-free-listen', ...NAV_SIGNS['free-listen'].slice(2, 4)],
  'new': ['icon-new-song', ...NAV_SIGNS['new-song'].slice(2, 4)],
};

// 工具图形随控件的 currentColor 变化，音量、收藏等状态仍由宿主决定。
const TOOL_SIGNS = [
  ['sidebar', ".sidebar [aria-label='折叠侧栏'] > svg", 'M10 3H8Q3 3 3 8v8q0 5 5 5h8q5 0 5-5V8q0-5-5-5ZM13.5 8.5 10 12l3.5 3.5'],
  ['sidebar', ".sidebar [aria-label='展开侧栏'] > svg", 'M10 3H8Q3 3 3 8v8q0 5 5 5h8q5 0 5-5V8q0-5-5-5ZM10.5 8.5 14 12l-3.5 3.5'],
  ['sidebar', '.sidebar-app-tools .sidebar-layout-entry > svg', 'M7 3.5h10q4 0 4 4v9q0 4-4 4H7q-4 0-4-4v-9q0-4 4-4ZM9 4v16m4-11h4m-4 5h2.5'],
  ['sidebar', ".sidebar-app-tool[aria-label='设置'] > svg", 'M9.5 3.2q2.5-1.5 5 0l4.6 2.7q2 1.2 2 3.6v5q0 2.4-2 3.6l-4.6 2.7q-2.5 1.5-5 0l-4.6-2.7q-2-1.2-2-3.6v-5q0-2.4 2-3.6ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0'],
  ['sidebar', ".sidebar-app-tool[aria-label='主题中心'] > svg", 'M8.4 3.5a3.8 3.8 0 0 0 7.2 0l5 2.6q1.2.7.7 2l-1.4 3.4-2.7-.9v8q0 2-2 2H8.8q-2 0-2-2v-8l-2.7.9-1.4-3.4q-.5-1.3.7-2Z'],
  ['sidebar', '.sidebar .account-trigger > svg, .sidebar svg.sidebar-collapse-arrow', 'M5.5 9 12 15.5 18.5 9', '', 2.3],
  ['sidebar', '.account-actions .account-action > svg', 'M9 5.5 15.5 12 9 18.5', '', 2.3],
  ['sidebar', '.sidebar .sidebar-section-action-slot .sidebar-section-action > svg', 'M4 12h16M12 4v16', '', 2.4],
  ['sidebar', ".sidebar .sidebar-section-action[aria-label='调整歌单顺序'] > svg", 'M7.5 20V4m-4 4 4-4 4 4m5-4v16m-4-4 4 4 4-4', '', 2.2],
  ['sidebar', ".sidebar .sidebar-section-action[aria-label='刷新歌单'] > svg", 'M20 9a8.5 8.5 0 1 0-.6 7.3M20.5 3.9v5.8h-5.8', '', 2.2],
  ['sidebar', '.sidebar .sidebar-playlist-action > svg', 'M3.5 6h17M9 6V4q0-1 1-1h4q1 0 1 1v2M5.5 6l.9 12q.2 3 3.1 3h5q2.9 0 3.1-3l.9-12M10 10v6m4-6v6'],
  ['sidebar', ".sidebar-rail-tab[aria-label='自建歌单'] > svg", 'M3 5h15M3 11h8m-8 6h6m8-6v10m-5-5h10'],
  ['sidebar', ".sidebar-rail-tab[aria-label='收藏歌单'] > svg", HEART],
  ['sidebar', ".sidebar-layout-section[data-sidebar-section-id='library'] .sidebar-layout-section-handle > svg", 'M3.5 6v12m5-14v16m5-13v11M17 5l4 14', '', 2.4],
  ['sidebar', ".sidebar-layout-icon-button[aria-pressed='true'] > svg", 'M2 12C6 3 18 3 22 12 18 21 6 21 2 12Z', 'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0'],
  ['sidebar', ".sidebar-layout-icon-button[aria-pressed='false'] > svg", 'M3 3l18 18M9.8 5.8Q17 4 22 12q-.9 1.9-2.6 3.3M5.2 7.8A14 14 0 0 0 2 12q5.4 9 14.6 5.6M9 10q-1.6 5.5 4.5 4.6'],
  ['shortcuts', '.shortcut-header-toggle > svg', 'M5 8.5l7 7 7-7', '', 2.5],
  ['shortcuts', ".sidebar :is(.shortcut-add, .shortcut-add-btn) > svg, .shortcut-picker button[aria-pressed='false'] > svg:last-child", 'M4 12h16M12 4v16', '', 2.4],
  ['shortcuts', ".shortcut-picker button[aria-pressed='true'] > svg:last-child", 'M4 12h16', '', 2.4],
  ['shortcuts', '.sidebar .shortcut-remove > svg', 'M5.5 5.5l13 13m0-13-13 13', '', 2.2],
  // 顶栏动作的 key 是 [pluginId,id]；只匹配 null 所有者，不覆盖同名插件。
  ["titlebar", ".titlebar-nav .nav-btn[aria-label='后退'] > svg", "M14.8 5.4 8.9 11.3Q8.2 12 8.9 12.7L14.8 18.6"],
  ["titlebar", ".titlebar-nav .nav-btn[aria-label='前进'] > svg", "M9.2 5.4 15.1 11.3Q15.8 12 15.1 12.7L9.2 18.6"],
  ["titlebar", ".titlebar-nav .nav-btn[aria-label='刷新'] > svg", "M20 4.4V10H14.4M19.7 9A8.3 8.3 0 1 0 19.6 15.5"],
  ["titlebar", ".tb-search-icon-btn > svg.tb-search-icon", "M17.9 10.5A7.4 7.4 0 1 1 3.1 10.5a7.4 7.4 0 1 1 14.8 0ZM16 16 21 21", "", 2.1],
  ["titlebar", ".tb-search-clear > svg", "M5.7 5.7 18.3 18.3M18.3 5.7 5.7 18.3", "", 2.2],
  ["titlebar", ".titlebar-tools .more-trigger > svg", "M4.3 12h.1M12 12h.1M19.7 12h.1", "", 3.65],
  ["titlebar", ".titlebar-more-row .titlebar-pin > svg", "M7 3.5H17M8.2 3.5 7.4 11 4 14.2V15H20V14.2L16.6 11 15.8 3.5M12 15V21.5", "", 1.8],
  ["titlebar", "[data-titlebar-key='[null,\"recognize\"]'].titlebar-action > svg,[data-titlebar-key='[null,\"recognize\"]'].titlebar-more-row .titlebar-drag-handle > svg", "M8.6 6A3.4 3.4 0 0 1 15.4 6V11A3.4 3.4 0 1 1 8.6 11ZM4.8 10.6A7.2 7.2 0 0 0 19.2 10.6M12 18V21.5M9.5 21.5H14.5"],
  ["titlebar", "[data-titlebar-key='[null,\"tasks\"]'].titlebar-action > svg,[data-titlebar-key='[null,\"tasks\"]'].titlebar-more-row .titlebar-drag-handle > svg", "M8.1 4.9H6.6Q4.3 4.9 4.3 7.2V19Q4.3 21.4 6.7 21.4H17.3Q19.7 21.4 19.7 19V7.2Q19.7 4.9 17.4 4.9H15.9M9.7 2.7H14.3A1.9 1.9 0 0 1 14.3 6.5H9.7A1.9 1.9 0 0 1 9.7 2.7ZM8.3 13.3 10.8 15.7 15.8 10.8"],
  ["titlebar", "[data-titlebar-key='[null,\"plugin-management\"]'].titlebar-action > svg,[data-titlebar-key='[null,\"plugin-management\"]'].titlebar-more-row .titlebar-drag-handle > svg", "M4.6 6.2H8.2C7.1 .5 15 .5 13.9 6.2H18V10.3C23.6 9.2 23.6 17.1 18 16V20Q18 21 17 21H13.5C14.6 15.3 6.7 15.3 7.8 21H4.6Q3 21 3 19.4V7.8Q3 6.2 4.6 6.2Z"],
  ["titlebar", ".window-actions .window-action[aria-label='打开 mini 播放器'] > svg", "M8.7 18.6H5Q2.6 18.6 2.6 16.2V6.6Q2.6 4.2 5 4.2H18.2Q20.6 4.2 20.6 6.6V8", "M13.4 11H20.1Q22 11 22 12.9V18.2Q22 20.1 20.1 20.1H13.4Q11.5 20.1 11.5 18.2V12.9Q11.5 11 13.4 11Z"],
  ["titlebar", ".window-actions:not(.is-fullscreen) .window-action[aria-label='切换全屏'] > svg", "M3 9V5Q3 3 5 3H9M15 3H19Q21 3 21 5V9M21 15V19Q21 21 19 21H15M9 21H5Q3 21 3 19V15", "", 2.25],
  ["titlebar", ".window-actions.is-fullscreen .window-action[aria-label='切换全屏'] > svg", "M3 8.5H7Q8.5 8.5 8.5 7V3M15.5 3V7Q15.5 8.5 17 8.5H21M21 15.5H17Q15.5 15.5 15.5 17V21M8.5 21V17Q8.5 15.5 7 15.5H3", "", 2.25],
  ["titlebar", ".window-caption-button[aria-label='最小化窗口'] > svg", "M4 12.4H20", "", 2],
  ["titlebar", ".window-caption-button[aria-label='最大化窗口'] > svg", "M6 4H18Q20 4 20 6V18Q20 20 18 20H6Q4 20 4 18V6Q4 4 6 4Z", "", 2],
  ["titlebar", ".window-caption-button[aria-label='还原窗口'] > svg", "M7.6 4.3Q7.6 2.8 9.3 2.8H19Q21.2 2.8 21.2 5V14.7Q21.2 16.4 19.7 16.4M5 7.6H14.2Q16.4 7.6 16.4 9.8V19Q16.4 21.2 14.2 21.2H5Q2.8 21.2 2.8 19V9.8Q2.8 7.6 5 7.6Z", "", 2],
  ["titlebar", ".window-caption-button[aria-label='关闭窗口'] > svg", "M5 5 19 19M19 5 5 19"],

  // 主内容区：按按钮本身的语义区分图形，不碰重复列表的布局和点击层。
  ["content", ".home-add-card[aria-label='管理推荐'] > svg,.dialog-content [data-ql-card-key] > button[title='添加推荐'] > svg,.batch-actions .batch-action.echo-button-soft-secondary > svg", "M4 12H20M12 4V20", "", 2.15],
  ["content", ".dialog-content [data-ql-card-key] > button[title='移除推荐'] > svg", "M4 12H20", "", 2.15],
  ["content", ".playlist-collection-section .collection-arrow.left > svg", "M15.5 4.4 8.7 11.2Q7.9 12 8.7 12.8L15.5 19.6", "", 2.25],
  ["content", ".playlist-collection-section .collection-arrow.right > svg,.recommendation-panel button[aria-label='更多'] > svg,.settings-section[data-section='about'] button[aria-label='查看声明'] > svg", "M8.5 4.4 15.3 11.2Q16.1 12 15.3 12.8L8.5 19.6", "", 2.25],
  ["content", ".theme-heading-actions .theme-action > svg,.color-picker-dynamic[aria-pressed='false'] .color-picker-dynamic-swatch > svg", "M12 2.6C6.8 2.6 2.5 6.8 2.5 12A9.6 9.6 0 0 0 12.2 21.5C14.6 21.5 15.7 19.9 14.6 17.8C13.6 15.8 14.5 14 16.8 14H18.2C24.7 14 21.1 2.6 12 2.6Z", "M6.1 12a1.45 1.45 0 1 0 2.9 0 1.45 1.45 0 1 0-2.9 0M9 7.7a1.45 1.45 0 1 0 2.9 0 1.45 1.45 0 1 0-2.9 0M14.4 8.5a1.45 1.45 0 1 0 2.9 0 1.45 1.45 0 1 0-2.9 0"],
  ["content", ".theme-color-swatch[aria-pressed='true'] > svg,.theme-card-preview .theme-selected > svg,:is(.echo-select-item-check,.add-to-checkbox.is-checked,.color-picker-swatch[aria-pressed='true'],.color-picker-dynamic.active .color-picker-dynamic-swatch,.spatial-file-action[aria-label='保存名称'],.classification-footer button[aria-pressed='true']) > svg", "M4.3 12.4 9.6 17.6 19.8 6.8", "", 2.55],
  ["content", ".radio-hero .radio-dislike > svg", "M3.2 3.2 20.8 20.8M4.93 4.93A5.1 5.1 0 0 0 4.4 12.6L12 20.2 16.1 16.1M8.7 3.94A5.1 5.1 0 0 1 12 5.82 5.1 5.1 0 1 1 19.6 12.6L18.4 13.8"],
  ["content", ".recommendation-panel button[aria-label='收藏'] > svg,:is(.song-action-favorite,.resume-fav-btn)[aria-pressed='false'] > svg,.action-row-wrap .action-btn.favorite:not(.emphasized) .icon-wrap > svg,:is(.sliver-collapsed-actions .action-icon,.memory-metric-icon) > svg:has(>path[d^='M19.5 12.572L12 20'])", HEART],
  ["content", ".recommendation-panel button[aria-label='取消收藏'] > svg,:is(.song-action-favorite,.resume-fav-btn)[aria-pressed='true'] > svg,.action-row-wrap .action-btn.favorite.emphasized .icon-wrap > svg,.sliver-collapsed-actions .action-icon > svg:has(>g>path[d^='M6.979 3.074a6 6']),.classification-footer > svg.classification-footer-icon:has(>g>path[d^='M6.979 3.074a6 6'])", HEART, HEART],
  ["content", ".song-actions .song-action[aria-label='播放 MV'] > svg", "M6.2 4.7H17.8Q21.7 4.7 21.7 8.6V15.4Q21.7 19.3 17.8 19.3H6.2Q2.3 19.3 2.3 15.4V8.6Q2.3 4.7 6.2 4.7Z", "M9.6 8.7Q9.6 7.6 10.6 8.2L16 11.3Q17 12 16 12.7L10.6 15.8Q9.6 16.4 9.6 15.3Z"],
  ["content", ".song-actions .song-action[aria-label='详情及评论'] > svg,.comment-reply > svg:has(>path[d^='m3 20l1.3-3.9'])", "M3 11C3 6.4 6.9 3.1 12 3.1S21.3 6.4 21.3 11 17.1 18.9 12 18.9L9.3 18.6 4.1 21 5.2 16.1Q3 14.1 3 11ZM8 10.9H8.4M11.9 10.9H12.3M15.8 10.9H16.2"],
  ["content", ".song-search-input + svg,.settings-search-shell :is(svg.settings-search-trigger-icon,svg.settings-search-icon),.settings-empty > svg,.cloud-upload-option-icon > svg:has(>path[d^='M3 10a7 7 0 1 0 14 0'])", "M17.9 10.5A7.4 7.4 0 1 1 3.1 10.5a7.4 7.4 0 1 1 14.8 0ZM16 16 21 21", "", 2.1],
  ["content", ".song-search-clear > svg,:is(.settings-search-clear,.settings-modal-close,.shortcut-input-clear,.dialog-close,.drawer-close,.echo-select-clear,.echo-select-tag-close,.spatial-file-action[aria-label='取消']) > svg", "M5.7 5.7 18.3 18.3M18.3 5.7 5.7 18.3", "", 2.2],
  ["content", ".action-row-wrap .action-btn:not(.primary) > svg,:is(.sliver-collapsed-actions .action-icon:not([aria-label='添加到']),.action-row-wrap .icon-wrap) > svg:has(>path[d^='M9 6h11M9 12h11'])", "M9.6 5.6H21M9.6 12H21M9.6 18.4H21M3.1 5.6 4.2 6.7 6.3 4.4M3.1 12 4.2 13.1 6.3 10.8M3.1 18.4 4.2 19.5 6.3 17.2"],
  ["content", ".batch-actions .batch-action.danger > svg,.comment-delete[aria-label='删除评论'] > svg,.floor-target-delete[aria-label='删除回复'] > svg,.settings-page .spatial-file-delete > svg,:is(.sliver-collapsed-actions .action-icon,.action-row-wrap .icon-wrap) > svg:has(>path[d^='M4 7h16m-10 4v6'])", "M3.1 6.3H20.9M8.4 6V4.7Q8.4 2.6 10.5 2.6H13.5Q15.6 2.6 15.6 4.7V6M5.4 6.5 6.2 19Q6.4 21.4 8.8 21.4H15.2Q17.6 21.4 17.8 19L18.6 6.5M10 10.3V17M14 10.3V17"],
  ["content", ".song-sort-btn > svg,.card-sort-btn > svg", "M7 20.6V3.4L3 7.7M7 3.4 11 7.7M17 3.4V20.6L21 16.3M17 20.6 13 16.3"],
  ["content", ".song-locate-btn > svg,.card-locate-btn > svg", "M19.2 12A7.2 7.2 0 1 1 4.8 12 7.2 7.2 0 1 1 19.2 12ZM12 2V5M12 19V22M2 12H5M19 12H22", "M14.7 12a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 1 1 5.4 0"],
  ["content", ".favorites-view :is(.favorites-classification-button,.sliver-collapsed-actions button[aria-haspopup='dialog'][aria-pressed]) > svg,.classification-footer > svg.classification-footer-icon:has(>path[d^='M4 4h16v2.172'])", "M3 4.5H21V6.7L14.3 13.2V19.2L9.7 21.3V13.2L3 6.7Z"],
  ["content", ".sliver-collapsed-actions button[aria-label='编辑歌单'] > svg,.spatial-file-action[aria-label='重命名'] > svg,.action-row-wrap .icon-wrap > svg:has(>path[d^='M4 20h4L18.5 9.5'])", "M15.5 4.3 4.1 15.7 2.8 21.2 8.3 19.9 19.7 8.5Q22.5 5.7 20 3.5T15.5 4.3ZM13.8 6 18 10.2M13.2 21H21"],
  ["content", ".sliver-collapsed-actions button[aria-label='分享听歌统计'] > svg,:is(.sliver-collapsed-actions .action-icon:not([aria-label='分享听歌统计']),.action-row-wrap .icon-wrap) > svg:has(>path[d^='M3 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0m12-6']),.cloud-upload-option-icon > svg:has(>path[d^='M4 17v2a2 2 0 0 0 2 2'])", "M12 14V2.7M7.9 6.8 12 2.7 16.1 6.8M7 10H5.7Q3.3 10 3.3 12.4V18.8Q3.3 21.2 5.7 21.2H18.3Q20.7 21.2 20.7 18.8V12.4Q20.7 10 18.3 10H17"],
  ["content", ".plugin-header-icon > svg,.settings-nav-item > svg:has(>path[d^='M4 7h3a1 1 0 0 0 1-1V5']),.settings-section[data-section='plugins'] > .flex > svg", "M4.6 6.2H8.2C7.1 .5 15 .5 13.9 6.2H18V10.3C23.6 9.2 23.6 17.1 18 16V20Q18 21 17 21H13.5C14.6 15.3 6.7 15.3 7.8 21H4.6Q3 21 3 19.4V7.8Q3 6.2 4.6 6.2Z"],
  ["content", ".plugin-header-actions button[aria-label='已授权文件与目录'] > svg", "M7.4 10V7a4.6 4.6 0 0 1 9.2 0M6.5 10H17.5Q20 10 20 12.5V18.8Q20 21.3 17.5 21.3H6.5Q4 21.3 4 18.8V12.5Q4 10 6.5 10ZM12 14.5V17"],
  ["content", ".plugin-header-actions button[aria-label='打开插件目录'] > svg,.cloud-upload-option-icon > svg:has(>path[d^='m5 19l2.757-7.351'])", "M2.4 17V6.1Q2.4 3.8 4.7 3.8H9L12 6.5H17.7Q20 6.5 20 8.8M2.5 17.4 5.1 11.8Q5.6 10.6 7.1 10.6H20Q22.7 10.6 21.7 13L19.6 18.1Q18.7 20.2 16.5 20.2H4.9Q2.4 20.2 2.4 17Z"],
  ["content", ".plugin-header-actions button[aria-label='刷新插件列表'] > svg", "M20 4.4V10H14.4M19.7 9A8.3 8.3 0 1 0 19.6 15.5"],
  ["content", ".marketplace-toolbar button[aria-label='管理插件源'] > svg,.settings-nav-item > svg:has(>path[d^='M6.657 18C4.085 18']),.settings-section[data-section='network'] > .flex > svg", "M7.3 19.4C.6 19.4.6 10.6 5.9 9.8A6.3 6.3 0 0 1 18.4 9.1C24.2 11.1 22.1 19.4 17 19.4Z"],
  ["content", ".recommendation-panel[data-card='style'] button[aria-expanded] > svg", "M3 7H7M13 7H21M3 17H11M17 17H21M12.7 7A2.8 2.8 0 1 1 7.1 7 2.8 2.8 0 1 1 12.7 7M16.9 17A2.8 2.8 0 1 1 11.3 17 2.8 2.8 0 1 1 16.9 17"],
  // 播控、歌词底栏和收纳的动作共用轮廓；文字徽标、加载指示以及各处主播放键独立。
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label='上一首'] svg", "M4.2 4.6v14.8M8.25 11.1l9.9-6.25q1.65-1 1.65.95v12.4q0 1.95-1.65.95L8.25 12.9q-1.42-.9 0-1.8Z"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label='下一首'] svg", "M19.8 4.6v14.8M15.75 11.1l-9.9-6.25q-1.65-1-1.65.95v12.4q0 1.95 1.65.95l9.9-6.25q1.42-.9 0-1.8Z"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label^='定时关闭'] svg,.sleep-timer-panel .sleep-timer-moon > svg", "M9.6 3.1a9.15 9.15 0 1 0 11.3 11.3A8.9 8.9 0 0 1 9.6 3.1Z", "M17.6 2.6Q18.2 6 21.6 6.6Q18.2 7.2 17.6 10.6Q17 7.2 13.6 6.6Q17 6 17.6 2.6Z"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip):is([aria-label='倍速播放'],[aria-label='倍速']) svg", "M2.8 13a9.2 9.2 0 1 1 15.45 6.74Q17.89 20 17 20H7q-.89 0-1.25-.26A9.15 9.15 0 0 1 2.8 13ZM6.4 11.6l.85.25M9.9 7.95l.36.8M17.6 11.6l-.85.25", "M10.36 13.46l4.59-5.1q.7-.73.38.23l-1.73 6.2a1.85 1.85 0 1 1-3.24-1.33Z"],
  // 选项和布局编辑器不带当前模式名称。只在图形签名匹配时覆盖，未知图形交还宿主。
  ["player", ":is(.playback-action,.playerbar-use-item)[aria-label$='顺序播放'] svg,:is(.play-mode-option,.playerbar-layout-chip[aria-label='播放模式']) svg:first-child:has(path[d$='M3 3l18 18'])", "M3.2 6h13.6M3.2 12h10.7M3.2 18h16.9M17 14.8l3.2 3.2-3.2 3.2"],
  ["player", ":is(.playback-action,.playerbar-use-item)[aria-label$='列表循环'] svg,:is(.play-mode-option,.playerbar-layout-chip[aria-label='播放模式']) svg:first-child:has(path[d^='M4 12V9a3'][d$='l-3-3l3-3'])", "M3.2 12.5v-1.9Q3.2 6 7.8 6H20l-3.1-3.1M20 6l-3.1 3.1M20.8 11.5v1.9Q20.8 18 16.2 18H4l3.1 3.1M4 18l3.1-3.1"],
  ["player", ":is(.playback-action,.playerbar-use-item)[aria-label$='单曲循环'] svg,:is(.play-mode-option,.playerbar-layout-chip[aria-label='播放模式']) svg:first-child:has(path[d^='M4 12V9a3'][d$='m4-4l1-1v4'])", "M3.2 12.5v-1.9Q3.2 6 7.8 6H20l-3.1-3.1M20 6l-3.1 3.1M20.8 11.5v1.9Q20.8 18 16.2 18H4l3.1 3.1M4 18l3.1-3.1M10.9 10.5l1.7-1.1v5.2"],
  ["player", ":is(.playback-action,.playerbar-use-item)[aria-label$='随机播放'] svg,:is(.play-mode-option,.playerbar-layout-chip[aria-label='播放模式']) svg:first-child:has(path[d^='m18 4l3 3l-3 3'])", "M2.9 6.5h2.45c6.2 0 6.45 11 12.55 11H21m-3.1-3.1 3.1 3.1-3.1 3.1M2.9 17.5h2.45q2.5 0 4.45-2.6m4.4-5.8q1.85-2.6 4.45-2.6H21m-3.1-3.1L21 6.5l-3.1 3.1"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label='AB 循环'] svg", "M3.2 11V9.5q0-4 4-4h13L17.4 2.7m3 10.3v1.5q0 4-4 4h-13l2.8 2.8M6.95 14.5l2.1-5 2.1 5M7.6 13h2.9m3-3.5v5h1.85c2.1 0 2.1-2.5 0-2.5H13.5h1.65c1.95 0 1.95-2.5 0-2.5Z", "", 1.65],
  // VolumeIcon 的 aria-label 恒为「音量」，仅为当前三种原生音量图形重绘，不把静音画成有声。
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label='音量'] svg:has(>path[d^='M15 8a5'][d*='m2.7-11']),.vol-popover .vol-mute-button svg:has(>path[d^='M15 8a5'][d*='m2.7-11'])", "M4 8.5h2.05L10.6 4.7q1.25-1 1.25.75v13.1q0 1.75-1.25.75l-4.55-3.8H4Q2.5 15.5 2.5 14v-4Q2.5 8.5 4 8.5ZM15.65 8.9a5.05 5.05 0 0 1 0 6.2M18.65 5.85a9.25 9.25 0 0 1 0 12.3"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label='音量'] svg:has(>path[d^='M15 8a5'][d*='m-9-1H4']),.vol-popover .vol-mute-button svg:has(>path[d^='M15 8a5'][d*='m-9-1H4'])", "M4 8.5h2.05L10.6 4.7q1.25-1 1.25.75v13.1q0 1.75-1.25.75l-4.55-3.8H4Q2.5 15.5 2.5 14v-4Q2.5 8.5 4 8.5ZM15.65 8.9a5.05 5.05 0 0 1 0 6.2"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label='音量'] svg:has(>path[d^='M6 15H4'][d$='l-4 4']),.vol-popover .vol-mute-button svg:has(>path[d^='M6 15H4'][d$='l-4 4'])", "M4 8.5h2.05L10.6 4.7q1.25-1 1.25.75v13.1q0 1.75-1.25.75l-4.55-3.8H4Q2.5 15.5 2.5 14v-4Q2.5 8.5 4 8.5ZM16 9.6l4.8 4.8m0-4.8L16 14.4"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip):is([aria-label='收藏'],[aria-label='此曲目不支持收藏'],[aria-label='正在读取收藏状态'],[aria-label='正在保存收藏状态']) svg:not(.is-favorite > svg)", HEART],
  ["player", ":is(.playback-action,.playerbar-use-icon,.playerbar-chip-icon).is-favorite > svg", HEART, HEART],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label='添加到'] svg", "M3 5h16M3 11h10M3 17h6m7.8-5v8.4m-4.2-4.2H21"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label='下载'] svg:not(.animate-spin)", "M12 2.8v12.4m-4.8-4.7 4.8 4.8 4.8-4.8M3.25 15v2.2q0 3.1 3.1 3.1h11.3q3.1 0 3.1-3.1V15"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip):is([aria-label='详情及评论'],[aria-label='评论']) svg", "M3.4 20.65l.9-4.94C-.22 9.12 4.77 3.15 12 3.15c5.65 0 9.6 3.64 9.6 8.22 0 5.44-5.78 9.44-12.53 7.95ZM8 9.8h8m-8 3.8h4.5"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label='播放 MV'] svg", "M6 4.85h12q3.5 0 3.5 3.5v7.3q0 3.5-3.5 3.5H6q-3.5 0-3.5-3.5v-7.3q0-3.5 3.5-3.5Z", "M10 9.5q0-1.1.95-.55l4.6 2.5q.94.55 0 1.1l-4.6 2.5q-.95.55-.95-.55Z"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label='分享'] svg", "M4 16.8C4 10.9 7.8 7 14.55 7V3.7q0-1 .82-.25l5.85 5.93q.62.62 0 1.24l-5.85 5.93q-.82.75-.82-.25v-3.5Q7.72 12.8 4 19.4Z"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip):is([aria-label='音质'],[aria-label='当前播放 MV 音频'],[aria-label='当前使用云盘文件']) svg,.playback-action[aria-busy='true'][aria-label^='正在切换至'] > span > svg", "M2.65 10.5v3m4.65-7.8v12.6M12 3v18m4.7-13.9v9.8m4.65-6v2.2", "", 2.05],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip):is([aria-label='音效与均衡器'],[aria-label='音效']) svg", "M5 3.5v6.1m0 5.2v5.7m7-17v10.9m0 5.2v.9m7-17v1.3m0 5.2v10.5M7.5 12.2a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM14.5 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM21.5 7.4a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z", "", 1.8],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label$='桌面歌词'] svg", "M3.2 8.85V6.4Q3.2 5 4.6 5h14.8q1.4 0 1.4 1.4v2.45M12 5v14.4m-3.7 0h7.4"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label$='动态歌词壁纸'] svg", "M6 3.85h12q3.25 0 3.25 3.25v9.8q0 3.25-3.25 3.25H6q-3.25 0-3.25-3.25V7.1Q2.75 3.85 6 3.85ZM3.1 17.65l4.2-4.1q1.4-1.32 2.8 0l2.05 2.05 4.9-5q1.1-1.2 2.25-.05l1.95 2.1", "M10.2 8.9a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0Z"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label$='任务栏歌词'] svg", "M5.9 4.2h12.2q3.2 0 3.2 3.2v9.2q0 3.2-3.2 3.2H5.9q-3.2 0-3.2-3.2V7.4q0-3.2 3.2-3.2ZM3 14.4h18M9.55 17.1h4.9", "", 1.8],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip):is([aria-label='投放'],[aria-label^='正在投放到']) svg", "M3 7.6V7q0-3 3-3h12q3 0 3 3v10q0 3-3 3h-2M3 11a9 9 0 0 1 9 9M3 15.4A4.6 4.6 0 0 1 7.6 20", "M4.6 19.75a1.35 1.35 0 1 1-2.7 0 1.35 1.35 0 0 1 2.7 0Z"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label='播放队列'] svg", "M4 5.3h16m-8 6.7h8M4 18.7h16", "M3.15 9.1q0-.88.85-.45l4.65 2.8q.88.55 0 1.1L4 15.35q-.85.43-.85-.45Z"],
  ["player", ".playback-action[aria-label='更多'] > svg", "M4.6 12h.02M12 12h.02M19.4 12h.02", "", 3.55],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label^='弹幕'] svg,.barrage-panel-title > svg", "M6.4 4H17.6Q21.5 4 21.5 7.9v8.2Q21.5 20 17.6 20H6.4q-3.9 0-3.9-3.9V7.9Q2.5 4 6.4 4ZM6.6 9.25h3.6m3.45 0h3.75M6.6 14.75h.2m3.4 0h7.2"],
  ["player", ":is(.playback-action,.playerbar-use-item,.playerbar-layout-chip)[aria-label='换肤'] svg", "M8.1 3.3a3.95 3.95 0 0 0 7.8 0L21.5 6q1.1.55.55 1.75l-1.6 3.55q-.38.9-1.35.56l-1.15-.38v7.95q0 1.32-1.32 1.32H7.37q-1.32 0-1.32-1.32v-7.95l-1.15.38q-.97.34-1.35-.56l-1.6-3.55Q1.4 6.55 2.5 6Z"],
  ["player", ".playerbar-edit-entry[aria-label='编辑播放栏布局'] > svg", "M7 3.5h10q4 0 4 4v9q0 4-4 4H7q-4 0-4-4v-9q0-4 4-4ZM3 14h18M8.5 14v6m7-6v6"],
  ["player", ".playerbar-edit-entry[aria-label='返回更多功能'] > svg", "M21 12H3m7-7-7 7 7 7"],
  ["player", ".lyric-page-tool-btn[aria-label='选择歌词'] > svg", "M3.5 5.5h.25M3.5 12h.25M3.5 18.5h.25M8.4 5.5H21M8.4 12H21M8.4 18.5h8.8", "", 2.1],
  ["player", ".lyric-page-tool-btn[aria-label^='歌词后退'] > svg", "M3.15 4.45v5.7h5.7M3.4 10a8.85 8.85 0 1 1 2.1 8.05M12 7.45V12l3 2"],
  ["player", ".lyric-page-tool-btn[aria-label^='歌词前进'] > svg", "M20.85 4.45v5.7h-5.7M20.6 10a8.85 8.85 0 1 0-2.1 8.05M12 7.45V12l-3 2"],
  ["player", ".lyric-page-tool-btn[aria-label='重置单曲偏移'] > svg", "M21 4.5v5.6h-5.6M20.75 10A8.95 8.95 0 0 0 4 8M3 19.5v-5.6h5.6M3.25 14A8.95 8.95 0 0 0 20 16"],
  ["player", ".lyric-page-tool-btn[aria-label='复制歌词'] > svg", "M10.7 7.5h7.55q2.8 0 2.8 2.8v8.15q0 2.8-2.8 2.8H10.7q-2.8 0-2.8-2.8V10.3q0-2.8 2.8-2.8ZM3.1 15V5.9q0-3 3-3h9.2"],
  // 2.3.4-beta.5：分类按钮没有 id / aria-label；按原生图形识别，不依赖排列或筛选结果。
  // 右侧分节有 data-section。播放体验与播放页共用三角形，歌词的四个子项由宿主并入歌词设置。
  ["content", ".settings-nav-item > svg:has(>g>path[d^='M21 12c-2.4 4-5.4 6']),.settings-section[data-section='interface'] > .flex > svg", "M2 12Q5.8 5.5 12 5.5T22 12Q18.2 18.5 12 18.5T2 12Z", "M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0"],
  ["content", ".settings-nav-item > svg:has(>g>path[d^='M10.325 4.317c.426']),.settings-section[data-section='window'] > .flex > svg", "M5.9 4.2h12.2q3.1 0 3.1 3.1v9.4q0 3.1-3.1 3.1H5.9q-3.1 0-3.1-3.1V7.3q0-3.1 3.1-3.1ZM3 9.6h18M6.8 7h.1M10.2 7h.1", "", 1.8],
  ["content", ".settings-section[data-section='systemIntegration'] > .flex > svg,.plugin-card-primary-actions .plugin-settings-btn > svg", "M9.5 3.2q2.5-1.5 5 0l4.6 2.7q2 1.2 2 3.6v5q0 2.4-2 3.6l-4.6 2.7q-2.5 1.5-5 0l-4.6-2.7q-2-1.2-2-3.6v-5q0-2.4 2-3.6ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0"],
  ["content", ".settings-nav-item > svg:has(>path[d^='M4 20h3m7 0h7M6.9']),.settings-section[data-section='font'] > .flex > svg", "M2.6 19.2 8.5 4.8Q9 3.5 9.5 4.8l5.9 14.4M5 13.8h8M15.6 10h6M18.6 10v9.2"],
  ["content", ".settings-nav-item > svg:has(>path[d='M7 4v16l13-8z']),.settings-section:is([data-section='playback'],[data-section='pageLyric'],[data-section='startup']) > .flex > svg,.memory-metric-icon > svg:has(>path[d='M7 4v16l13-8z'])", "M6 5.4Q6 3 8.1 4.2l11.2 6.6q2.1 1.2 0 2.4L8.1 19.8Q6 21 6 18.6Z", "", 2.1],
  ["content", ".settings-nav-item > svg:has(>path[d^='M4 10a2 2 0 1 0 4 0']),.settings-section[data-section='spatialAudio'] > .flex > svg", "M3 7.4h3.1m5.8 0H21M3 16.6h9.1m5.8 0H21M12 7.4a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM18 16.6a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"],
  ["content", ".settings-nav-item > svg:has(>g>path[d^='M9 9h6v6H9zm-6 1']),.settings-section[data-section='player'] > .flex > svg", "M7.7 5h8.6Q19 5 19 7.7v8.6q0 2.7-2.7 2.7H7.7Q5 19 5 16.3V7.7Q5 5 7.7 5ZM9 2.5V5m6-2.5V5M9 19v2.5m6-2.5v2.5M2.5 9H5m-2.5 6H5M19 9h2.5M19 15h2.5", "M9 10.4Q9 9 10.4 9h3.2q1.4 0 1.4 1.4v3.2q0 1.4-1.4 1.4h-3.2Q9 15 9 13.6Z", 1.8],
  ["content", ".settings-nav-item > svg:has(>path[d$='M9 8h10m-3 14l5-5m0 4.5V17h-4.5']),.settings-section[data-section='lyric'] > .flex > svg", "M3 5.5h17M3 11.7h8M3 18h5.5M17 17.4V10l4-1.1", "M17.9 17.5a3.3 3.05 0 1 1-6.6 0 3.3 3.05 0 0 1 6.6 0Z", 2],
  ["content", ".settings-nav-item > svg:has(>path[d$='zm4 15h10m-8-4v4m6-4v4']),.settings-section[data-section='desktopLyric'] > .flex > svg", "M5.8 4h12.4q3 0 3 3v7q0 3-3 3H5.8q-3 0-3-3V7q0-3 3-3ZM12 17v3.5m-4.5 0h9M7.3 13h9.4"],
  ["content", ".settings-nav-item > svg:has(>g>path[d^='M11 19H5a2 2 0 0 1-2-2V7']),.settings-section[data-section='miniLyric'] > .flex > svg", "M8.7 18.6H5Q2.6 18.6 2.6 16.2V6.6Q2.6 4.2 5 4.2H18.2Q20.6 4.2 20.6 6.6V8", "M13.4 11H20.1Q22 11 22 12.9V18.2Q22 20.1 20.1 20.1H13.4Q11.5 20.1 11.5 18.2V12.9Q11.5 11 13.4 11Z"],
  ["content", ".settings-nav-item > svg:has(>path[d^='M4 6a2 2 0 0 1 2-2h12'][d$='zm0 9h16']),.settings-section[data-section='taskbarLyric'] > .flex > svg", "M5.9 4.2h12.2q3.2 0 3.2 3.2v9.2q0 3.2-3.2 3.2H5.9q-3.2 0-3.2-3.2V7.4q0-3.2 3.2-3.2ZM3 14.4h18M9.55 17.1h4.9", "", 1.8],
  ["content", ".settings-nav-item > svg:has(>g>path[d^='M15 8h.01M3 6a3 3']),.settings-section[data-section='wallpaper'] > .flex > svg", "M6 3.85h12q3.25 0 3.25 3.25v9.8q0 3.25-3.25 3.25H6q-3.25 0-3.25-3.25V7.1Q2.75 3.85 6 3.85ZM3.1 17.65l4.2-4.1q1.4-1.32 2.8 0l2.05 2.05 4.9-5q1.1-1.2 2.25-.05l1.95 2.1", "M10.2 8.9a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0Z"],
  ["content", ".settings-nav-item > svg:has(>path[d^='M2 8a2 2 0 0 1 2-2h16']),.settings-section[data-section='shortcuts'] > .flex > svg", "M5.4 5.1h13.2q3 0 3 3v7.8q0 3-3 3H5.4q-3 0-3-3V8.1q0-3 3-3ZM6.2 9.7h.1m3.7 0h.1m3.7 0h.1m3.7 0h.1M7.8 14.4h8.4"],
  ["content", ".settings-nav-item > svg:has(>g>path[d^='M9 14a3 3 0 1 0 6 0'][d$='m3-7v.01']),.settings-section[data-section='audioDevice'] > .flex > svg", "M8.3 2.9h7.4q3 0 3 3v12.2q0 3-3 3H8.3q-3 0-3-3V5.9q0-3 3-3ZM15.25 14.1a3.25 3.25 0 1 1-6.5 0 3.25 3.25 0 0 1 6.5 0ZM11.3 6.9h1.4"],
  ["content", ".settings-nav-item > svg:has(>g>path[d^='M3 19h.01M7 19a4 4']),.settings-section[data-section='cast'] > .flex > svg", "M3 7.6V7q0-3 3-3h12q3 0 3 3v10q0 3-3 3h-2M3 11a9 9 0 0 1 9 9M3 15.4A4.6 4.6 0 0 1 7.6 20", "M4.6 19.75a1.35 1.35 0 1 1-2.7 0 1.35 1.35 0 0 1 2.7 0Z"],
  ["content", ".settings-nav-item > svg:has(>path[d^='M9 3h6m-5 6h4m-4-6']),.settings-section[data-section='experimental'] > .flex > svg", "M8.1 3h7.8M9.4 3v6.1l-5 8.1q-2.1 3.6 2.2 3.6h10.8q4.3 0 2.2-3.6l-5-8.1V3M7.1 13.1q2.3-1 4.9.1t4.9.1"],
  ["content", ".settings-nav-item > svg:has(>path[d^='M12 3a12 12 0 0 0 8.5 3']),.settings-section[data-section='data'] > .flex > svg", "M12 2.8q3.8 2.5 8 3.1c0 7.6-2 12.4-8 15.4-6-3-8-7.8-8-15.4q4.2-.6 8-3.1ZM8.8 11.8l2.3 2.3 4.4-4.6"],
  ["content", ".settings-nav-item > svg:has(>g>path[d='M11 12h1v4h1']),.settings-section[data-section='about'] > .flex > svg,.action-icon[aria-label='查看无效歌曲过滤说明'] > svg", "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM11 11.6h1v5.1m-1.2 0h2.4", "M13.3 7.7a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 0 1 2.6 0Z"],
  // 常用弹窗和歌曲操作；加载指示、主播控按钮和没有语义标记的第三方菜单留给宿主。
  ["content", ".echo-select-arrow > svg,.task-panel-dialog .task-details > summary > svg", "M5.5 9 12 15.5 18.5 9", "", 2.3],
  ["content", ".settings-section[data-section='about'] button[aria-label='查看源码'] > svg,.import-playlist-dialog :is(.dialog-title,.import-mode-card) svg:has(>path[d^='M12 6H6a2 2 0 0 0-2 2'])", "M11 4.8H6q-2.7 0-2.7 2.7v10.4q0 2.7 2.7 2.7h10.4q2.7 0 2.7-2.7V13M14.6 3.4h6v6M20.4 3.6 10.1 13.9"],
  ["content", ".import-playlist-dialog .import-mode-card > svg:has(>path[d^='M19 10H5m0-4h14']),.import-playlist-dialog .import-dropzone > svg,.sliver-collapsed-actions button[aria-label='添加到'] > svg", "M3 5h16M3 11h10M3 17h6m7.8-5v8.4m-4.2-4.2H21"],
  ["content", ":is(.cloud-upload-dialog,.cloud-upload-background-confirm-dialog) .dialog-title svg", "M6.5 18.4a4.35 4.35 0 0 1-.8-8.6A6.5 6.5 0 0 1 18.6 9a4.8 4.8 0 0 1-.9 9.4M12 21V11m-3.4 3.4L12 11l3.4 3.4"],
  ["content", ".add-to-name > svg.add-to-queue-icon,.classification-footer button[aria-pressed='false'] > svg", "M4 5.3h16m-8 6.7h8M4 18.7h16", "M3.15 9.1q0-.88.85-.45l4.65 2.8q.88.55 0 1.1L4 15.35q-.85.43-.85-.45Z"],
  ["content", ".song-cover-play:not(.is-playing,.is-loading) > svg,.row-play-btn[aria-label='播放'] > svg,.song-list-row-inner > div > .relative > svg.absolute.cursor-pointer,.song-list-row.is-active .song-list-row-inner > div > .relative > .cursor-pointer > svg:has(>path[d^='M5 5v14a2 2 0 0 0 2.75'])", "", "M5.2 5.5Q5.2 2 8.3 3.7l11.6 6.6q3 1.7 0 3.4L8.3 20.3q-3.1 1.7-3.1-1.8Z"],
  ["content", ".song-cover-play.is-playing:not(.is-loading) > svg,.row-play-btn[aria-label='暂停'] > svg,.song-list-row.is-active .song-list-row-inner > div > .relative > .cursor-pointer > svg:has(>g>rect[x='4'][width='6'][height='16'])", "", "M5 5.5Q5 4 6.5 4H9q1.5 0 1.5 1.5v13Q10.5 20 9 20H6.5Q5 20 5 18.5ZM13.5 5.5Q13.5 4 15 4h2.5Q19 4 19 5.5v13q0 1.5-1.5 1.5H15q-1.5 0-1.5-1.5Z"],
  ["content", ".action-row-wrap .icon-wrap > svg:has(>g>path[d^='M10.585 10.587']),.sliver-collapsed-actions button:is([aria-label='屏蔽歌手'],[aria-label='取消屏蔽']) > svg", "M3 3l18 18M9.8 5.8Q17 4 22 12q-.9 1.9-2.6 3.3M5.2 7.8A14 14 0 0 0 2 12q5.4 9 14.6 5.6M9 10q-1.6 5.5 4.5 4.6"],
  ["content", ":is(.action-row-wrap .icon-wrap,.memory-metric-icon) > svg:has(>g>path[d='M12 7v5l3 3'])", "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 6.9v5.4l3.65 2.2"],
  ["content", ".memory-metric-icon > svg:has(>g>path[d^='M4 15v-3a8 8 0 0 1'])", "M3.3 14.8v-3a8.7 8.7 0 0 1 17.4 0v3M3.3 14.5q0-2.1 2.1-2.1h1.1q1.7 0 1.7 1.7v5q0 1.7-1.7 1.7H5.4q-2.1 0-2.1-2.1ZM20.7 14.5q0-2.1-2.1-2.1h-1.1q-1.7 0-1.7 1.7v5q0 1.7 1.7 1.7h1.1q2.1 0 2.1-2.1Z"],
  ["content", ".comment-like > svg", "M7 10v9M3 10h4c2.8-1.9 4-4 4.5-7.3 3.3 0 4.3 1.8 3.2 6.3h4.2q2.65 0 2.1 2.9l-1.3 6.3q-.5 2.3-3 2.3H10L7 19H3Z"],
  ["content", ".comment-reply > svg:has(>path[d='m6 15l6-6l6 6'])", "M5.5 15 12 8.5 18.5 15", "", 2.3],
];

// 随背景组件挂载一份静态样式。CSS 负责状态切换，不观察列表、不替换 Vue 的节点。
function buildIconCss() {
  const root = "html.ql-theme-active[data-ql-icons='colorful']";
  const image = (body) => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${body}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}") center/contain no-repeat`;
  };
  const path = (line, fill, width) =>
    (line ? `<path d="${line}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>` : '') +
    (fill ? `<path d="${fill}" fill="currentColor" fill-rule="evenodd"/>` : '');
  const rules = [];
  const add = (area, selector, paint) => {
    rules.push(`${root}[data-ql-icon-${area}='on'] svg:is(${selector}):not(.animate-spin,.is-loading,.is-loading > svg,[aria-busy='true'] > svg) {${paint} & > * {display:none!important}}`);
  };
  for (const [area, selector, line, fill, width = 1.9] of TOOL_SIGNS) {
    add(area, selector, `background:currentColor!important;mask:${image(path(line, fill, width))}!important;`);
  }
  for (const [key, [ink, line, fill, width = 1.9]] of Object.entries(CARD_SIGNS)) {
    const row = `.dialog-content [data-ql-card-key='${key}']`;
    rules.push(`${root}[data-ql-icon-content='on'] :is(.recommendation-panel[data-card='${key}'], ${row}) {` +
      `--ql-card-heading-icon:var(--ql-${ink});--ql-card-mark:'';--ql-card-icon:${image(path(line, fill, width))};}`);
    add('content', `${row} > svg`, 'background:currentColor!important;mask:var(--ql-card-icon)!important;');
  }
  const shortcuts = new Set(Object.values(SHORTCUT_ICON_KEY_BY_LABEL));
  const library = new Set(Object.values(SIDEBAR_ICON_KEY_BY_LABEL));
  for (const [key, [day, night, line, spot, solid]] of Object.entries(NAV_SIGNS)) {
    const sign = (active) => image(
      `<style>svg{color:${active ? '#141a24' : '#383e48'};--dot:#${day}}@media(prefers-color-scheme:dark){svg{color:${active ? '#f1f5fa' : '#cbd1da'};--dot:#${night}}}</style>` +
      path(line, active && solid, active ? 2.35 : 1.9) + `<path d="${spot}" fill="var(--dot)" fill-rule="evenodd"/>`,
    );
    const normal = sign(false);
    const selected = sign(true);
    const paint = `color-scheme:var(--ql-icon-scheme);background:${normal}!important;`;
    if (['free-listen', 'listen-together', 'discover-flow'].includes(key)) {
      const action = `[data-titlebar-key='[null,"${key}"]']`;
      add('titlebar', `${action}.titlebar-action > svg, ${action}.titlebar-more-row .titlebar-drag-handle > svg`, paint);
    }
    if (shortcuts.has(key)) {
      const card = `.shortcut-card[data-shortcut-key='${key}']`;
      const picker = `.shortcut-candidates button[data-ql-shortcut-key='${key}']`;
      add('shortcuts', `${card} > .shortcut-activate > svg.shortcut-icon, ${picker} > svg:first-child`, paint);
      add('shortcuts', `${card}.is-active > .shortcut-activate > svg.shortcut-icon, ${picker}[aria-pressed='true'] > svg:first-child`,
        `background:${selected}!important;`);
    }
    const alias = { favorites: 'favorite', 'personal-fm': 'radio' }[key] || key;
    if (library.has(alias)) {
      const row = `:is(.sidebar-nav-item,.sidebar-rail-item)[data-ql-semantic='${alias}']`;
      add('sidebar', `${row} > svg:first-child, .sidebar-layout-item-row[data-sidebar-item-key='${key}'] .sidebar-layout-item-handle > svg:first-child`, paint);
      add('sidebar', `${row}:is(.is-active,[aria-current='page']) > svg:first-child`, `background:${selected}!important;`);
    }
  }
  return `@media (forced-colors:none){${rules.join('\n')}}`;
}

const ICON_CSS = buildIconCss();

const UPDATE_NOTES = {
  '3.0.1': {
    title: '晴岚 · 3.0.1',
    summary: '三款主题切换深浅色时，文字、背景和阴影现在同步换色。',
    repo: PLUGIN_REPO_URL,
    items: [
      '「留白」的页面标题和分区标题更容易区分，主播放键也跟随主题色。',
      '首页和推荐歌单滑到底时，最后一张卡片不再紧贴播放栏。',
      '修正「我最喜爱」页签在悬停和选中时的下划线偏移。',
    ],
    tide: {
      title: '潮汐 · 沉浸播放',
      summary: '让歌词页里的星河随音乐起伏。也可以换成粒子专辑、纯黑等，共有 5 种场景可选。',
      availability: '如果在「在线插件」里搜不到，可能还在等待官方审核。',
      repo: 'https://github.com/zhonglixun/echomusic-tide-player',
    },
  },
  '3.0.0': {
    title: '晴岚 · 3.0.0',
    feature: 'paper',
    summary: '如果你喜欢更简洁的听歌界面，推荐试试「留白」。',
    repo: PLUGIN_REPO_URL,
    items: [
      '浅色如纸，深色如墨。侧栏、卡片和播放栏都做了全新设计。',
      '留白提供 14 种预设色，也支持自定义主题色。',
      '薄荷和晴空依然保留。只有你主动选择，才会切换主题。',
      '三款主题换上同一套墨线图标，常用功能用少量色彩区分。',
      '在「个性主题」和插件「设置」里都能换色。点「自选色」可使用取色器或输入 HEX 色值。',
    ],
  },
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
    background: rgba(10, 19, 34, .36);
  }
  .qle-update-dialog {
    --qle-link: #365fc1;
    --qle-caption: #596577;
    --qle-line: #15274419;
    --qle-on-link: #fff;
    position: relative;
    width: min(496px, calc(100vw - 32px));
    max-height: calc(100dvh - 32px);
    overflow: auto;
    overscroll-behavior: contain;
    box-sizing: border-box;
    padding: 20px clamp(16px, 4vw, 26px);
    border: 1px solid var(--qle-line);
    border-radius: 22px;
    background: #fff;
    color: #161f2d;
    box-shadow: 0 4px 12px #0c18200d, 0 24px 64px #0a172331;
    font-family: inherit;
    text-align: left;
    overflow-wrap: anywhere;
  }
  html.dark .qle-update-dialog {
    background: #192330;
    color: #f4f7fb;
    --qle-caption: #b1bed0;
    --qle-link: #a3c3ff;
    --qle-line: #e1edff26;
    --qle-on-link: #10203c;
  }
  html[data-ql-shadow="off"] .qle-update-dialog { box-shadow: none; }
  .qle-update-dialog :is(summary, a, button):focus-visible {
    outline: 2px solid var(--qle-link) !important;
    outline-offset: 2px !important;
  }
  .qle-update-header {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 26px;
    padding-right: 30px;
    color: var(--qle-caption);
    font-size: 13px;
    font-weight: 600;
  }
  .qle-update-title {
    margin: 17px 0 0;
    font-size: 26px;
    font-weight: 700;
    line-height: 1.25;
  }
  .qle-update-summary {
    margin: 5px 0 17px;
    color: var(--qle-caption);
    font-size: 14px;
    line-height: 1.65;
  }
  .qle-update-preview {
    display: block;
    width: 100%;
    height: auto;
    margin-bottom: 17px;
    border-radius: 14px;
  }
  .qle-update-list {
    display: grid;
    gap: 7px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .qle-update-item {
    position: relative;
    padding-left: 14px;
    font-size: 13px;
    line-height: 1.6;
  }
  .qle-update-item::before {
    position: absolute;
    top: .62em;
    left: 0;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--qle-link);
    content: '';
  }
  .qle-update-more { margin-top: 8px; color: var(--qle-link); font-size: 13px; }
  .qle-update-more summary { cursor: pointer; width: fit-content; padding: 5px 0; font-weight: 600; }
  .qle-update-more[open] .qle-update-list { margin-top: 6px; color: var(--qle-caption); }
  .qle-update-tide {
    display: grid;
    grid-template-columns: 40px minmax(0, 1fr);
    gap: 12px;
    margin-top: 18px;
    padding: 14px;
    border-radius: 14px;
    background: color-mix(in srgb, var(--qle-link) 7%, transparent);
    font-size: 13px;
    line-height: 1.55;
  }
  .qle-update-tide h3 {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 2px 10px;
    margin: 0;
    font-size: 15px;
    font-weight: 650;
  }
  .qle-update-tide small { color: var(--qle-caption); font-size: 12px; font-weight: 400; }
  .qle-update-tide p { margin: 4px 0; color: var(--qle-caption); }
  .qle-update-tide-link {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: var(--qle-link);
    font-weight: 600;
    text-decoration: none;
  }
  .qle-update-tide-link:hover { text-decoration: underline; text-underline-offset: 3px; }
  .qle-update-footer {
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid var(--qle-line);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
  }
  .qle-update-actions { display: flex; flex-wrap: wrap; margin-left: auto; gap: 8px; }
  .qle-update-repo {
    display: inline-flex;
    gap: 5px;
    align-items: center;
    padding: 6px 0;
    color: var(--qle-caption);
    text-decoration: none;
    font-size: 12px;
  }
  .qle-update-repo:hover { color: var(--qle-link); }
  .qle-update-actions button {
    min-height: 36px;
    padding: 7px 16px;
    border: 1px solid var(--qle-line);
    border-radius: 10px;
    background: transparent;
    color: inherit;
    cursor: pointer;
    font: inherit;
    font-size: 13px;
    font-weight: 600;
  }
  .qle-update-actions :is(.qle-update-explore, .qle-update-confirm:only-child) {
    background: var(--qle-link);
    color: var(--qle-on-link);
    border-color: transparent;
  }
  .qle-update-close {
    position: absolute;
    top: 17px;
    right: 17px;
    display: grid;
    width: 32px;
    height: 32px;
    place-items: center;
    border: 0;
    border-radius: 8px;
    color: var(--qle-caption);
    background: transparent;
    cursor: pointer;
    font: inherit;
    font-size: 21px;
  }
  .qle-update-dialog button:hover { box-shadow: inset 0 0 0 40px var(--qle-line); }
  .qle-update-dialog button:active { box-shadow: inset 0 0 0 40px #09183230; }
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

// 留白的快捷栏与完整色板共用原色、深色显示色。
const QUICK_COLORS = [
  ['天蓝', '#008df6', '#77c1ff'],
  ['风铃蓝', '#6292ff', '#a3c3ff'],
  ['鸢尾', '#8054dd', '#bca0ff'],
  ['玫瑰', '#df417e', '#ff90ba'],
  ['柿橙', '#e66824', '#ffa971'],
  ['新叶绿', '#2fbe6f', '#8be9ae'],
];
const PAPER_COLORS = [
  ...QUICK_COLORS,
  ['石墨', '#536378', '#b3c2d6'],
  ['靛蓝', '#4765eb', '#91a6ff'],
  ['紫藤', '#b04abb', '#dd9bea'],
  ['珊瑚', '#e84d4b', '#ff9188'],
  ['琥珀', '#df970d', '#ffcb60'],
  ['青柠', '#70a233', '#acd973'],
  ['碧绿', '#15ad89', '#5ce1bc'],
  ['湖青', '#0396ab', '#60d1de'],
];
const PAPER_DEFAULTS = { ...DEFAULT_SETTINGS, paperAccent: PAPER_COLORS[0][1] };
const validAccent = (color) => typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color);
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function luminance(channels) {
  const [r, g, b] = channels.map((n) => n <= 10 ? n / 3294.6 : ((n / 255 + .055) / 1.055) ** 2.4);
  return .2126 * r + .7152 * g + .0722 * b;
}

// 只校正显示色，不改用户输入的色值。文字比进度条和图形需要更高的对比度。
function readableAccent(hex, dark, text = false) {
  const source = rgb(hex);
  const base = luminance(rgb(dark ? '#293746' : text ? '#e9eef6' : '#f0f3f8')) + .05;
  for (let step = 0; step <= 32; step++) {
    const color = source.map((n) => Math.round(n + ((dark ? 255 : 0) - n) * step / 32));
    const light = luminance(color) + .05;
    if ((dark ? light / base : base / light) >= (text ? 4.5 : 3)) {
      return '#' + color.map((n) => n.toString(16).padStart(2, '0')).join('');
    }
  }
  return dark ? '#ffffff' : '#000000';
}

function paperAccent(color, dark) {
  const seed = validAccent(color) ? color.toLowerCase() : PAPER_DEFAULTS.paperAccent;
  const choice = PAPER_COLORS.find(([, hex]) => hex === seed);
  return dark && choice ? choice[2] : readableAccent(seed, dark);
}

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
  {
    id: 'qinglan-paper',
    title: '晴岚 · 留白',
    tint: 'paper',
    description: '中性底色与墨线图标，选中后可直接自选主题色。',
    accent: PAPER_DEFAULTS.paperAccent,
    darkAccent: PAPER_COLORS[0][2],
    shell: '#f0f3f8',
    sidebar: '#f0f3f8',
    main: '#edf1f7',
    gradient: 'linear-gradient(164deg, #f0f3f8, #e9eef6)',
    darkShell: '#101720',
    darkSidebar: '#101720',
    darkMain: '#121e28',
    darkCard: '#1d2835',
    darkElevated: '#24313f',
    darkPlayer: '#212e3b',
    darkText: '#f4f7fb',
    darkSecondary: '#a5b0c1',
    darkBorder: '#34404e',
    darkFloatingBackground: '#1d2835',
    darkFloatingCard: '#25313f',
    darkFloatingText: '#f4f7fb',
    darkFloatingSecondary: '#b2bdcc',
    darkFloatingBorder: '#394656',
    darkGradient: 'linear-gradient(164deg, #101720, #121e28)',
  },
];

function buildTheme(preset) {
  const paper = preset.tint === 'paper';
  return {
    id: preset.id,
    title: preset.title,
    description: preset.description,
    type: 'default',
    defaultMode: 'light',
    ...(paper && {
      resolve: ({ isDark, settings }) => ({ accent: paperAccent(settings.paperAccent, isDark) }),
    }),
    variants: {
      light: {
        accent: preset.accent,
        tokens: {
          shell: preset.shell,
          sidebar: preset.sidebar,
          main: preset.main,
          card: '#ffffff',
          elevated: '#ffffff',
          player: paper ? '#f8fafd' : '#f5fbfb',
          text: paper ? '#10141e' : '#16363d',
          secondary: paper ? '#626977' : '#5b777d',
          border: paper ? '#dce2eb' : '#d5e9ea',
        },
        floating: {
          background: paper ? '#fafbfe' : '#fbfefe',
          card: paper ? '#eef2f8' : '#f1fbfa',
          text: paper ? '#10141e' : '#16363d',
          secondary: paper ? '#626977' : '#5b777d',
          border: paper ? '#dce2eb' : '#d5e9ea',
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

function normalizeSettings(value, preset) {
  const input = value && typeof value === 'object' ? value : {};
  const glow = Number(input.glow);
  return {
    ...(preset.tint === 'paper' && {
      paperAccent: validAccent(input.paperAccent) ? input.paperAccent.toLowerCase() : PAPER_DEFAULTS.paperAccent,
    }),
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

function paperSwatches(ctx, colors, color, choose) {
  const dark = ctx.stores?.theme?.isDark;
  return colors.map(([name, hex, night]) => ctx.vue.h('button', {
    key: hex, type: 'button', title: name,
    'aria-label': '主题色 · ' + name, 'aria-pressed': String(color === hex),
    style: { '--swatch': dark ? night : hex },
    onClick: () => choose(hex),
  }));
}

function paperColorControl(ctx, patch, id = 'ql-palette', draft = ctx.vue.ref(null)) {
  const { h } = ctx.vue;
  const draftHex = () => '#' + draft.value.trim().replace(/^#/, '');
  const choose = (hex) => {
    if (!validAccent(hex)) return;
    draft.value = null;
    patch({ paperAccent: hex.toLowerCase() });
  };
  const commit = () => {
    if (draft.value !== null) choose(draftHex());
  };
  return (color) => {
    const source = ctx.stores?.theme?.accentMode;
    const selected = PAPER_COLORS.find(([, hex]) => hex === color);
    const invalid = draft.value !== null && !validAccent(draftHex());
    return h('section', { class: 'ql-palette', 'aria-label': '留白主题色' }, [
      h('div', { class: 'ql-palette-header' }, [
        h('h3', '主题色'),
        h('span', { role: 'status' }, selected?.[0] || '自定义'),
        h('button', {
          type: 'button', disabled: color === PAPER_DEFAULTS.paperAccent && draft.value === null,
          onClick: () => choose(PAPER_DEFAULTS.paperAccent),
        }, '恢复默认'),
      ]),
      h('div', { class: 'ql-palette-grid' }, paperSwatches(ctx, PAPER_COLORS, color, choose)),
      h('div', { class: 'ql-palette-custom' }, [
        h('label', [
          h('input', {
            type: 'color', value: color, 'aria-label': '自定义留白主题色',
            onChange: (event) => choose(event.target.value),
          }),
          '自定义',
        ]),
        h('input', {
          type: 'text', value: draft.value ?? color.toUpperCase(),
          'aria-label': '主题色 HEX', 'aria-invalid': String(invalid), 'aria-describedby': id + '-hint',
          spellcheck: false, autocomplete: 'off', placeholder: '#RRGGBB',
          onInput: (event) => { draft.value = event.target.value; },
          onBlur: commit,
          onKeydown: (event) => {
            if (event.isComposing) return;
            if (event.key === 'Enter') {
              event.preventDefault();
              commit();
            } else if (event.key === 'Escape' && draft.value !== null) {
              event.stopPropagation();
              draft.value = null;
            }
          },
        }),
      ]),
      h('small', { id: id + '-hint', role: 'status' }, invalid
        ? '请输入六位十六进制色值，例如 #008DF6。'
        : source && source !== 'theme'
          ? '当前使用' + (source === 'cover' ? '歌曲封面取色' : '全局自选颜色') + '。将上方「强调色」切到「跟随主题」即可显示留白配色。'
          : '仅应用于留白，深浅模式会自动调整明度。'),
    ]);
  };
}

function createSettingsComponent(ctx, preset) {
  const { defineComponent, h, ref, nextTick, onMounted } = ctx.vue;
  const regions = [
    ['iconSidebar', '音乐菜单与歌单', '含折叠窄轨、菜单布局和歌单工具'],
    ['iconShortcuts', '常用功能', '含「添加快捷入口」面板中的功能图标'],
    ['iconTitlebar', '顶部工具', '含「更多应用」和固定到顶栏的入口'],
    ['iconPlayer', '播放栏操作', '含歌词页、更多功能和播放栏布局编辑'],
    ['iconContent', '内容区', '含推荐、歌曲操作、设置和常用弹窗'],
  ];

  return defineComponent({
    name: 'QinglanThemeSettings',
    setup() {
      const rootRef = ref(null);
      const theme = ctx.theme.useTheme();
      const current = () => normalizeSettings(theme.settings.value, preset);
      const patch = (value) => theme.updateSettings({ ...current(), ...value });
      const palette = preset.tint === 'paper' && paperColorControl(ctx, patch);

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
          ...(palette ? [palette(settings.paperAccent)] : []),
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
            switchRow(settings, 'colorfulIcons', '多彩图标点缀', '使用墨线与点彩重绘图标。关闭后保留收藏和星标状态色。'),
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

// 先读完再统一结束；逐项交替读 playState 和写 finish() 会反复触发样式重算。
function finishModeColors() {
  const colors = document.getAnimations().filter((motion) =>
    /(?:^|-)(?:color|shadow|fill|stroke|filter)$/.test(motion.transitionProperty) &&
    motion.playState === 'running' && motion.playbackRate !== 0
  );
  for (const motion of colors) motion.finish();
}

function createBackdrop(ctx, preset) {
  const { defineComponent, h, watch, onMounted, onBeforeUnmount } = ctx.vue;
  const paper = preset.tint === 'paper';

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

      const markSidebarIcons = () => {
        const sidebar = document.getElementById('main-sidebar');
        if (!sidebar) return;
        sidebar.querySelectorAll('.sidebar-nav-item, .sidebar-rail-item').forEach((item) => {
          const label = item.classList.contains('sidebar-nav-item')
            ? item.querySelector('.sidebar-item-label')?.textContent?.trim()
            : item.getAttribute('aria-label')?.trim() || item.getAttribute('title')?.trim();
          setData(item, 'qlSemantic', SIDEBAR_ICON_KEY_BY_LABEL[label]);
        });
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
        const targets = '.sidebar-nav-item, .sidebar-rail-item';
        semanticObserver = new MutationObserver((records) => {
          for (const { target, addedNodes } of records) {
            const el = target.nodeType === Node.TEXT_NODE ? target.parentElement : target;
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
          attributeFilter: ['aria-label', 'title'],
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
        const settings = normalizeSettings(theme.settings.value, preset);
        const isDark = Boolean(theme.isDark?.value);
        // 自选颜色和封面取色是宿主的全局偏好，不替用户改写。
        const source = paper && ctx.stores?.theme?.accentMode;
        const accent = paper && (!source || source === 'theme' || !validAccent(theme.accentColor?.value))
          ? paperAccent(settings.paperAccent, isDark)
          : String(theme.accentColor?.value || preset.accent);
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
        if (paper) {
          setRootStyle('--ql-accent-strong', readableAccent(accent, isDark, true));
          setRootStyle('--ql-on-accent', luminance(rgb(accent)) > .179 ? '#000000' : '#ffffff');
          // 老主题的辅助色会内联在根节点。切换时交还给留白自己的样式表。
          for (const n of [2, 3, 4]) root.style.removeProperty('--ql-accent-' + n);
        } else {
          root.style.removeProperty('--ql-on-accent');
          setRootStyle('--ql-accent-strong', isDark ? accent : preset.accentStrong);
          setRootStyle('--ql-accent-2', isDark ? preset.darkAccent2 : preset.accent2);
          setRootStyle('--ql-accent-3', isDark ? preset.darkAccent3 : preset.accent3);
          setRootStyle('--ql-accent-4', isDark ? preset.darkAccent4 : preset.accent4);
        }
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
          '--ql-on-accent',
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
      watch(() => theme.isDark?.value, finishModeColors, { flush: 'post' });
      watch(
        () =>
          JSON.stringify({
            settings: theme.settings.value,
            accent: theme.accentColor?.value,
            source: paper ? ctx.stores?.theme?.accentMode : undefined,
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
            h('style', null, ICON_CSS),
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

// 插件入口从 Blob 加载，预览随弹窗生成，不依赖相对路径或网络。
function paperPreview() {
  const player = (dark) => `
    <g transform="translate(${dark ? 234 : 18} 23)">
      <rect y="2" width="188" height="80" rx="16" fill="#102039" opacity=".05"/>
      <rect width="188" height="80" rx="16" fill="${dark ? '#212e3b' : '#fff'}"/>
      <g transform="translate(12 12)" clip-path="url(#cover)">
        <rect width="56" height="56" fill="url(#${dark ? 'night' : 'dawn'})"/>
        <circle cx="36" cy="18" r="7" fill="#fff7df"/>
        ${dark ? '<circle cx="39" cy="15" r="6" fill="#305490"/>' : ''}
        <path d="M0 32 14 21 34 37 48 27 56 30V56H0Z" fill="${dark ? '#5577b0' : '#84c7c3'}"/>
        <path d="M0 46Q16 33 25 34T56 23V56H0Z" fill="${dark ? '#234370' : '#379c9f'}"/>
        <path d="M0 32Q14 32 34 44T56 43V56H0Z" fill="${dark ? '#122543' : '#216377'}"/>
      </g>
      <g fill="${dark ? '#f4f7fb' : '#141f2c'}" font-family="Microsoft YaHei, sans-serif">
        <text x="80" y="28" font-size="13" font-weight="700">${dark ? '月照松林' : '山间来信'}</text>
        <text x="80" y="45" font-size="10" opacity=".72">晴岚 · 留白</text>
        <path fill="${dark ? '#8be9ae' : '#5076db'}" d="M160 23q0-2.5 2-1l10 6q2 1.3 0 2.6l-10 6q-2 1.5-2-1Z"/>
        <rect x="80" y="58" width="94" height="3" rx="1.5" opacity=".12"/>
        <rect x="80" y="58" width="${dark ? 59 : 34}" height="3" rx="1.5" fill="${dark ? '#8be9ae' : '#5076db'}"/>
      </g>
    </g>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 126" preserveAspectRatio="none">
    <defs>
      <clipPath id="cover"><rect width="56" height="56" rx="9"/></clipPath>
      <linearGradient id="dawn" x2="0" y2="1"><stop stop-color="#92cbff"/><stop offset=".56" stop-color="#ffe5c5"/></linearGradient>
      <linearGradient id="night" x2="0" y2="1"><stop stop-color="#10224d"/><stop offset=".35" stop-color="#305490"/><stop offset="1" stop-color="#c9eaff"/></linearGradient>
    </defs>
    <path fill="#ebf0f8" d="M0 0H440V126H0Z"/>
    <path fill="#111b27" d="M226 0H440V126H214Z"/>
    ${player(false)}${player(true)}
  </svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

// 内嵌潮汐的小尺寸标识，打开更新说明时不加载远程资源。
function tideBadge() {
  return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
    <defs>
      <linearGradient id="sky" x1=".22" x2=".7" y2="1"><stop stop-color="#152940"/><stop offset="1" stop-color="#0e1029"/></linearGradient>
      <linearGradient id="swell" x2=".55" y2="1"><stop stop-color="#b0fffa"/><stop offset="1" stop-color="#168cda"/></linearGradient>
      <linearGradient id="water" x2=".63" y2="1"><stop stop-color="#90e7ff"/><stop offset="1" stop-color="#5e51ed"/></linearGradient>
      <radialGradient id="halo"><stop stop-color="#ffcd94" stop-opacity=".57"/><stop offset="1" stop-color="#ff95a1" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="128" height="128" rx="31" fill="url(#sky)"/>
    <circle cx="88" cy="43" r="34" fill="url(#halo)"/>
    <circle cx="88" cy="43" r="11.5" fill="#ffe9ca"/>
    <path fill="url(#swell)" d="M15 62C32 65 37 47 55 47C64 47 71 51 76 57.5Q77.4 59.6 75 58.7C61.5 53.9 54 60 55.7 68Q56.2 69.7 54.4 70.4C38 76.1 23 75.6 13.7 64Q12 61.5 15 62Z"/>
    <path fill="url(#water)" d="M20 76C56 90 81 47 113 64Q115.5 65.4 112.6 65.7C89 68 83 93 56 93C39.5 93 26 86 18.7 77.7Q16.4 74.6 20 76Z"/>
  </svg>`);
}

function createUpdateNotice(ctx, note, explorePaper) {
  const { defineComponent, h, onBeforeUnmount, onMounted, ref } = ctx.vue;
  const theme = ctx.stores?.theme;
  const preview = note.feature === 'paper' && paperPreview();
  const usingPaper = () => theme?.desiredThemeKey === PAPER_KEY || theme?.effectiveThemeKey === PAPER_KEY;
  const canExplore = () => preview && !usingPaper() && !theme?.preview &&
    (typeof ctx.theme.openThemes === 'function' || typeof ctx.router.push === 'function');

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
        const alreadyUsingPaper = preview && usingPaper();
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
            'aria-labelledby': 'qle-update-version qle-update-title',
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
                ? h('img', { src: ctx.descriptor.iconUrl, alt: '', width: 24, height: 24 })
                : null,
              h('span', { id: 'qle-update-version' }, note.title),
            ]),
            h('h2', { id: 'qle-update-title', class: 'qle-update-title' },
              preview ? (alreadyUsingPaper ? '给留白换一种颜色' : '新增第三款主题「留白」') : '更新说明'),
            h('p', { id: 'qle-update-summary', class: 'qle-update-summary' },
              alreadyUsingPaper ? '你正在使用留白，可以在「个性主题」里换成风铃蓝或新叶绿。' : note.summary),
            preview ? h('img', {
              class: 'qle-update-preview', src: preview, alt: '留白的浅色与深色配色示意',
              width: 440, height: 126,
            }) : null,
            list(note.items.slice(0, 3)),
            note.items.length > 3 ? h('details', { class: 'qle-update-more' }, [
              h('summary', '其他改进（' + (note.items.length - 3) + '）'),
              list(note.items.slice(3)),
            ]) : null,
            note.tide ? h('aside', { class: 'qle-update-tide' }, [
              h('img', { src: tideBadge(), alt: '', width: 40, height: 40 }),
              h('div', [
                h('h3', [note.tide.title, h('small', '同作者的独立插件')]),
                h('p', note.tide.summary),
                h('p', note.tide.availability),
                externalLink(h, '查看预览与手动安装说明', note.tide.repo, 'qle-update-tide-link'),
              ]),
            ]) : null,
            h('footer', { class: 'qle-update-footer' }, [
              externalLink(h, '仓库与反馈', note.repo, 'qle-update-repo'),
              h('div', { class: 'qle-update-actions' }, [
                h('button', {
                  type: 'button', class: 'qle-update-confirm', onClick: close,
                }, '知道了'),
                canExplore() ? h('button', {
                  type: 'button', class: 'qle-update-explore',
                  title: '打开「个性主题」，不会自动切换',
                  onClick() {
                    if (!open.value || !canExplore()) return;
                    close();
                    explorePaper();
                  },
                }, '去看看留白') : null,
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
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(5px, 1vw, 10px);
  }

  .ql-first .ql-pick {
    isolation: isolate;
    position: relative;
    min-height: 73px;
    overflow: hidden;
    border-radius: 12px;
    display: flex;
    align-items: flex-start;
    padding: 11px 9px;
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

  .ql-first .ql-pick-paper {
    --pale: #fcfdff;
    --mid: #e9eef6;
    --deep: #191e29;
    --edge: #25304e20;
    --ridge: #008df6;
  }

  .ql-first.is-night .ql-pick-paper {
    --pale: #25313f;
    --mid: #101720;
    --deep: #f4f7fb;
    --ridge: #77c1ff;
  }

  .ql-pick-paper .ql-pick-scenery {
    background: radial-gradient(circle at calc(100% - 15px) calc(100% - 15px), #ef5e62 3px, transparent 4px),
      radial-gradient(circle at calc(100% - 27px) calc(100% - 15px), #1eb78e 3px, transparent 4px),
      radial-gradient(circle at calc(100% - 39px) calc(100% - 15px), #008df6 3px, transparent 4px);
  }
  .ql-pick-paper .ql-pick-scenery::before,
  .ql-pick-paper .ql-pick-scenery::after { content: none; }
  .ql-first.is-paper {
    --ink: var(--ql-text);
    --tone: var(--ql-muted);
    --key: var(--ql-accent-strong);
    --on: var(--ql-on-primary);
    --action: var(--ql-paper-on-tint);
    --tint: var(--ql-paper-selection);
    --stroke: var(--ql-line);
  }
  .ql-first.is-paper .ql-pick-paper { --ridge: var(--ql-accent); }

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
    left: 9px;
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
    flex-wrap: wrap;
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
  label: { mint: '薄荷绿', sky: '晴空蓝', paper: '留白' }[tint],
}));
const PAPER_KEY = THEME_CHOICES.find(({ tint }) => tint === 'paper').key;
let quickPaletteId = 0;

// 宿主只更新当前主题；旧色板的延迟事件不能写入刚切换的主题或图片预览。
function canPickPaper(theme) {
  return theme?.effectiveThemeKey === PAPER_KEY && theme.desiredThemeKey === PAPER_KEY &&
    !theme.preview && typeof theme.updateThemeSettings === 'function';
}

function createQuickPalette(ctx) {
  const { h, defineComponent, ref } = ctx.vue;
  const theme = ctx.stores.theme;
  return defineComponent({
    name: 'QinglanQuickPalette',
    setup() {
      const id = 'ql-quick-' + ++quickPaletteId;
      const draft = ref(null);
      const overridesColor = () => theme.accentMode && theme.accentMode !== 'theme';
      const patch = (value) => {
        if (canPickPaper(theme) && !overridesColor()) theme.updateThemeSettings(value);
      };
      const palette = paperColorControl(ctx, patch, id, draft);
      const follow = () => {
        if (canPickPaper(theme) && overridesColor()) theme.setMode('theme');
      };
      const close = (event) => {
        const root = event.currentTarget;
        const panel = root.querySelector(':popover-open');
        if (!panel) return;
        panel.hidePopover();
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          root.querySelector('.ql-quick-more').focus({ preventScroll: true });
        }
      };
      return () => {
        if (!canPickPaper(theme)) return null;
        const seed = theme.themeSettings?.paperAccent;
        const color = validAccent(seed) ? seed.toLowerCase() : PAPER_DEFAULTS.paperAccent;
        const custom = !QUICK_COLORS.some(([, hex]) => hex === color);
        return h('div', {
          class: 'ql-quick', role: 'group', 'aria-label': '留白快捷选色',
          onKeydown: (e) => { if (e.key === 'Escape' && !e.isComposing) close(e); },
          onFocusout: (e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(e); },
        }, [
          h('span', { class: 'ql-quick-label' }, '留白主题色'),
          ...(overridesColor() ? [
            h('span', { class: 'ql-quick-source' }, theme.accentMode === 'cover' ? '正在用歌曲封面取色' : '正在用全局自选色'),
            typeof theme.setMode === 'function' && h('button', {
              type: 'button', class: 'ql-quick-more', onClick: follow,
              title: '将 EchoMusic 全局强调色切换为「跟随主题」',
            }, '跟随主题'),
          ] : [
            h('div', { class: 'ql-quick-colors' },
              paperSwatches(ctx, QUICK_COLORS, color, (paperAccent) => patch({ paperAccent }))),
            h('button', {
              type: 'button', class: 'ql-quick-more', popovertarget: id, 'aria-haspopup': 'dialog',
              title: '全部预设色、取色器与 HEX 色值',
            }, [
              h('i', { 'aria-hidden': 'true', style: custom ? { '--custom': paperAccent(color, theme.isDark) } : null }),
              '自选色',
            ]),
            h('div', {
              id, class: 'ql-quick-panel', popover: 'auto', role: 'dialog', 'aria-label': '自选留白主题色',
              onToggle: (e) => { if (e.newState === 'closed') draft.value = null; },
            }, [palette(color)]),
          ]),
        ]);
      };
    },
  });
}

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
  const QuickPalette = createQuickPalette(ctx);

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
          if (inline && event?.detail === 0) focusAfterRender('.ql-quick-more, .ql-go-adjust');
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
        else if (current?.tint === 'paper') caption = '可在「外观调整」中自选留白主题色。';
        else if (confirmed) caption = '可在「外观调整」中修改雾白度、阴影和性能模式。';
        else if (current) caption = '正在使用' + current.label + '，可随时切换。';

        return h('section', {
          ref: root,
          class: ['ql-first', { 'is-night': theme.isDark, 'is-mint': current?.tint === 'mint', 'is-paper': current?.tint === 'paper' }],
          'aria-label': '晴岚主题选择',
          onKeydown: (event) => {
            if (inline && event.key === 'Escape') {
              event.preventDefault();
              event.stopPropagation();
              dismiss();
            }
          },
        }, [
          inline ? h('div', { class: 'ql-first-top' }, [
            h('strong', { role: 'status' }, confirmed ? '已应用 · ' + current.label : '选一款主题'),
            confirmed ? action('撤销', undo, 'ql-text-link') : action('暂不更换', dismiss, 'ql-text-link'),
          ]) : null,
          !confirmed ? h('div', { class: 'ql-picks' }, THEME_CHOICES.map(swatch)) : null,
          canPickPaper(theme) && !error.value
            ? h(QuickPalette)
            : h('div', { class: 'ql-first-caption', role: 'status' }, error.value || caption),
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
  let stopLocating;
  let settingsButton;
  let disposeStyles;
  let disposeSettings;
  let disposePageAction;
  let retryTimer = 0;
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

  async function locatePaper() {
    const onThemes = () => !stopped && route()?.name === 'themes' && !theme?.preview;
    await ctx.vue.nextTick();
    if (!onThemes()) return;
    const tabs = document.querySelectorAll('.theme-center .theme-browse-tabs button.custom-tab-item');
    const tab = Array.from(tabs).find((button) => button.textContent.trim() === '主题');
    if (tab?.getAttribute('aria-selected') === 'false') tab.click();
    await ctx.vue.nextTick();
    if (!onThemes()) return;
    const title = PRESETS.find(({ tint }) => tint === 'paper').title;
    const cards = document.querySelectorAll('.theme-center button.theme-select-card');
    const card = Array.from(cards).find((el) => el.querySelector('.theme-card-title strong')?.textContent.trim() === title);
    // 只定位，不触发卡片的选择事件。
    card?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    card?.focus({ preventScroll: true });
  }

  async function explorePaper() {
    if (stopped || theme?.preview) return;
    if (typeof ctx.theme.openThemes !== 'function') {
      await router.push({ name: 'themes' });
    } else {
      // openThemes 会关闭宿主设置，但不返回导航 Promise。仅监听本次跳转。
      ctx.theme.openThemes();
      if (route()?.name !== 'themes' && router.afterEach) {
        stopLocating = router.afterEach((to, from, failure) => {
          stopLocating?.();
          stopLocating = null;
          if (!failure && to.name === 'themes') locatePaper().catch(report);
        });
        return;
      }
    }
    await locatePaper();
  }

  function actionPage() {
    if (!isMain() || !ctx.ui?.mount) return '';
    if (onPluginPage()) return route().fullPath || 'plugin-management';
    if (route()?.name === 'themes' && canPickPaper(theme)) return route().fullPath || 'themes';
    return '';
  }

  function disposePageButton() {
    if (retryTimer) window.clearTimeout(retryTimer);
    retryTimer = 0;
    disposePageAction?.();
    disposePageAction = null;
  }

  function mountPageButton() {
    const plugins = onPluginPage();
    const target = plugins
      ? findOurInstalledCard()?.querySelector('.plugin-card-primary-actions > .plugin-settings-btn')
      : document.querySelector('.theme-center > .theme-browse-tabs');
    if (!target) return false;
    const options = plugins
      ? { position: 'after', className: 'ql-card-repo-host' }
      : { position: 'after', className: 'ql-quick-host' };
    if (target.nextElementSibling?.classList.contains(options.className)) return true;
    try {
      const dispose = ctx.ui.mount(target, plugins ? createRepoAction(ctx) : createQuickPalette(ctx), options);
      if (typeof dispose !== 'function') return false;
      disposePageAction = dispose;
      return true;
    } catch (error) {
      report(error);
      return false;
    }
  }

  function schedulePageButton(allowRetry = true) {
    ctx.vue.nextTick(() => {
      if (stopped || !actionPage() || disposePageAction || retryTimer) return;
      if (mountPageButton() || !allowRetry) return;
      // 两个页面都是异步路由。仅补挂一次，不常驻轮询。
      retryTimer = window.setTimeout(() => {
        retryTimer = 0;
        schedulePageButton(false);
      }, 160);
    });
  }

  function syncPageButton() {
    disposePageButton();
    if (actionPage()) schedulePageButton();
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
    updateNoticeDispose = ctx.ui.teleport(createUpdateNotice(ctx, note, () => explorePaper().catch(report)), {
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
        title: '晴岚 · 主题集',
        description: '选择主题，或为留白换色。深浅模式跟随 EchoMusic。',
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
    if (!stopped) console.warn(`[${PLUGIN_ID}] 主题引导或更新说明暂不可用`, error);
  }

  // 冷启动可能停在加载页。只等待主窗口的第一次进入，不跟随壁纸或迷你窗口。
  function enter() {
    if (stopped || !isMain()) return;
    stopWaiting?.();
    stopWaiting = null;
    start().catch(report);
  }

  const stopPageWatch = ctx.vue.watch(actionPage, syncPageButton, { flush: 'post' });
  if (actionPage()) schedulePageButton();

  if (isMain()) enter();
  else if (['/', '/login', ''].includes(route()?.path || '')) {
    stopWaiting = ctx.vue.watch(() => route()?.path, enter);
  }

  return () => {
    stopped = true;
    stopWaiting?.();
    stopLocating?.();
    stopPageWatch?.();
    disposePageButton();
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
    const paper = preset.tint === 'paper';
    ctx.theme.register({
      ...buildTheme(preset),
      settings: {
        defaults: paper ? PAPER_DEFAULTS : DEFAULT_SETTINGS,
        validate: paper ? (value) => validateSettings(value) && validAccent(value.paperAccent) : validateSettings,
        component: createSettingsComponent(ctx, preset),
      },
      decorations: {
        background: createBackdrop(ctx, preset),
      },
    });
  }

  console.info(
    `[${PLUGIN_ID}] 已注册主题，可从插件设置或主题中心选择：${PRESETS.map((item) => item.title).join(' / ')}`,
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
