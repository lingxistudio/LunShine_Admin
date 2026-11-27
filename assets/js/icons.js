/*!
 * LunShine_Admin v1.0.0 - 图标库
 *
 *   LS_ICONS       线性图标，24x24，只给 path；描边由 .ls-icon 提供（fill:none / stroke:currentColor / 1.75）
 *   LS_BRAND_ICONS 品牌 / 支付图标，24x24，填充取 currentColor，需配 class="ls-icon ls-icon-brand"
 *
 * 用法：<svg class="ls-icon"><use href="#ls-i-search"></use></svg>
 * 新增线性图标：往 LINE 里加一条 path，保持 24x24 视觉边界、不加 fill / stroke 属性。
 */
(function (window) {
  'use strict';

  var LINE = {
    /* ---------- 基础 ---------- */
    search: '<circle cx="11" cy="11" r="6.6"/><path d="m16 16 4.4 4.4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    reduce: '<path d="M5 12h14"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12.6 4.6 4.6L19 7.6"/>',
    checkCircle: '<circle cx="12" cy="12" r="8.6"/><path d="m8.2 12.2 2.6 2.6 5-5.4"/>',
    info: '<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5.2M12 7.9h.01"/>',
    help: '<circle cx="12" cy="12" r="8.6"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2-2.4 3.6M12 16.6h.01"/>',
    warning: '<path d="M12 4.4 3.6 19h16.8L12 4.4Z"/><path d="M12 9.6v3.6M12 15.8h.01"/>',
    success: '<circle cx="12" cy="12" r="8.6"/><path d="m8.2 12.2 2.6 2.6 5-5.4"/>',
    more: '<circle cx="5.6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18.4" cy="12" r="1.5"/>',
    expand: '<path d="M9 4.6H4.6V9M15 4.6h4.4V9M15 19.4h4.4V15M9 19.4H4.6V15"/>',
    shrink: '<path d="M4.6 9H9V4.6M19.4 9H15V4.6M19.4 15H15v4.4M4.6 15H9v4.4"/>',
    fullscreen: '<path d="M3.8 8.6V3.8h4.8M20.2 15.4v4.8h-4.8M15.4 3.8h4.8v4.8M8.6 20.2H3.8v-4.8"/>',
    grid: '<rect x="4" y="4" width="6.4" height="6.4" rx="1.6"/><rect x="13.6" y="4" width="6.4" height="6.4" rx="1.6"/><rect x="4" y="13.6" width="6.4" height="6.4" rx="1.6"/><rect x="13.6" y="13.6" width="6.4" height="6.4" rx="1.6"/>',

    /* ---------- 方向 ---------- */
    arrowUp: '<path d="M12 19V5M6.4 10.6 12 5l5.6 5.6"/>',
    arrowDown: '<path d="M12 5v14M6.4 13.4 12 19l5.6-5.6"/>',
    arrowLeft: '<path d="M19 12H5M10.6 6.4 5 12l5.6 5.6"/>',
    arrowRight: '<path d="M5 12h14M13.4 6.4 19 12l-5.6 5.6"/>',
    chevronUp: '<path d="m6.6 14.6 5.4-5.4 5.4 5.4"/>',
    chevronDown: '<path d="m6.6 9.4 5.4 5.4 5.4-5.4"/>',
    chevronLeft: '<path d="m14.6 6.6-5.4 5.4 5.4 5.4"/>',
    chevronRight: '<path d="m9.4 6.6 5.4 5.4-5.4 5.4"/>',
    backTop: '<path d="M12 19.4V6.6M6.8 11.8 12 6.6l5.2 5.2"/><path d="M5.6 3.8h12.8"/>',
    sort: '<path d="M8 4.6v14.8M4.6 16 8 19.4 11.4 16M16 19.4V4.6M12.6 8 16 4.6 19.4 8"/>',
    move: '<path d="M12 3.4v17.2M3.4 12h17.2M8.4 7.4 12 3.8l3.6 3.6M8.4 16.6 12 20.2l3.6-3.6M7.4 8.4 3.8 12l3.6 3.6M16.6 8.4 20.2 12l-3.6 3.6"/>',
    drag: '<circle cx="9" cy="7" r="1.3"/><circle cx="15" cy="7" r="1.3"/><circle cx="9" cy="12" r="1.3"/><circle cx="15" cy="12" r="1.3"/><circle cx="9" cy="17" r="1.3"/><circle cx="15" cy="17" r="1.3"/>',

    /* ---------- 界面 ---------- */
    dashboard: '<rect x="3.8" y="3.8" width="7" height="7" rx="1.8"/><rect x="13.2" y="3.8" width="7" height="4.4" rx="1.8"/><rect x="3.8" y="13.2" width="7" height="7" rx="1.8"/><rect x="13.2" y="10.6" width="7" height="9.6" rx="1.8"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    list: '<path d="M8 6.6h11.4M8 12h11.4M8 17.4h11.4"/><circle cx="4.6" cy="6.6" r="1.1"/><circle cx="4.6" cy="12" r="1.1"/><circle cx="4.6" cy="17.4" r="1.1"/>',
    app: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>',
    layer: '<path d="m12 3.8 8.4 4.4L12 12.6 3.6 8.2 12 3.8Z"/><path d="m3.6 12.4 8.4 4.4 8.4-4.4"/><path d="m3.6 16.4 8.4 4.4 8.4-4.4"/>',
    template: '<rect x="3.8" y="4.6" width="16.4" height="14.8" rx="2.2"/><path d="M3.8 9.6h16.4M9.4 9.6v9.8"/>',
    palette: '<path d="M12 3.8a8.2 8.2 0 0 0 0 16.4c1.4 0 2-.9 2-1.8s-.7-1.7-.7-2.4c0-.9.7-1.6 1.7-1.6h1.6a3.6 3.6 0 0 0 3.6-3.6c0-3.9-3.7-7-8.2-7Z"/><circle cx="8" cy="9.4" r="1.15"/><circle cx="12" cy="7.6" r="1.15"/><circle cx="15.8" cy="9.6" r="1.15"/>',
    setting: '<circle cx="12" cy="12" r="2.9"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3.9a7 7 0 0 0-2-1.2L14.2 3H9.8l-.4 2.6a7 7 0 0 0-2 1.2l-2.3-.9-2 3.4 2 1.5a7 7 0 0 0 0 2.4l-2 1.5 2 3.4 2.3-.9a7 7 0 0 0 2 1.2l.4 2.6h4.4l.4-2.6a7 7 0 0 0 2-1.2l2.3.9 2-3.4-2-1.5c.06-.4.1-.8.1-1.2Z"/>',
    tools: '<path d="M14.6 6.2a3.6 3.6 0 0 1 4.9 4.9L9.8 20.8l-3.4.6.6-3.4L16.7 7.2"/><path d="M13.4 4.4 19.6 10.6"/>',
    filter: '<path d="M4.4 5.4h15.2l-6 7v6l-3.2 1.6v-7.6l-6-7Z"/>',
    eye: '<path d="M2.6 12S5.8 6.4 12 6.4 21.4 12 21.4 12 18.2 17.6 12 17.6 2.6 12 2.6 12Z"/><circle cx="12" cy="12" r="2.8"/>',
    eyeClose: '<path d="M4 4.6 20 20.4"/><path d="M9.6 6.9A9.4 9.4 0 0 1 12 6.6c6.2 0 9.4 5.4 9.4 5.4a17 17 0 0 1-3.2 3.7M6.4 8.4A17 17 0 0 0 2.6 12s3.2 5.4 9.4 5.4c1 0 1.9-.2 2.7-.4"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20.4 4.6v4.8h-4.8"/>',
    reload: '<path d="M12 4.6v6.2M12 4.6 7.6 8.2M12 4.6l4.4 3.6"/><path d="M4.6 12a7.4 7.4 0 0 0 14.8 0"/>',
    history: '<path d="M3.8 12a8.2 8.2 0 1 0 2.6-6"/><path d="M3.6 4.4v4.8h4.8"/><path d="M12 8v4.4l3 1.8"/>',
    time: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3.2 2"/>',
    clock: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.2V12l3.4 2.2"/>',
    alarm: '<circle cx="12" cy="13" r="7.4"/><path d="M12 9.6V13l2.6 1.6M5 4.4l1.8 1.6M19 4.4l-1.8 1.6"/>',
    calendar: '<rect x="3.8" y="5.4" width="16.4" height="15" rx="2.2"/><path d="M3.8 10.2h16.4M8.4 3.4v3.6M15.6 3.4v3.6"/>',
    bell: '<path d="M18.4 15.6V10.6a6.4 6.4 0 1 0-12.8 0v5L3.8 18.4h16.4l-1.8-2.8Z"/><path d="M9.8 18.4a2.4 2.4 0 0 0 4.4 0"/>',
    inbox: '<path d="M3.8 12.6h4.4l1.4 2.6h4.8l1.4-2.6h4.4"/><path d="M3.8 12.6 6.4 5h11.2l2.6 7.6v5.2a2 2 0 0 1-2 2H5.8a2 2 0 0 1-2-2v-5.2Z"/>',
    message: '<path d="M20.2 11.4c0 3.9-3.7 7-8.2 7-1 0-2-.2-2.9-.4l-4.3 1.6 1.4-3.5a6.6 6.6 0 0 1-2.4-4.7c0-3.9 3.7-7 8.2-7s8.2 3.1 8.2 7Z"/>',
    comment: '<path d="M4.4 5.4h15.2v10.4H11l-4.4 3.4v-3.4H4.4V5.4Z"/><path d="M8.2 9h7.6M8.2 12h4.8"/>',
    chat: '<path d="M4.4 6.4A2 2 0 0 1 6.4 4.4h11.2a2 2 0 0 1 2 2v7.2a2 2 0 0 1-2 2H9.2l-4.8 3.6V6.4Z"/><path d="M8.4 8.4h7.2M8.4 11.6h4.8"/>',
    notification: '<circle cx="12" cy="12" r="8.4"/><path d="M12 8.4v4.2M12 15.8h.01"/>',
    sticker: '<path d="M12 3.8H6.4a2.6 2.6 0 0 0-2.6 2.6v11.2a2.6 2.6 0 0 0 2.6 2.6h11.2a2.6 2.6 0 0 0 2.6-2.6V12L12 3.8Z"/><path d="M20 12h-5.4a2.6 2.6 0 0 1-2.6-2.6V3.8"/>',

    /* ---------- 用户与权限 ---------- */
    user: '<circle cx="12" cy="8.6" r="4"/><path d="M4.6 20c.6-3.6 3.7-5.8 7.4-5.8s6.8 2.2 7.4 5.8"/>',
    users: '<circle cx="9.4" cy="9" r="3.4"/><path d="M3 19.4c.5-3 3-4.8 6.4-4.8s5.9 1.8 6.4 4.8"/><path d="M15.6 5.9a3.4 3.4 0 0 1 0 6.6M17.4 14.9c2 .5 3.4 2.1 3.8 4.5"/>',
    logout: '<path d="M14.4 5.4H6.6a2 2 0 0 0-2 2v9.2a2 2 0 0 0 2 2h7.8"/><path d="M17.6 12H9.8M14.4 8.4 18 12l-3.6 3.6"/>',
    lock: '<rect x="4.8" y="10.4" width="14.4" height="9.8" rx="2.2"/><path d="M8.2 10.4V8a3.8 3.8 0 0 1 7.6 0v2.4"/><path d="M12 14.4v2"/>',
    lockOpen: '<rect x="4.8" y="10.4" width="14.4" height="9.8" rx="2.2"/><path d="M8.2 10.4V8a3.8 3.8 0 0 1 7.4-1.2"/>',
    key: '<circle cx="8.4" cy="15.6" r="3.6"/><path d="m11 13 8-8M16.4 7.6l2.4 2.4M14.2 9.8l2.4 2.4"/>',
    shield: '<path d="M12 3.6 5 6.4v5.2c0 4 3 7.4 7 8.8 4-1.4 7-4.8 7-8.8V6.4l-7-2.8Z"/><path d="m9.4 12 1.8 1.8 3.4-3.6"/>',
    safe: '<rect x="4" y="4.6" width="16" height="14.8" rx="2.4"/><circle cx="12" cy="12" r="3.4"/><path d="M12 8.6v-1.8M12 18.2v-1.8M15.4 12h1.8M6.8 12h1.8"/>',
    id: '<rect x="3" y="5" width="18" height="14" rx="2.4"/><circle cx="8.6" cy="11" r="2"/><path d="M5.6 16c.4-1.6 1.6-2.4 3-2.4s2.6.8 3 2.4M14.6 10h3.4M14.6 13.4h3.4"/>',

    /* ---------- 文件与数据 ---------- */
    file: '<path d="M13.4 3.8H7.4a2 2 0 0 0-2 2v12.4a2 2 0 0 0 2 2h9.2a2 2 0 0 0 2-2V9L13.4 3.8Z"/><path d="M13.4 3.8V9h5.2"/>',
    files: '<path d="M9.4 3.8h6.4L20.4 8.4v10.2a1.8 1.8 0 0 1-1.8 1.8H9.4a1.8 1.8 0 0 1-1.8-1.8V5.6a1.8 1.8 0 0 1 1.8-1.8Z"/><path d="M5.4 7.4v13a1.8 1.8 0 0 0 1.8 1.8h8.4"/>',
    folder: '<path d="M3.8 7.4a2 2 0 0 1 2-2h3.4l2 2.4h7a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2H5.8a2 2 0 0 1-2-2V7.4Z"/>',
    folderOpen: '<path d="M3.8 8.4a2 2 0 0 1 2-2h3.4l2 2.4h7a2 2 0 0 1 2 2v1.2"/><path d="M3.8 8.4v9.2a2 2 0 0 0 2 2h11.4a2 2 0 0 0 1.9-1.4l2.3-6.4H7.4l-2.4 7.8"/>',
    folderAdd: '<path d="M3.8 7.4a2 2 0 0 1 2-2h3.4l2 2.4h7a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2H5.8a2 2 0 0 1-2-2V7.4Z"/><path d="M12 11.4v5M9.5 13.9h5"/>',
    fold: '<path d="M3.8 5.4h16.4M3.8 12h5.6M3.8 18.6h16.4M14.6 12h5.6"/><path d="m10.8 8.6 3 3.4-3 3.4"/>',
    archive: '<rect x="3.8" y="4.6" width="16.4" height="4.4" rx="1.6"/><path d="M5.4 9v9.2a2 2 0 0 0 2 2h9.2a2 2 0 0 0 2-2V9"/><path d="M10 12.4h4"/>',
    database: '<ellipse cx="12" cy="6.4" rx="7.6" ry="2.8"/><path d="M4.4 6.4v11.2c0 1.5 3.4 2.8 7.6 2.8s7.6-1.3 7.6-2.8V6.4"/><path d="M4.4 12c0 1.5 3.4 2.8 7.6 2.8s7.6-1.3 7.6-2.8"/>',
    server: '<rect x="3.8" y="4.4" width="16.4" height="6" rx="1.8"/><rect x="3.8" y="13.6" width="16.4" height="6" rx="1.8"/><path d="M7 7.4h.01M7 16.6h.01"/>',
    cloud: '<path d="M7.6 18.4h9.6a3.8 3.8 0 0 0 .5-7.6 5.6 5.6 0 0 0-10.8-1.2 3.6 3.6 0 0 0 .7 8.8Z"/>',
    chart: '<path d="M4.4 3.8v16.4h15.2"/><path d="m7.6 15 3.2-3.8 3 2.6 4.2-5.6"/>',
    pie: '<path d="M12 3.8a8.2 8.2 0 1 0 8.2 8.2H12V3.8Z"/>',
    activity: '<path d="M3.8 12.6h3.4l2.4-6 4 12 2.4-6h4.2"/>',
    percentage: '<path d="M6.4 17.6 17.6 6.4"/><circle cx="8.2" cy="8.2" r="2.4"/><circle cx="15.8" cy="15.8" r="2.4"/>',
    order: '<rect x="4.6" y="4.4" width="14.8" height="15.4" rx="2.2"/><path d="M8.4 4.4h7.2v2.8H8.4zM8.6 11h6.8M8.6 14.8h6.8"/>',
    task: '<rect x="4.4" y="4.4" width="15.2" height="15.2" rx="2.4"/><path d="m8.2 11.6 2.4 2.4 5-5.2"/>',
    tree: '<rect x="9" y="3.6" width="6" height="4.4" rx="1.4"/><rect x="3.4" y="15.6" width="5.2" height="4.4" rx="1.4"/><rect x="15.4" y="15.6" width="5.2" height="4.4" rx="1.4"/><path d="M12 8v3.4M6 15.6v-2.2h12v2.2"/>',
    api: '<path d="M4.4 7.4h4.2v4.2H4.4zM15.4 12.4h4.2v4.2h-4.2z"/><path d="M8.6 9.5h3.6a3.2 3.2 0 0 1 3.2 3.2v1.8"/>',
    code: '<path d="m8.6 8.4-4 3.6 4 3.6M15.4 8.4l4 3.6-4 3.6M13.4 5.4l-2.8 13.2"/>',
    qrcode: '<rect x="3.8" y="3.8" width="6.4" height="6.4" rx="1.4"/><rect x="13.8" y="3.8" width="6.4" height="6.4" rx="1.4"/><rect x="3.8" y="13.8" width="6.4" height="6.4" rx="1.4"/><path d="M13.8 13.8h2.6v2.6h-2.6zM17.6 13.8h2.6M13.8 17.6v2.6M17.6 17.6h2.6v2.6"/>',
    barcode: '<path d="M4 5.4v13.2M7 5.4v13.2M10 5.4v13.2M13.4 5.4v13.2M16 5.4v13.2M20 5.4v13.2"/>',
    image: '<rect x="3.8" y="4.8" width="16.4" height="14.4" rx="2.2"/><circle cx="8.8" cy="9.8" r="1.6"/><path d="m4.6 16.6 4.8-4.4 3.4 3 2.6-2.2 4 3.6"/>',
    picture: '<rect x="3.6" y="5" width="16.8" height="14" rx="2.2"/><circle cx="9" cy="10" r="1.5"/><path d="m4.4 16.8 4.6-4.2 3.2 2.8 2.8-2.4 4.6 4"/>',
    video: '<rect x="3.6" y="6" width="12.4" height="12" rx="2.2"/><path d="m16 12.4 4.4 2.6V9l-4.4 2.6v.8Z"/>',
    video2: '<rect x="3.6" y="6.4" width="16.8" height="11.2" rx="2.2"/><circle cx="12" cy="12" r="2.6"/>',
    music: '<circle cx="8" cy="17.4" r="2.6"/><circle cx="17.4" cy="15.4" r="2.6"/><path d="M10.6 17.4V7.4l9.4-1.8v9.8"/>',
    play: '<path d="M8.4 5.6 18 12l-9.6 6.4V5.6Z"/>',
    stop: '<rect x="6.4" y="6.4" width="11.2" height="11.2" rx="2"/>',

    /* ---------- 通讯与电商 ---------- */
    email: '<rect x="3.6" y="5.6" width="16.8" height="12.8" rx="2.2"/><path d="m4.4 7.4 7.6 5.2 7.6-5.2"/>',
    mail: '<rect x="3.6" y="5.6" width="16.8" height="12.8" rx="2.2"/><path d="m4.4 7.4 7.6 5.2 7.6-5.2"/>',
    send: '<path d="M20.4 3.6 3.8 10.2l6.4 2.4 2.4 6.4 7.8-15.4Z"/><path d="m10.2 12.6 4.2-4.2"/>',
    share: '<circle cx="17.4" cy="6" r="2.6"/><circle cx="7" cy="12" r="2.6"/><circle cx="17.4" cy="18" r="2.6"/><path d="m9.4 10.8 5.6-3.4M9.4 13.2l5.6 3.4"/>',
    link: '<path d="M10.4 13.6a4 4 0 0 0 5.6 0l2.6-2.6a4 4 0 1 0-5.6-5.6l-1.2 1.2"/><path d="M13.6 10.4a4 4 0 0 0-5.6 0l-2.6 2.6a4 4 0 1 0 5.6 5.6l1.2-1.2"/>',
    attach: '<path d="M17.6 8.4 9.8 16.2a3 3 0 0 1-4.2-4.2l7.8-7.8a4.4 4.4 0 0 1 6.2 6.2l-7.8 7.8a6 6 0 0 1-8.4-8.4l6.6-6.6"/>',
    cart: '<circle cx="9.4" cy="19" r="1.6"/><circle cx="17.4" cy="19" r="1.6"/><path d="M3.6 4.4h2.6l2.4 11h10.4l2-7.8H7"/>',
    gift: '<rect x="3.8" y="8.4" width="16.4" height="4.2" rx="1.4"/><path d="M5.4 12.6v6.2a2 2 0 0 0 2 2h9.2a2 2 0 0 0 2-2v-6.2M12 8.4v12.4"/><path d="M12 8.4S10.8 4 8.4 4a2.2 2.2 0 0 0 0 4.4h7.2A2.2 2.2 0 0 0 15.6 4C13.2 4 12 8.4 12 8.4Z"/>',
    money: '<rect x="2.6" y="6" width="18.8" height="12" rx="2.2"/><circle cx="12" cy="12" r="3.2"/><path d="M6 9.4h.01M18 14.6h.01"/>',
    coin: '<ellipse cx="12" cy="7.4" rx="7.4" ry="3"/><path d="M4.6 7.4v9.2c0 1.7 3.3 3 7.4 3s7.4-1.3 7.4-3V7.4"/><path d="M4.6 12c0 1.7 3.3 3 7.4 3s7.4-1.3 7.4-3"/>',
    wallet: '<path d="M3.8 8.4a2 2 0 0 1 2-2h12.4a2 2 0 0 1 2 2v8.6a2 2 0 0 1-2 2H5.8a2 2 0 0 1-2-2V8.4Z"/><path d="M20.2 11.4h-4.6a2.4 2.4 0 0 0 0 4.8h4.6"/>',
    creditCard: '<rect x="2.6" y="5.6" width="18.8" height="12.8" rx="2.2"/><path d="M2.6 9.8h18.8M6.4 14.4h3.6"/>',
    receipt: '<path d="M6 3.6h12v16.8l-2.4-1.6-2.4 1.6-1.2-.8-1.2.8-2.4-1.6L6 20.4V3.6Z"/><path d="M9 8h6M9 12h6"/>',
    refund: '<circle cx="12" cy="12" r="8.6"/><path d="M9.4 10.4A4 4 0 0 1 16 12M14.6 13.6A4 4 0 0 1 8 12"/><path d="M8 8.4v2.6h2.6M16 15.6v-2.6h-2.6"/>',
    bank: '<path d="M3.4 9.4 12 4l8.6 5.4H3.4Z"/><path d="M5.8 9.4v7.2M10 9.4v7.2M14 9.4v7.2M18.2 9.4v7.2M3.4 16.6h17.2M2.6 20h18.8"/>',
    tag: '<path d="M11.4 3.8H5.4a1.6 1.6 0 0 0-1.6 1.6v6l9.4 9.4a1.8 1.8 0 0 0 2.6 0l5.4-5.4a1.8 1.8 0 0 0 0-2.6L11.4 3.8Z"/><circle cx="8.2" cy="8.2" r="1.4"/>',
    tagAdd: '<path d="M11.4 3.8H5.4a1.6 1.6 0 0 0-1.6 1.6v6l9.4 9.4a1.8 1.8 0 0 0 2.6 0l3-3"/><circle cx="8.2" cy="8.2" r="1.4"/><path d="M17.6 13.4v5.2M15 16h5.2"/>',
    bookmark: '<path d="M6.4 3.8h11.2v16.8L12 16.4l-5.6 4.2V3.8Z"/>',
    star: '<path d="m12 3.8 2.7 5.7 6.1.8-4.5 4.3 1.1 6.2L12 17.7l-5.4 3.1 1.1-6.2-4.5-4.3 6.1-.8L12 3.8Z"/>',
    starFill: '<path fill="currentColor" stroke="none" d="m12 3.4 2.8 5.9 6.4.9-4.7 4.5 1.2 6.4L12 18l-5.7 3.1 1.2-6.4-4.7-4.5 6.4-.9L12 3.4Z"/>',
    heart: '<path d="M12 19.6S4 15 4 9.8a4.2 4.2 0 0 1 8-1.8 4.2 4.2 0 0 1 8 1.8c0 5.2-8 9.8-8 9.8Z"/>',
    fire: '<path d="M12 3.6c3.4 3.4 6.2 6 6.2 9.6a6.2 6.2 0 1 1-12.4 0c0-2 1-3.6 2.4-5 .2 1.6 1 2.6 2 2.6 1.2 0 1.8-1.2 1.8-3.4 0-1.3-.2-2.4-.2-3.8Z"/>',
    trophy: '<path d="M8 4.4h8v5a4 4 0 0 1-8 0v-5Z"/><path d="M8 5.8H5.4v1.8a3.2 3.2 0 0 0 3.2 3.2M16 5.8h2.6v1.8a3.2 3.2 0 0 1-3.2 3.2"/><path d="M12 13.4v3.2M8.6 20h6.8l-.8-3.4H9.4L8.6 20Z"/>',
    award: '<circle cx="12" cy="9.6" r="5.4"/><path d="m8.8 14.2-1.4 6.2 4.6-2.4 4.6 2.4-1.4-6.2"/>',
    flag: '<path d="M5.4 20.4V4.2h9.4l-.6 3h5l-1.4 4.6 1.4 4.6h-5l.6 3"/>',

    /* ---------- 设备与位置 ---------- */
    monitor: '<rect x="3" y="4.6" width="18" height="11.6" rx="2"/><path d="M8.6 20h6.8M12 16.2V20"/>',
    laptop: '<rect x="4.4" y="5.4" width="15.2" height="10" rx="1.8"/><path d="M2.4 18.6h19.2"/>',
    tablet: '<rect x="4.4" y="3.4" width="15.2" height="17.2" rx="2.4"/><path d="M11 17.8h2"/>',
    mobile: '<rect x="6.4" y="2.6" width="11.2" height="18.8" rx="2.4"/><path d="M10.4 5.6h3.2M12 18.4h.01"/>',
    phone: '<path d="M6.4 3.6h4l1.6 4-2.4 1.6a10 10 0 0 0 5.2 5.2l1.6-2.4 4 1.6v4a2 2 0 0 1-2 2A16.4 16.4 0 0 1 4.4 5.6a2 2 0 0 1 2-2Z"/>',
    printer: '<path d="M7.4 8.4V3.8h9.2v4.6"/><rect x="3.8" y="8.4" width="16.4" height="7.2" rx="2"/><path d="M7.4 12.6h9.2v7.6H7.4z"/>',
    camera: '<path d="M3.8 8.6a2 2 0 0 1 2-2h2.4l1.4-2.2h4.8l1.4 2.2h2.4a2 2 0 0 1 2 2v8.4a2 2 0 0 1-2 2H5.8a2 2 0 0 1-2-2V8.6Z"/><circle cx="12" cy="12.6" r="3.4"/>',
    voice: '<rect x="9.4" y="3.6" width="5.2" height="10" rx="2.6"/><path d="M5.8 11.4a6.2 6.2 0 0 0 12.4 0M12 17.6v3M9.4 20.6h5.2"/>',
    scan: '<path d="M4.4 9V5.8a1.4 1.4 0 0 1 1.4-1.4H9M15 4.4h3.2a1.4 1.4 0 0 1 1.4 1.4V9M20.6 15v3.2a1.4 1.4 0 0 1-1.4 1.4H15M9 19.6H5.8a1.4 1.4 0 0 1-1.4-1.4V15M3.8 12h16.4"/>',
    location: '<path d="M12 21c4-4.6 6-7.8 6-10.4a6 6 0 1 0-12 0C6 13.2 8 16.4 12 21Z"/><circle cx="12" cy="10.4" r="2.4"/>',
    map: '<path d="m3.8 6.6 5-2 6.4 2 5-2v12.8l-5 2-6.4-2-5 2V6.6Z"/><path d="M8.8 4.6v12.8M15.2 6.6v12.8"/>',
    globe: '<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8"/><path d="M12 3.6c2.4 2.4 3.6 5.2 3.6 8.4s-1.2 6-3.6 8.4c-2.4-2.4-3.6-5.2-3.6-8.4s1.2-6 3.6-8.4Z"/>',
    power: '<path d="M12 3.8v8.4"/><path d="M7.4 6.6a7.4 7.4 0 1 0 9.2 0"/>',
    wifi: '<path d="M3.4 9.4a13 13 0 0 1 17.2 0M6.6 13a8.4 8.4 0 0 1 10.8 0M9.8 16.6a3.8 3.8 0 0 1 4.4 0"/><path d="M12 19.8h.01"/>',
    signal: '<path d="M4.4 19.6v-4.2M9.4 19.6v-7.4M14.4 19.6V8.6M19.4 19.6V4.4"/>',
    battery: '<rect x="3.4" y="7.4" width="15.2" height="9.2" rx="2.2"/><path d="M21 11v2"/><path d="M6 10.4h6.4v3.2H6z" fill="currentColor" stroke="none"/>',

    /* ---------- 编辑与操作 ---------- */
    edit: '<path d="M16.4 4.4a2.4 2.4 0 0 1 3.4 3.4L8.6 19l-4.2.8.8-4.2L16.4 4.4Z"/><path d="m14.6 6.2 3.2 3.2"/>',
    pencil: '<path d="M16 4.4 19.6 8 9 18.6l-4.6 1 1-4.6L16 4.4Z"/>',
    brush: '<path d="M15.4 4.6 19.4 8.6 10.6 17.4l-4.8 1.2 1.2-4.8L15.4 4.6Z"/><path d="m13.4 6.6 4 4"/>',
    magic: '<path d="M6 18 16.4 7.6M9.4 4.6l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2ZM17.4 12.4l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z"/>',
    copy: '<rect x="8.4" y="8.4" width="11.2" height="11.6" rx="2"/><path d="M15.6 8.4V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.6a2 2 0 0 0 2 2h2.4"/>',
    trash: '<path d="M4.6 7.4h14.8M9.4 7.4V4.8h5.2v2.6M6.4 7.4l.9 12.2a1.8 1.8 0 0 0 1.8 1.6h5.8a1.8 1.8 0 0 0 1.8-1.6l.9-12.2"/><path d="M10.4 11v6M13.6 11v6"/>',
    save: '<path d="M5.4 3.8h9.6l4.6 4.6v11.8H5.4a1.6 1.6 0 0 1-1.6-1.6V5.4a1.6 1.6 0 0 1 1.6-1.6Z"/><path d="M8 3.8v5.4h6V3.8M8 20.2v-6.4h8v6.4"/>',
    upload: '<path d="M12 16.4V4.6M7.4 9.2 12 4.6l4.6 4.6"/><path d="M4.6 15.4v2.4a2 2 0 0 0 2 2h10.8a2 2 0 0 0 2-2v-2.4"/>',
    download: '<path d="M12 4.6v11.8M7.4 11.8 12 16.4l4.6-4.6"/><path d="M4.6 15.4v2.4a2 2 0 0 0 2 2h10.8a2 2 0 0 0 2-2v-2.4"/>',
    exportIcon: '<path d="M14.6 4.6h4.8v4.8M19.4 4.6 12 12"/><path d="M18 14v4.4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4.4"/>',
    importIcon: '<path d="M9.4 4.6H4.6v4.8M4.6 4.6 12 12"/><path d="M6 14v4.4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-4.4"/>',
    zoomIn: '<circle cx="11" cy="11" r="6.6"/><path d="m16 16 4.4 4.4M8.4 11h5.2M11 8.4v5.2"/>',
    zoomOut: '<circle cx="11" cy="11" r="6.6"/><path d="m16 16 4.4 4.4M8.4 11h5.2"/>',
    transfer: '<path d="M4.6 8.4h13.8M14.6 4.6l3.8 3.8-3.8 3.8"/><path d="M19.4 15.6H5.6M9.4 11.8l-3.8 3.8 3.8 3.8"/>',
    crop: '<path d="M6.4 3.8v13.8h13.8M3.8 6.4h13.8v13.8"/>',

    /* ---------- 主题与杂项 ---------- */
    moon: '<path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.6 8.6 0 1 0 10.4 10.4Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3.6v2M12 18.4v2M3.6 12h2M18.4 12h2M6 6l1.4 1.4M16.6 16.6 18 18M18 6l-1.4 1.4M7.4 16.6 6 18"/>',
    lamp: '<path d="M9 18.4h6M9.6 21h4.8"/><path d="M12 3.6a6 6 0 0 0-3.4 10.9c.5.4.8 1 .8 1.6v.3h5.2v-.3c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3.6Z"/>',
    rocket: '<path d="M12 3.4c3.2 1.6 5.2 4.6 5.2 8.2L12 17.4l-5.2-5.8c0-3.6 2-6.6 5.2-8.2Z"/><circle cx="12" cy="9.4" r="1.6"/><path d="M9.4 15.4 6.6 18.2M14.6 15.4l2.8 2.8M12 17.4v3.2"/>',
    briefcase: '<rect x="3.4" y="7.4" width="17.2" height="11.6" rx="2.2"/><path d="M9 7.4V5.4a1.8 1.8 0 0 1 1.8-1.8h2.4A1.8 1.8 0 0 1 15 5.4v2M3.4 12.4h17.2"/>',
    book: '<path d="M4.4 4.6h6a2.4 2.4 0 0 1 2.4 2.4v13a2 2 0 0 0-2-2H4.4V4.6Z"/><path d="M19.6 4.6h-6A2.4 2.4 0 0 0 11.2 7v13a2 2 0 0 1 2-2h6.4V4.6Z"/>',
    trophy2: '<path d="M7.6 4.4h8.8v5.2a4.4 4.4 0 0 1-8.8 0V4.4Z"/><path d="M7.6 6H5v1.6a3 3 0 0 0 2.6 3M16.4 6H19v1.6a3 3 0 0 1-2.6 3"/><path d="M12 14v3.4M9 20h6"/>',

    /* ---------- 状态与内容 ---------- */
    spinner: '<path d="M12 4.2a7.8 7.8 0 1 0 7.8 7.8"/>',
    skeleton: '<rect x="3.8" y="5" width="16.4" height="4.2" rx="1.6"/><rect x="3.8" y="12" width="10.6" height="3.2" rx="1.4"/><rect x="3.8" y="17.2" width="7.2" height="3.2" rx="1.4"/>',
    ticket: '<path d="M3.8 7.4a1.4 1.4 0 0 1 1.4-1.4h13.6a1.4 1.4 0 0 1 1.4 1.4v2.2a2.4 2.4 0 0 0 0 4.8v2.2a1.4 1.4 0 0 1-1.4 1.4H5.2a1.4 1.4 0 0 1-1.4-1.4v-2.2a2.4 2.4 0 0 0 0-4.8Z"/><path d="M13.4 8.6v1.8M13.4 13.6v1.8"/>',
    thumbsUp: '<path d="M7 10.6 10.4 3.8c1.6 0 2.6 1.2 2.6 2.8v3h4.6a2 2 0 0 1 2 2.4l-1.2 6a2 2 0 0 1-2 1.6H7"/><rect x="3.4" y="10.6" width="3.6" height="9.6" rx="1.2"/>',

    /* ---------- 位置与沟通 ---------- */
    pin: '<path d="M12 21c4-4.4 6-7.6 6-10a6 6 0 1 0-12 0c0 2.4 2 5.6 6 10Z"/><circle cx="12" cy="10.8" r="2.4"/>',
    compass: '<circle cx="12" cy="12" r="8.4"/><path d="m9 15 2-4 4-2-2 4-4 2Z"/>',
    translate: '<path d="M3.8 6.4h8.4M8 4.4v2M10.4 6.4c0 4-2.6 7.2-6.2 8.6M5.4 10.4c.9 2.2 2.8 3.9 5.2 4.6"/><path d="m12.4 19.6 3.8-9.2 3.8 9.2M13.8 16.6h4.8"/>',

    /* ---------- 跳转与输出 ---------- */
    external: '<path d="M14.4 4.6h5v5M19.4 4.6 11 13"/><path d="M18.2 14.2v4.4a2 2 0 0 1-2 2H5.8a2 2 0 0 1-2-2V8.2a2 2 0 0 1 2-2h4.4"/>',
    print: '<path d="M7 8.4V4.6h10v3.8"/><rect x="3.8" y="8.4" width="16.4" height="6.6" rx="2"/><path d="M7 13.6h10v5.8H7z"/>',

    /* ---------- 账户与权限 ---------- */
    userAdd: '<circle cx="9.8" cy="8.2" r="3.5"/><path d="M3.6 19.8c0-3.3 2.8-5.6 6.2-5.6 1.3 0 2.4.3 3.4.9"/><path d="M17.4 13.4v6.2M14.3 16.5h6.2"/>',
    userCheck: '<circle cx="9.8" cy="8.2" r="3.5"/><path d="M3.6 19.8c0-3.3 2.8-5.6 6.2-5.6 1.1 0 2.2.3 3.1.8"/><path d="m14.6 16.8 2.2 2.2 3.8-4"/>',
    userMinus: '<circle cx="9.8" cy="8.2" r="3.5"/><path d="M3.6 19.8c0-3.3 2.8-5.6 6.2-5.6 1.1 0 2.2.2 3.1.7"/><path d="M14.4 16.5h6.2"/>',
    userCog: '<circle cx="9.4" cy="8" r="3.3"/><path d="M3.4 19.6c0-3.1 2.7-5.3 6-5.3.9 0 1.7.2 2.4.5"/><circle cx="17.6" cy="16.8" r="2.2"/><path d="M17.6 13.2v1M17.6 19.4v1M20.9 15l-.9.5M15.2 18.1l-.9.5M20.9 18.6l-.9-.5M15.2 15.5l-.9-.5"/>',
    userSearch: '<circle cx="9.8" cy="8.2" r="3.4"/><path d="M3.6 19.8c0-3.3 2.8-5.6 6.2-5.6 1 0 1.9.2 2.7.6"/><circle cx="16.6" cy="16.4" r="2.8"/><path d="m18.7 18.5 2.3 2.3"/>',
    accountLock: '<circle cx="9.6" cy="8" r="3.3"/><path d="M3.6 19.6c0-3.2 2.7-5.5 6-5.5.8 0 1.5.1 2.2.3"/><rect x="14.6" y="14.8" width="6" height="5" rx="1.3"/><path d="M16.2 14.8v-1.5a1.4 1.4 0 0 1 2.8 0v1.5"/>',
    fingerprint: '<path d="M4.8 17.6c.7-1.8 1.1-3.7 1.1-5.6a6.1 6.1 0 0 1 12.2 0c0 2.2-.3 4.3-.9 6.3"/><path d="M7.6 19.4c.8-2.3 1.2-4.8 1.2-7.4a3.2 3.2 0 0 1 6.4 0c0 2.1-.2 4.1-.7 6"/><path d="M11.1 12a.9.9 0 0 1 1.8 0c0 2.4-.3 4.7-.9 6.8"/><path d="M12 4.4c4.2 0 7.6 3.4 7.6 7.6 0 1.9-.2 3.8-.6 5.5"/>',
    face: '<path d="M4 9.2V6.4A2.4 2.4 0 0 1 6.4 4h2.8M20 9.2V6.4A2.4 2.4 0 0 0 17.6 4h-2.8M4 14.8v2.8A2.4 2.4 0 0 0 6.4 20h2.8M20 14.8v2.8A2.4 2.4 0 0 1 17.6 20h-2.8"/><path d="M9.2 10.2v.01M14.8 10.2v.01M9.2 14.2a3.6 3.6 0 0 0 5.6 0"/>',
    shieldCheck: '<path d="M12 3.4 5.2 6.1v5.6c0 3.9 2.7 7.3 6.8 8.9 4.1-1.6 6.8-5 6.8-8.9V6.1L12 3.4Z"/><path d="m9.1 11.9 2.2 2.2 3.8-4.2"/>',
    shieldWarn: '<path d="M12 3.4 5.2 6.1v5.6c0 3.9 2.7 7.3 6.8 8.9 4.1-1.6 6.8-5 6.8-8.9V6.1L12 3.4Z"/><path d="M12 8.4v4.4M12 15.8v.01"/>',
    virus: '<circle cx="12" cy="12" r="4.8"/><path d="M12 3.8v3.2M12 17v3.2M3.8 12h3.2M17 12h3.2"/><path d="m6.2 6.2 2.3 2.3M15.5 15.5l2.3 2.3M17.8 6.2l-2.3 2.3M8.5 15.5l-2.3 2.3"/><circle cx="10.3" cy="10.8" r=".85"/><circle cx="13.5" cy="13.2" r=".85"/>',
    idCard: '<rect x="3" y="5.6" width="18" height="12.8" rx="2.2"/><circle cx="8.6" cy="10.8" r="1.9"/><path d="M5.6 15.6c.6-1.4 1.7-2.2 3-2.2s2.4.8 3 2.2M14.2 9.8h4.4M14.2 13.2h3.2"/>',

    /* ---------- 文件与编辑 ---------- */
    filePlus: '<path d="M13.4 3.8H7.2a2 2 0 0 0-2 2v12.4a2 2 0 0 0 2 2h9.6a2 2 0 0 0 2-2V9.2l-5.4-5.4Z"/><path d="M13.2 3.8v5.4h5.6M12 12.4v5M9.5 14.9h5"/>',
    fileText: '<path d="M13.4 3.8H7.2a2 2 0 0 0-2 2v12.4a2 2 0 0 0 2 2h9.6a2 2 0 0 0 2-2V9.2l-5.4-5.4Z"/><path d="M13.2 3.8v5.4h5.6M8.8 12.6h6.4M8.8 15.8h4.4"/>',
    fileSearch: '<path d="M13.4 3.8H7.2a2 2 0 0 0-2 2v12.4a2 2 0 0 0 2 2h4.2"/><path d="M13.2 3.8v5.4h5.6M18.8 9.2V12"/><circle cx="15" cy="16.2" r="2.8"/><path d="m17 18.2 2.2 2.2"/>',
    fileChart: '<path d="M13.4 3.8H7.2a2 2 0 0 0-2 2v12.4a2 2 0 0 0 2 2h9.6a2 2 0 0 0 2-2V9.2l-5.4-5.4Z"/><path d="M13.2 3.8v5.4h5.6"/><path d="M9 16.6v-2.4M12 16.6v-4.4M15 16.6v-3.4"/>',
    clipboard: '<rect x="5.4" y="5.2" width="13.2" height="15" rx="2.2"/><path d="M9 5.2V3.6h6v1.6M8.8 10.6h6.4M8.8 14.2h4.6"/>',
    clipboardCheck: '<rect x="5.4" y="5.2" width="13.2" height="15" rx="2.2"/><path d="M9 5.2V3.6h6v1.6"/><path d="m8.8 13 2.4 2.4 4.2-4.6"/>',
    clipboardList: '<rect x="5.4" y="5.2" width="13.2" height="15" rx="2.2"/><path d="M9 5.2V3.6h6v1.6"/><path d="M9 10.4h.01M9 14h.01M9 17.6h.01M11.8 10.4h4M11.8 14h3.2M11.8 17.6h4"/>',
    formatBold: '<path d="M7.4 4.6h5.8a3.9 3.9 0 0 1 0 7.8H7.4V4.6Z"/><path d="M7.4 12.4h6.6a3.8 3.8 0 0 1 0 7.6H7.4v-7.6Z"/>',
    formatItalic: '<path d="M10 4.8h8M6 19.2h8M14.4 4.8 9.6 19.2"/>',
    formatUnderline: '<path d="M7.4 4.6v5.8a4.6 4.6 0 0 0 9.2 0V4.6"/><path d="M5.6 19.4h12.8"/>',
    alignLeft: '<path d="M4 6.4h16M4 10.4h10M4 14.4h16M4 18.4h8"/>',
    alignCenter: '<path d="M4 6.4h16M7 10.4h10M4 14.4h16M8 18.4h8"/>',
    alignRight: '<path d="M4 6.4h16M10 10.4h10M4 14.4h16M12 18.4h8"/>',
    alignJustify: '<path d="M4 6.4h16M4 10.4h16M4 14.4h16M4 18.4h10"/>',
    listOrdered: '<path d="M9.6 6.6h10.4M9.6 12h10.4M9.6 17.4h10.4"/><path d="M5 4.6h1.6v3.4M4.4 11.4h2.4l-2.4 3h2.4M4.4 16.2h2.4v1.4H4.4M6.8 16.2v1.4H4.4"/>',
    indent: '<path d="M4 6.4h16M10 10.8h10M10 15.2h10M4 19.6h16"/><path d="m4.6 10.8 2.6 2.2-2.6 2.2"/>',
    table: '<rect x="3.8" y="4.6" width="16.4" height="14.8" rx="2.2"/><path d="M3.8 9.6h16.4M9.6 9.6v9.8M15 9.6v9.8"/>',

    /* ---------- 媒体与播放 ---------- */
    playCircle: '<circle cx="12" cy="12" r="8.6"/><path d="m10.2 8.8 6 3.2-6 3.2V8.8Z"/>',
    pause: '<rect x="7.4" y="5.4" width="3.4" height="13.2" rx="1.3"/><rect x="13.2" y="5.4" width="3.4" height="13.2" rx="1.3"/>',
    skipNext: '<path d="M7 5.6 16 12l-9 6.4V5.6Z"/><path d="M18.6 5.6v12.8"/>',
    skipPrev: '<path d="M17 5.6 8 12l9 6.4V5.6Z"/><path d="M5.4 5.6v12.8"/>',
    volumeHigh: '<path d="M4.4 9.4h3.2L12 6v12L7.6 14.6H4.4V9.4Z"/><path d="M15.2 9.2a4 4 0 0 1 0 5.6M17.8 6.8a7.6 7.6 0 0 1 0 10.4"/>',
    volumeOff: '<path d="M4.4 9.4h3.2L12 6v12L7.6 14.6H4.4V9.4Z"/><path d="m15.6 9.8 4.4 4.4M20 9.8l-4.4 4.4"/>',
    playlist: '<path d="M4 6.6h10.4M4 11h10.4M4 15.4h6.4"/><circle cx="16.4" cy="17.2" r="2.4"/><path d="M18.8 17.2V9.8l2 1.2"/>',
    radio: '<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="2.6"/>',

    /* ---------- 设备与外设 ---------- */
    headphones: '<path d="M4.6 15.4v-2.8a7.4 7.4 0 0 1 14.8 0v2.8"/><rect x="2.8" y="14.2" width="4" height="6.2" rx="1.8"/><rect x="17.2" y="14.2" width="4" height="6.2" rx="1.8"/>',
    mouse: '<rect x="6.6" y="3.4" width="10.8" height="17.2" rx="5.2"/><path d="M12 7v3.2"/>',
    keyboard: '<rect x="2.8" y="6.6" width="18.4" height="10.8" rx="2"/><path d="M6.4 10.2h.01M9.4 10.2h.01M12.4 10.2h.01M15.4 10.2h.01M18 10.2h.01M8 13.8h8"/>',
    speaker: '<rect x="6.4" y="3.4" width="11.2" height="17.2" rx="2.6"/><circle cx="12" cy="14.6" r="2.8"/><circle cx="12" cy="7.6" r="1.2"/>',
    router: '<rect x="3.4" y="13" width="17.2" height="6.6" rx="2"/><path d="M6.8 16.4h.01M9.8 16.4h.01"/><path d="M12 13V9.6M9.2 9.6a4 4 0 0 1 5.6 0M6.6 6.8a8 8 0 0 1 10.8 0"/>',
    cast: '<path d="M3.6 8.4V6.6a2 2 0 0 1 2-2h12.8a2 2 0 0 1 2 2v10.8a2 2 0 0 1-2 2h-5"/><path d="M3.6 12.4a5.6 5.6 0 0 1 5.6 5.6M3.6 15.8a2.2 2.2 0 0 1 2.2 2.2M3.8 19.2h.01"/>',
    desktop: '<rect x="2.8" y="4.4" width="18.4" height="11.6" rx="2.2"/><path d="M9 19.6h6M12 16v3.6"/>',
    watch: '<rect x="6.6" y="6.2" width="10.8" height="11.6" rx="3.4"/><path d="M9.4 3.4h5.2l-.6 2.8M9.4 20.6h5.2l-.6-2.8M12 9.6V12l1.8 1.2"/>',
    gamepad: '<rect x="2.8" y="7.4" width="18.4" height="9.6" rx="4.8"/><path d="M7.6 10.6v3.2M6 12.2h3.2"/><circle cx="16.4" cy="11.4" r="1"/><circle cx="18" cy="13.4" r="1"/>',
    cpu: '<rect x="6.6" y="6.6" width="10.8" height="10.8" rx="2"/><rect x="9.8" y="9.8" width="4.4" height="4.4" rx="1"/><path d="M9.4 3.4v3.2M14.6 3.4v3.2M9.4 17.4v3.2M14.6 17.4v3.2M3.4 9.4h3.2M3.4 14.6h3.2M17.4 9.4h3.2M17.4 14.6h3.2"/>',
    memory: '<rect x="3.4" y="7.4" width="17.2" height="9.2" rx="2"/><path d="M7.4 7.4v9.2M11.4 7.4v9.2M15.4 7.4v9.2M7.4 16.6v3M12 16.6v3M16.6 16.6v3"/>',

    /* ---------- 天气与自然 ---------- */
    weatherSunny: '<circle cx="12" cy="12" r="4"/><path d="M12 3.4v2.2M12 18.4v2.2M3.4 12h2.2M18.4 12h2.2M6.1 6.1l1.6 1.6M16.3 16.3l1.6 1.6M17.9 6.1l-1.6 1.6M7.7 16.3l-1.6 1.6"/>',
    weatherCloudy: '<path d="M7.4 18.6a3.8 3.8 0 0 1-.2-7.6 5.2 5.2 0 0 1 10-1 4 4 0 0 1 .6 8.6H7.4Z"/><path d="M6.6 9.2A3.6 3.6 0 0 1 4.4 5.8"/>',
    weatherRain: '<path d="M7.4 15.6a3.8 3.8 0 0 1-.2-7.6 5.2 5.2 0 0 1 10-1 4 4 0 0 1 .6 8.6H7.4Z"/><path d="m8.6 18.4-1 2.2M12.4 18.4l-1 2.2M16.2 18.4l-1 2.2"/>',
    weatherSnow: '<path d="M7.4 14.6a3.8 3.8 0 0 1-.2-7.6 5.2 5.2 0 0 1 10-1 4 4 0 0 1 .6 8.6H7.4Z"/><path d="M8.2 18.2h.01M12 18.2h.01M15.8 18.2h.01M10.1 20.6h.01M13.9 20.6h.01"/>',
    weatherWind: '<path d="M3.6 8.6h10.2a2.8 2.8 0 1 0-2.8-2.8M3.6 12.8h13.6a2.8 2.8 0 1 1-2.8 2.8M3.6 17h7.4"/>',

    /* ---------- 时间与日程 ---------- */
    timer: '<circle cx="12" cy="13.4" r="7.2"/><path d="M12 10v3.4l2.2 1.4M9.4 3.6h5.2M12 3.6v2.6"/>',
    hourglass: '<path d="M7.6 3.6h8.8M7.6 20.4h8.8"/><path d="M8.4 3.6v3.2c0 1.6 3.6 3.6 3.6 5.2s-3.6 3.6-3.6 5.2v3.2M15.6 3.6v3.2c0 1.6-3.6 3.6-3.6 5.2s3.6 3.6 3.6 5.2v3.2"/>',
    stopwatch: '<circle cx="12" cy="13.8" r="7"/><path d="M12 10.4v3.4h3M10 3.4h4M12 3.4v2.4M18.2 8.2l1.4-1.4"/>',
    calendarClock: '<rect x="3.8" y="5.6" width="16.4" height="14.8" rx="2.2"/><path d="M3.8 10.2h16.4M8.4 3.6v3.4M15.6 3.6v3.4"/><circle cx="12" cy="15.2" r="2.8"/><path d="M12 13.8v1.4l1.3.8"/>',
    calendarPlus: '<rect x="3.8" y="5.6" width="16.4" height="14.8" rx="2.2"/><path d="M3.8 10.2h16.4M8.4 3.6v3.4M15.6 3.6v3.4M12 12.8v5M9.5 15.3h5"/>',
    calendarCheck: '<rect x="3.8" y="5.6" width="16.4" height="14.8" rx="2.2"/><path d="M3.8 10.2h16.4M8.4 3.6v3.4M15.6 3.6v3.4"/><path d="m9 14.6 2.2 2.2 3.8-4"/>',

    /* ---------- 流程与版本 ---------- */
    workflow: '<rect x="3.6" y="3.8" width="6.4" height="5.2" rx="1.6"/><rect x="14" y="15" width="6.4" height="5.2" rx="1.6"/><path d="M6.8 9v4.4a2 2 0 0 0 2 2h5.2"/><path d="M17.2 15V10a2 2 0 0 0-2-2h-3.4"/>',
    gitBranch: '<circle cx="7.4" cy="5.8" r="2.2"/><circle cx="7.4" cy="18.2" r="2.2"/><circle cx="17" cy="9.4" r="2.2"/><path d="M7.4 8v8M9.6 5.8h3.2a2 2 0 0 1 2 2v1.6M17 11.6v1.8a2 2 0 0 1-2 2h-3.6"/>',
    gitMerge: '<circle cx="7.4" cy="5.8" r="2.2"/><circle cx="17" cy="5.8" r="2.2"/><circle cx="12" cy="18.2" r="2.2"/><path d="M7.4 8v1.6a3 3 0 0 0 3 3h3.2a3 3 0 0 0 3-3V8M12 14.4V16"/>',

    /* ---------- 商业与数据 ---------- */
    cash: '<rect x="2.8" y="6.4" width="18.4" height="11.2" rx="2.2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.4 9.6v4.8M17.6 9.6v4.8"/>',
    discount: '<circle cx="8.2" cy="8.2" r="2.2"/><circle cx="15.8" cy="15.8" r="2.2"/><path d="M4.6 19.4 19.4 4.6"/>',
    trendingUp: '<path d="m3.8 16.6 5.4-5.6 3.6 3.4 6.4-6.6"/><path d="M14.6 7.6h5.2v5.2"/>',
    trendingDown: '<path d="m3.8 7.4 5.4 5.6 3.6-3.4 6.4 6.6"/><path d="M14.6 16.4h5.2v-5.2"/>',
    chartBar: '<path d="M3.8 20.2h16.4"/><rect x="5.2" y="11.4" width="3.6" height="6.4" rx="1.2"/><rect x="10.2" y="6.6" width="3.6" height="11.2" rx="1.2"/><rect x="15.2" y="9" width="3.6" height="8.8" rx="1.2"/>',
    chartLine: '<path d="M3.8 3.8v16.4h16.4"/><path d="m6.6 15.4 3.6-4 3 2.6 4.6-6"/>',
    chartDonut: '<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="3.4"/><path d="M12 3.6v5M12 15.4v5M3.6 12h5M15.4 12h5"/>',
    box: '<path d="m12 3.4 8.2 4.2v8.8L12 20.6 3.8 16.4V7.6L12 3.4Z"/><path d="M3.8 7.6 12 11.8l8.2-4.2M12 11.8v8.8"/>',
    truck: '<path d="M2.8 6.4h9.6v10H2.8zM12.4 10.4h4l3 3v3h-7z"/><circle cx="7" cy="18.2" r="1.9"/><circle cx="16.8" cy="18.2" r="1.9"/>',
    store: '<path d="M3.8 9.6v9.8h16.4V9.6"/><path d="M2.8 9.6 5.4 4.4h13.2l2.6 5.2a3 3 0 0 1-5.2 1.6 3 3 0 0 1-4.8 0 3 3 0 0 1-4.8 0 3 3 0 0 1-4.6-1.6Z"/><path d="M9.6 19.4v-5.2h4.8v5.2"/>',
    cartPlus: '<circle cx="9.4" cy="19" r="1.7"/><circle cx="17.4" cy="19" r="1.7"/><path d="M2.8 3.8h2.6l2.4 10.6h10.4l2-7.4H6.4"/><path d="M12 7.4v4M10 9.4h4"/>',

    /* ---------- 场景与建筑 ---------- */
    navigation: '<path d="m12 3.4 7.4 16.8-7.4-4.2-7.4 4.2L12 3.4Z"/>',
    route: '<circle cx="6.4" cy="6.4" r="2.6"/><circle cx="17.6" cy="17.6" r="2.6"/><path d="M9 6.4h6.4a3 3 0 0 1 0 6h-6.8a3 3 0 0 0 0 6H15"/>',
    home: '<path d="m3.8 10.6 8.2-7 8.2 7"/><path d="M6.2 9.6v9.8h11.6V9.6"/><path d="M10 19.4v-5h4v5"/>',
    homePlus: '<path d="m3.8 10.6 8.2-7 8.2 7"/><path d="M6.2 9.6v9.8h11.6V9.6"/><path d="M12 12.6v4.4M9.8 14.8h4.4"/>',
    building: '<rect x="5.4" y="3.6" width="9.2" height="16.8" rx="1.6"/><path d="M14.6 9.4h4v11h-4"/><path d="M8.4 7.4h3.2M8.4 11.4h3.2M8.4 15.4h3.2"/>',
    factory: '<path d="M3.8 19.6V9.4l5 3v-3l5 3v-3l5 3v6.2z"/><path d="M2.8 19.6h18.4M7.4 16h2M13.4 16h2"/>',

    /* ---------- 沟通与通知 ---------- */
    forum: '<path d="M3.6 5.4h11.2v7.4H8.4L4.8 15.8v-3H3.6z"/><path d="M17.6 9.4h2.8v7l-2.2-1.6h-5.6a2 2 0 0 1-2-2"/>',
    phoneInTalk: '<path d="M6.6 3.8h2.8l1.6 3.8-2 1.4a11 11 0 0 0 6 6l1.4-2 3.8 1.6v2.8a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 4.6 6a2 2 0 0 1 2-2.2Z"/><path d="M15.4 4.6a4.6 4.6 0 0 1 3.8 3.8"/>',
    phoneOff: '<path d="M6.6 3.8h2.8l1.6 3.8-2 1.4a11 11 0 0 0 6 6l1.4-2 3.8 1.6v2.8a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 4.6 6a2 2 0 0 1 2-2.2Z"/><path d="M4.4 4.4 19.6 19.6"/>',
    mailOpen: '<path d="M3.8 10.4 12 4.2l8.2 6.2v8.2a1.6 1.6 0 0 1-1.6 1.6H5.4a1.6 1.6 0 0 1-1.6-1.6v-8.2Z"/><path d="m3.8 10.4 8.2 5.6 8.2-5.6"/>',
    bellOff: '<path d="M6.6 10.4a5.4 5.4 0 0 1 8.6-4.3M17.4 13v3.2l1.6 2.2H8.2"/><path d="M5.6 12.6v3.6L4 18.4h7"/><path d="M10.4 21.4a1.8 1.8 0 0 0 3.2 0"/><path d="M4 4.2 20 20.2"/>',
    bellRing: '<path d="M8 10.6a4.6 4.6 0 0 1 9.2 0v4.2l1.6 2.4H6.4l1.6-2.4v-4.2Z"/><path d="M10.6 19.6a1.8 1.8 0 0 0 3.2 0"/><path d="M4.6 7.4a7 7 0 0 1 1.8-2.8M19.4 7.4a7 7 0 0 0-1.8-2.8"/>',
    megaphone: '<path d="M3.8 10.2h3.4l9.8-4.6v12.8l-9.8-4.6H3.8z"/><path d="M7.2 13.8v3.6a1.8 1.8 0 0 0 3.6 0v-2.2M20 9.4a3.4 3.4 0 0 1 0 5.2"/>',
    at: '<circle cx="12" cy="12" r="3.6"/><path d="M15.6 8.4V13a2.8 2.8 0 0 0 5.6 0v-1a9.2 9.2 0 1 0-3.6 7.4"/>',

    /* ---------- 开发与工具 ---------- */
    terminal: '<rect x="2.8" y="4.6" width="18.4" height="14.8" rx="2.2"/><path d="m6.8 10 2.4 2.4-2.4 2.4M12.4 15.2h4.4"/>',
    braces: '<path d="M9.4 3.8c-2 0-2.4 1-2.4 2.6v2.4c0 1.6-.6 2.6-2.4 3.2 1.8.6 2.4 1.6 2.4 3.2v2.4c0 1.6.4 2.6 2.4 2.6"/><path d="M14.6 3.8c2 0 2.4 1 2.4 2.6v2.4c0 1.6.6 2.6 2.4 3.2-1.8.6-2.4 1.6-2.4 3.2v2.4c0 1.6-.4 2.6-2.4 2.6"/>',
    bug: '<path d="M8.4 9.2a3.6 3.6 0 0 1 7.2 0v5.2a3.6 3.6 0 0 1-7.2 0V9.2Z"/><path d="M8.4 11.4H4.8M19.2 11.4h-3.6M8.6 15.6l-3.2 2.6M18.6 18.2l-3.2-2.6M8.6 9.4 5.8 6.6M18.2 6.6l-2.8 2.8M12 5.6v3.6"/>',
    puzzle: '<path d="M9.6 3.8a2 2 0 0 1 4 0v1.4h2.8a1.6 1.6 0 0 1 1.6 1.6v2.8h1.4a2 2 0 0 1 0 4h-1.4V17a1.6 1.6 0 0 1-1.6 1.6h-2.8v1.4a2 2 0 0 1-4 0v-1.4H6.8A1.6 1.6 0 0 1 5.2 17v-2.8H3.8a2 2 0 0 1 0-4h1.4V6.8a1.6 1.6 0 0 1 1.6-1.6h2.8V3.8Z"/>',
    lightbulb: '<path d="M9.4 15.6a5.6 5.6 0 1 1 5.2 0v2H9.4v-2Z"/><path d="M9.8 20.6h4.4M10.4 17.6h3.2"/>',
    target: '<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1.2"/>',
    sliders: '<path d="M4 7.4h6M14 7.4h6M4 16.6h4M12 16.6h8"/><circle cx="12" cy="7.4" r="2.2"/><circle cx="10" cy="16.6" r="2.2"/>',
    ruler: '<rect x="2.6" y="8.4" width="18.8" height="7.2" rx="1.8"/><path d="M7 8.4v2.8M11 8.4v4M15 8.4v2.8M19 8.4v4"/>'
  };

  /* ========== 品牌 / 支付图标（填充，跟随 currentColor） ========== */
  /* 配 .ls-icon-brand 使用：品牌色由容器的 --pay 决定，图标本身取 currentColor */
  var BRAND = {
    qq:
      '<path fill="currentColor" stroke="none" d="M12 2.2c-3.1 0-5.1 2.3-5.1 5.2 0 .9-.3 1.5-.9 2.3C4.7 11.5 4 13.3 4 15.1c0 1 .4 1.6 1 1.6.5 0 .9-.4 1.3-1.1.4 1.6 1.2 2.9 2.3 3.7-.6.3-1 .8-1 1.2 0 .4.6.7 1.4.7.9 0 1.9-.3 3-.3s2.1.3 3 .3c.8 0 1.4-.3 1.4-.7 0-.4-.4-.9-1-1.2 1.1-.8 1.9-2.1 2.3-3.7.4.7.8 1.1 1.3 1.1.6 0 1-.6 1-1.6 0-1.8-.7-3.6-2-5.4-.6-.8-.9-1.4-.9-2.3 0-2.9-2-5.2-5.1-5.2Z"/><circle cx="9.7" cy="7.7" r=".95" fill="#fff" stroke="none"/><circle cx="14.3" cy="7.7" r=".95" fill="#fff" stroke="none"/>',
    wechat:
      '<path fill="currentColor" stroke="none" d="M9.4 3.4C5.7 3.4 2.8 5.8 2.8 8.9c0 1.8 1.1 3.3 2.7 4.3l-.7 2.2 2.5-1.3c.7.2 1.5.3 2.3.3h.5a5.4 5.4 0 0 1-.2-1.5c0-3.1 3-5.6 6.8-5.6h.7c-.7-2.3-3.2-3.9-6.4-3.9Z"/><circle cx="7.2" cy="7.5" r=".9" fill="#fff" stroke="none"/><circle cx="11.6" cy="7.5" r=".9" fill="#fff" stroke="none"/><path fill="currentColor" stroke="none" d="M17.6 8.6c-3.2 0-5.8 2.1-5.8 4.7 0 2.6 2.6 4.7 5.8 4.7.7 0 1.3-.1 1.9-.3l2.2 1.1-.7-2c1.4-.9 2.3-2.2 2.3-3.5 0-2.6-2.6-4.7-5.7-4.7Z"/><circle cx="15.6" cy="12.4" r=".75" fill="#fff" stroke="none"/><circle cx="19.4" cy="12.4" r=".75" fill="#fff" stroke="none"/>',
    /* 支付宝：蓝色圆角方底 + 白色「支」 */
    alipay:
      '<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.2" fill="currentColor" stroke="none"/><text x="12" y="14" text-anchor="middle" dominant-baseline="central" font-family="Microsoft YaHei,PingFang SC,sans-serif" font-size="13.4" font-weight="700" fill="#fff" stroke="none">支</text>',
    /* QQ 支付：蓝色方底 + 白色企鹅剪影（头+身+双翅+双脚，眼睛挖空）+ 右下角 ¥ */
    qqpay:
      '<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.2" fill="currentColor" stroke="none"/><g transform="translate(2.46 2.34) scale(.58)"><circle cx="12" cy="7.8" r="4.6" fill="#fff" stroke="none"/><ellipse cx="12" cy="15.4" rx="5" ry="4.6" fill="#fff" stroke="none"/><ellipse cx="5.9" cy="14.4" rx="1.7" ry="3.1" transform="rotate(-16 5.9 14.4)" fill="#fff" stroke="none"/><ellipse cx="18.1" cy="14.4" rx="1.7" ry="3.1" transform="rotate(16 18.1 14.4)" fill="#fff" stroke="none"/><ellipse cx="9.7" cy="19.4" rx="1.7" ry="1.1" fill="#fff" stroke="none"/><ellipse cx="14.3" cy="19.4" rx="1.7" ry="1.1" fill="#fff" stroke="none"/><circle cx="10.2" cy="7.2" r="1.2" fill="currentColor" stroke="none"/><circle cx="13.8" cy="7.2" r="1.2" fill="currentColor" stroke="none"/><circle cx="9.8" cy="6.8" r=".42" fill="#fff" stroke="none"/><circle cx="13.4" cy="6.8" r=".42" fill="#fff" stroke="none"/><path d="M11.1 9.4 12 11l.9-1.6Z" fill="currentColor" stroke="none"/></g><circle cx="18.2" cy="18.2" r="3.3" fill="#fff" stroke="currentColor" stroke-width="1.1"/><text x="18.2" y="18.5" text-anchor="middle" dominant-baseline="central" font-family="Arial,Helvetica,sans-serif" font-size="4.6" font-weight="700" fill="currentColor" stroke="none">¥</text>',
    /* 微信支付：绿色方底 + 白色双气泡（大气泡带尾在左下，小气泡带尾在右下，交界用品牌色细描边分开） */
    wechatpay:
      '<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.2" fill="currentColor" stroke="none"/><ellipse cx="9.6" cy="10.4" rx="6.4" ry="5.2" fill="#fff" stroke="currentColor" stroke-width=".9"/><path d="M5.4 14.6 3.4 18l4.8-2.2Z" fill="#fff" stroke="currentColor" stroke-width=".9" stroke-linejoin="round"/><circle cx="7.6" cy="10.1" r=".95" fill="currentColor" stroke="none"/><circle cx="11.4" cy="10.1" r=".95" fill="currentColor" stroke="none"/><ellipse cx="16.6" cy="15.6" rx="4.2" ry="3.4" fill="#fff" stroke="currentColor" stroke-width=".9"/><path d="M19.4 17.8 21.2 20.2l-3.6-1.4Z" fill="#fff" stroke="currentColor" stroke-width=".9" stroke-linejoin="round"/><circle cx="15.4" cy="15.3" r=".68" fill="currentColor" stroke="none"/><circle cx="18" cy="15.3" r=".68" fill="currentColor" stroke="none"/>',
    /* 支付宝支付：蓝色方底 + 白色「支」偏左上 + 右下角 ¥ */
    alipaypay:
      '<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.2" fill="currentColor" stroke="none"/><g transform="translate(-.4 -.5) scale(.8)"><text x="12" y="12" text-anchor="middle" dominant-baseline="central" font-family="Microsoft YaHei,PingFang SC,sans-serif" font-size="13.6" font-weight="700" fill="#fff" stroke="none">支</text></g><circle cx="18.2" cy="18.2" r="3.3" fill="#fff" stroke="currentColor" stroke-width="1.1"/><text x="18.2" y="18.5" text-anchor="middle" dominant-baseline="central" font-family="Arial,Helvetica,sans-serif" font-size="4.6" font-weight="700" fill="currentColor" stroke="none">¥</text>',
    douyin:
      '<path fill="currentColor" stroke="none" d="M13.4 2.6h2.8c.2 1.9 1.4 3.4 3.4 3.8v2.8c-1.4 0-2.6-.4-3.6-1.1v5.7c0 3.1-2.4 5.6-5.5 5.6S5 17 5 13.9c0-3 2.4-5.4 5.5-5.4.3 0 .6 0 .9.1v2.9c-.3-.1-.6-.2-.9-.2a2.6 2.6 0 1 0 2.6 2.6V2.6Z"/>',
    unionpay:
      '<rect x="2.4" y="6.4" width="19.2" height="11.2" rx="2.2" fill="currentColor" stroke="none"/><path d="M8.6 6.4 6 17.6M14 6.4l-2.6 11.2" fill="none" stroke="#fff" stroke-width="1.6"/>',
    /* Visa：深蓝卡片 + 白色 VISA 斜体字标 */
    visa:
      '<rect x="2.4" y="6.4" width="19.2" height="11.2" rx="2.2" fill="currentColor" stroke="none"/><text x="12" y="12.1" text-anchor="middle" dominant-baseline="central" font-family="Arial,Helvetica,sans-serif" font-size="6.6" font-weight="700" font-style="italic" fill="#fff" stroke="none">VISA</text>',
    /* Mastercard：官方红橙双圆（唯一用固定双色的品牌图标，两圆同心才有交叠色） */
    mastercard:
      '<circle cx="9.4" cy="12" r="5.4" fill="#eb001b" stroke="none"/><circle cx="14.6" cy="12" r="5.4" fill="#f79e1b" stroke="none"/><path d="M12 7.27a5.4 5.4 0 0 1 0 9.46 5.4 5.4 0 0 1 0-9.46Z" fill="#ff5f00" stroke="none"/>',
    paypal:
      '<path fill="currentColor" stroke="none" d="M8.4 20.4H5.6l2.6-14.2h5.2c2.6 0 4.2 1.4 3.8 3.8-.4 2.6-2.4 4-5.2 4H9.8l-.6 3.2-.8 3.2Zm2.2-8.2h1.8c1.2 0 2-.6 2.2-1.7.2-1-.4-1.6-1.6-1.6h-1.8l-.6 3.3Z"/><path fill="currentColor" stroke="none" opacity=".55" d="M14.4 19.2h-2.6l.6-3.2h2.2c2.8 0 4.8-1.4 5.2-4 .1-.5.1-1 0-1.4 1.6.5 2.5 1.8 2.2 3.8-.4 2.9-2.8 4.8-6.2 4.8Z"/>',
    applepay:
      '<path fill="currentColor" stroke="none" d="M15.4 4.4c.8-1 1.4-2.2 1.2-3.4-1.1.1-2.4.8-3.2 1.7-.7.8-1.3 2-1.1 3.2 1.2.1 2.4-.6 3.1-1.5Z"/><path fill="currentColor" stroke="none" d="M17.4 6.3c-1.8-.1-3.3 1.1-4.1 1.1-.9 0-2.1-1-3.5-1-1.8.1-3.4 1-4.3 2.5-1.9 3.2-.5 7.9 1.3 10.5.9 1.3 1.9 2.7 3.3 2.6 1.3-.1 1.8-.9 3.4-.9s2 .9 3.4.9c1.4 0 2.3-1.3 3.2-2.5.7-1 1.1-2 1.4-3.1-2.9-1.1-3.4-5.4-.6-7.1-.9-1.3-2.4-1.9-3.5-1.9Z"/>',
    googlepay:
      '<path fill="currentColor" stroke="none" d="M12.6 11.4v2.7h4.2a4.5 4.5 0 0 1-1.9 2.6l3 2.3c1.8-1.6 2.8-4 2.8-6.9 0-.7-.1-1.3-.2-1.9h-7.9Z"/><path fill="currentColor" stroke="none" opacity=".72" d="M12 22c2.4 0 4.5-.8 5.9-2.2l-3-2.3c-.8.5-1.8.9-3 .9-2.3 0-4.2-1.5-4.9-3.6l-3.1 2.4A9.8 9.8 0 0 0 12 22Z"/><path fill="currentColor" stroke="none" opacity=".5" d="M7 14.8a5.9 5.9 0 0 1 0-3.7L3.9 8.7a9.9 9.9 0 0 0 0 8.8l3.1-2.7Z"/><path fill="currentColor" stroke="none" opacity=".85" d="M12 5.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9.6 9.6 0 0 0 12 2 9.8 9.8 0 0 0 3.9 8.7L7 11.1c.7-2.1 2.6-3.6 5-3.6Z"/>',
    btc:
      '<circle cx="12" cy="12" r="9.4" fill="currentColor" stroke="none"/><path d="M10.2 6.6v10.8M8.6 6.6h3.6a2.4 2.4 0 0 1 0 4.8H8.6M8.6 11.4h4.2a2.4 2.4 0 0 1 0 4.8H8.6M11.8 5.2v1.4M13.6 5.2v1.4M11.8 17.4v1.4M13.6 17.4v1.4" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>',
    eth:
      '<path fill="currentColor" stroke="none" d="M12 2 5.8 12.4 12 16.2l6.2-3.8L12 2Z"/><path fill="currentColor" stroke="none" opacity=".68" d="M12 17.6 5.8 13.8 12 22.4l6.2-8.6-6.2 3.8Z"/>',
    usdt:
      '<circle cx="12" cy="12" r="9.4" fill="currentColor" stroke="none"/><path d="M7 8.6h10M12 8.6v8.2M9.2 11.6h5.6" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>',
    usdc:
      '<circle cx="12" cy="12" r="9.4" fill="currentColor" stroke="none"/><path d="M12 6.4v11.2" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/><path d="M14.8 9.7a3 3 0 0 0-2.8-1.4c-1.6 0-2.6.8-2.6 2s1 1.7 2.6 1.9 2.8.7 2.8 2-1.1 2-2.8 2a3.2 3.2 0 0 1-3-1.6" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>',
    doge:
      '<circle cx="12" cy="12" r="9.4" fill="currentColor" stroke="none"/><path d="M9 7.4v9.2h2.6a4.6 4.6 0 0 0 0-9.2H9ZM9 12h3.2" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
    ltc:
      '<circle cx="12" cy="12" r="9.4" fill="currentColor" stroke="none"/><path d="M13.6 6.6 10.4 12l-2 1.4M9.4 12.6 13 11l-1.2 6.4h4.6" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>',
    bnb:
      '<path fill="currentColor" stroke="none" d="m12 2.6 2.9 2.9L12 8.4 9.1 5.5 12 2.6Zm-6.2 6.2 2.9 2.9-2.9 2.9L3 11.7l2.8-2.9Zm12.4 0 2.9 2.9-2.9 2.9-2.9-2.9 2.9-2.9ZM12 8.8l3.1 3.1-3.1 3.1-3.1-3.1L12 8.8Zm0 7.4 2.9 2.9L12 22l-2.9-2.9 2.9-2.9Z"/><path fill="currentColor" stroke="none" opacity=".6" d="m5.8 15.5 2.9 2.9-2.9 2.8L3 18.4l2.8-2.9Zm12.4 0 2.9 2.9-2.9 2.8-2.9-2.8 2.9-2.9Z"/>',
    trx:
      '<circle cx="12" cy="12" r="9.4" fill="currentColor" stroke="none"/><path d="m7 7.8 9.8 1.6-4.4 7.2L7 7.8Zm0 0 5.4 8.8M7.9 11.4h6.6" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
    binance:
      '<path fill="currentColor" stroke="none" d="M12 3.6 15.4 7 12 10.4 8.6 7 12 3.6ZM6.2 9.4l3.4 3.4-3.4 3.4L2.8 12.8l3.4-3.4Zm11.6 0 3.4 3.4-3.4 3.4-3.4-3.4 3.4-3.4ZM12 9.6l2.4 2.4L12 14.4 9.6 12 12 9.6Zm0 6 3.4 3.4L12 22l-3.4-3 3.4-3.4Z"/>',
    /* --- 卡组织与小众渠道 --- */
    jcb:
      '<rect x="2.4" y="6.4" width="19.2" height="11.2" rx="2.2" fill="currentColor" stroke="none"/><text x="12" y="12.2" text-anchor="middle" dominant-baseline="central" font-family="Arial,Helvetica,sans-serif" font-size="5.4" font-weight="700" letter-spacing=".7" fill="#fff" stroke="none">JCB</text>',
    amex:
      '<rect x="2.4" y="6.4" width="19.2" height="11.2" rx="2.2" fill="currentColor" stroke="none"/><text x="12" y="12.2" text-anchor="middle" dominant-baseline="central" font-family="Arial,Helvetica,sans-serif" font-size="4.8" font-weight="700" letter-spacing=".5" fill="#fff" stroke="none">AMEX</text>',
    discover:
      '<rect x="2.4" y="6.4" width="19.2" height="11.2" rx="2.2" fill="currentColor" stroke="none"/><text x="10.2" y="12.2" text-anchor="middle" dominant-baseline="central" font-family="Arial,Helvetica,sans-serif" font-size="4.2" font-weight="700" fill="#fff" stroke="none">DISC</text><circle cx="17.8" cy="12" r="2.1" fill="#fff" stroke="none"/>',
    maestro:
      '<circle cx="9.4" cy="12" r="5.4" fill="#0099df" stroke="none"/><circle cx="14.6" cy="12" r="5.4" fill="#ed0006" stroke="none"/><path d="M12 7.27a5.4 5.4 0 0 1 0 9.46 5.4 5.4 0 0 1 0-9.46Z" fill="#5f6caf" stroke="none"/>',
    samsungpay:
      '<circle cx="12" cy="12" r="9.4" fill="currentColor" stroke="none"/><text x="12" y="12.4" text-anchor="middle" dominant-baseline="central" font-family="Arial,Helvetica,sans-serif" font-size="9.2" font-weight="700" font-style="italic" fill="#fff" stroke="none">S</text>',
    kakao:
      '<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.2" fill="currentColor" stroke="none"/><ellipse cx="12" cy="10.8" rx="6.4" ry="5.2" fill="#3c1e1e" stroke="none"/><path d="M8.6 15 6.6 18.2l4.4-1.6Z" fill="#3c1e1e" stroke="none"/>',
    linepay:
      '<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.2" fill="currentColor" stroke="none"/><text x="12" y="12.3" text-anchor="middle" dominant-baseline="central" font-family="Arial,Helvetica,sans-serif" font-size="5" font-weight="700" letter-spacing=".3" fill="#fff" stroke="none">LINE</text>',
    stripe:
      '<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="5.2" fill="currentColor" stroke="none"/><path d="M14.6 8.4a4.6 4.6 0 0 0-2.6-.8c-1.2 0-1.9.5-1.9 1.2 0 .8.9 1.1 2.3 1.6 1.9.6 3.1 1.4 3.1 3.2 0 2-1.6 3.2-4 3.2a7 7 0 0 1-3.3-.8v-2.6a5.4 5.4 0 0 0 3 1c1.2 0 1.8-.4 1.8-1.1 0-.8-.8-1.1-2.2-1.6-1.8-.6-3.2-1.4-3.2-3.3 0-1.9 1.5-3.1 3.8-3.1a6 6 0 0 1 3.2.8Z" fill="#fff" stroke="none"/>',
    /* --- 加密货币 --- */
    sol:
      '<path fill="currentColor" stroke="none" d="M7.4 5.6h12.2l-3 3.4H4.4l3-3.4Z"/><path fill="currentColor" stroke="none" opacity=".72" d="M4.4 10.3h12.2l3 3.4H7.4l-3-3.4Z"/><path fill="currentColor" stroke="none" d="M7.4 15h12.2l-3 3.4H4.4l3-3.4Z"/>',
    xrp:
      '<circle cx="12" cy="12" r="9.4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M6.6 6.6 17.4 17.4M17.4 6.6 6.6 17.4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    ada:
      '<circle cx="12" cy="12" r="9.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="2.2" fill="#fff" stroke="none"/><circle cx="12" cy="6.6" r=".95" fill="#fff" stroke="none"/><circle cx="16.7" cy="9.3" r=".95" fill="#fff" stroke="none"/><circle cx="16.7" cy="14.7" r=".95" fill="#fff" stroke="none"/><circle cx="12" cy="17.4" r=".95" fill="#fff" stroke="none"/><circle cx="7.3" cy="14.7" r=".95" fill="#fff" stroke="none"/><circle cx="7.3" cy="9.3" r=".95" fill="#fff" stroke="none"/>',
    dot:
      '<circle cx="12" cy="12" r="9.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.9" fill="#fff" stroke="none"/><circle cx="12" cy="5.9" r="1.5" fill="#fff" stroke="none"/><circle cx="17.3" cy="9" r="1.5" fill="#fff" stroke="none"/><circle cx="17.3" cy="15" r="1.5" fill="#fff" stroke="none"/><circle cx="12" cy="18.1" r="1.5" fill="#fff" stroke="none"/><circle cx="6.7" cy="15" r="1.5" fill="#fff" stroke="none"/><circle cx="6.7" cy="9" r="1.5" fill="#fff" stroke="none"/>',
    matic:
      '<path fill="currentColor" stroke="none" d="M12 2.6 20.4 7.4v9.2L12 21.4 3.6 16.6V7.4Z"/><path fill="#fff" stroke="none" d="M12 7.8 16.4 10.4v3.8L12 16.8 7.6 14.2v-3.8Z"/>',
    avax:
      '<path fill="currentColor" stroke="none" d="M13 3.6 22.6 19.8h-6.2L13 13.6l-3.4 6.2H3.4Z"/>',
    chainlink:
      '<path fill="currentColor" stroke="none" d="M12 2.4 20.6 7.2v9.6L12 21.6 3.4 16.8V7.2Z"/><path fill="#fff" stroke="none" fill-rule="evenodd" d="M12 6.4 16.9 9.2v5.6L12 17.6 7.1 14.8V9.2Zm0 2.5L9.3 10.5v3L12 15.1l2.7-1.6v-3Z"/>',
    ton:
      '<path fill="currentColor" stroke="none" d="M12 2.6 21.8 7.6 12 21.4 2.2 7.6Z"/><path d="M12 5.4v13.2M7.3 7.8h9.4" fill="none" stroke="#fff" stroke-width="1" stroke-linecap="round"/>'
  };




  /* ========== 分组元数据：图标文档页按此分组渲染并做筛选 ========== */
  var GROUPS = [
  { title: '基础与操作', names: [
      'search', 'plus', 'reduce', 'close', 'check', 'checkCircle', 'info', 'help',
      'warning', 'success', 'more', 'expand', 'shrink', 'fullscreen', 'grid', 'arrowUp',
      'arrowDown', 'arrowLeft', 'arrowRight', 'chevronUp', 'chevronDown', 'chevronLeft', 'chevronRight', 'backTop',
      'sort', 'move', 'drag', 'edit', 'pencil', 'brush', 'magic', 'copy',
      'trash', 'save', 'upload', 'download', 'exportIcon', 'importIcon', 'zoomIn', 'zoomOut',
      'transfer', 'crop'
    ] },
  { title: '界面与导航', names: [
      'dashboard', 'menu', 'list', 'app', 'layer', 'template', 'palette', 'setting',
      'tools', 'filter', 'eye', 'eyeClose', 'refresh', 'reload', 'history', 'time',
      'clock', 'alarm', 'calendar', 'bell', 'inbox', 'message', 'comment', 'chat',
      'notification', 'sticker', 'pin', 'compass', 'translate', 'external', 'print'
    ] },
  { title: '用户与权限', names: [
      'user', 'users', 'logout', 'lock', 'lockOpen', 'key', 'shield', 'safe',
      'id', 'userAdd', 'userCheck', 'userMinus', 'userCog', 'userSearch', 'accountLock', 'fingerprint',
      'face', 'shieldCheck', 'shieldWarn', 'virus', 'idCard'
    ] },
  { title: '文件与数据', names: [
      'file', 'files', 'folder', 'folderOpen', 'folderAdd', 'fold', 'archive', 'database',
      'server', 'cloud', 'chart', 'pie', 'activity', 'percentage', 'order', 'task',
      'tree', 'api', 'code', 'qrcode', 'barcode', 'image', 'picture', 'video',
      'video2', 'music', 'play', 'stop', 'filePlus', 'fileText', 'fileSearch', 'fileChart',
      'clipboard', 'clipboardCheck', 'clipboardList', 'formatBold', 'formatItalic', 'formatUnderline', 'alignLeft', 'alignCenter',
      'alignRight', 'alignJustify', 'listOrdered', 'indent', 'table'
    ] },
  { title: '通讯与电商', names: [
      'email', 'mail', 'send', 'share', 'link', 'attach', 'cart', 'gift',
      'money', 'coin', 'wallet', 'creditCard', 'receipt', 'refund', 'bank', 'tag',
      'tagAdd', 'bookmark', 'star', 'starFill', 'heart', 'fire', 'trophy', 'award',
      'flag', 'forum', 'phoneInTalk', 'phoneOff', 'mailOpen', 'bellOff', 'bellRing', 'megaphone',
      'at'
    ] },
  { title: '设备与媒体', names: [
      'monitor', 'laptop', 'tablet', 'mobile', 'phone', 'printer', 'camera', 'voice',
      'scan', 'location', 'map', 'globe', 'power', 'wifi', 'signal', 'battery',
      'playCircle', 'pause', 'skipNext', 'skipPrev', 'volumeHigh', 'volumeOff', 'playlist', 'radio',
      'headphones', 'mouse', 'keyboard', 'speaker', 'router', 'cast', 'desktop', 'watch',
      'gamepad', 'cpu', 'memory'
    ] },
  { title: '时间与流程', names: [
      'weatherSunny', 'weatherCloudy', 'weatherRain', 'weatherSnow', 'weatherWind', 'timer', 'hourglass', 'stopwatch',
      'calendarClock', 'calendarPlus', 'calendarCheck', 'workflow', 'gitBranch', 'gitMerge'
    ] },
  { title: '商业与图表', names: [
      'cash', 'discount', 'trendingUp', 'trendingDown', 'chartBar', 'chartLine', 'chartDonut', 'box',
      'truck', 'store', 'cartPlus'
    ] },
  { title: '场景与建筑', names: [
      'navigation', 'route', 'home', 'homePlus', 'building', 'factory'
    ] },
  { title: '开发与工具', names: [
      'terminal', 'braces', 'bug', 'puzzle', 'lightbulb', 'target', 'sliders', 'ruler'
    ] },
  { title: '状态与主题', names: [
      'moon', 'sun', 'lamp', 'rocket', 'briefcase', 'book', 'trophy2', 'spinner',
      'skeleton', 'ticket', 'thumbsUp'
    ] }
  ];

  window.LS_ICONS = LINE;
  window.LS_BRAND_ICONS = BRAND;
  window.LS_ICON_GROUPS = GROUPS;
})(window);
