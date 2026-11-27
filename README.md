# LunShine_Admin

基于 **Bootstrap 6.0.0-alpha.2** 的轻量后台管理模板，交互参考 [LayUI](https://layui.dev/)，工程结构参考 [光年后台](https://gitee.com/yinqi/Light-Year-Admin-Template-v5)。零构建依赖，clone 后用浏览器打开 `index.html` 即可运行。

- 版本：**V1.0.0**
- 开发公司：**厦门市集美区泠曦云网络科技有限责任公司**
- 协议：**MIT**
- 演示账号：`admin` / `lunshine`（仅前端演示，无后端校验）

## 目录结构

```
LunShine_Admin/
├── index.html              主框架（侧栏 + 顶栏 + 多标签 iframe）
├── login.html              登录页（默认：左右分栏）
├── pages/
│   ├── login-styles.html   6 套登录界面样式总览（缩略图 + 预览入口）
│   ├── login-card.html     登录 · 居中卡片
│   ├── login-immersive.html 登录 · 沉浸玻璃
│   ├── login-minimal.html  登录 · 极简下划线
│   ├── login-panel.html    登录 · 侧滑面板
│   ├── login-tabs.html     登录 · 登录 / 注册切换
│   ├── console.html        首页 / 控制台仪表盘
│   ├── components.html     组件文档总览（按分组列出 86 个组件）
│   ├── doc-*.html          每个组件一个独立页面（doc-button.html 等，共 86 个）
│   ├── table.html          列表页（筛选、批量操作、分页、dialog）
│   ├── form.html           表单页（分组表单、开关、校验）
│   ├── profile.html        个人中心
│   └── error-404.html      异常页
├── assets/
│   ├── css/lunshine.css    主题变量 + 框架样式
│   ├── js/lunshine.js      菜单 / 标签页 / 主题 / 调色盘 / 加载态 / 提示
│   ├── js/docs.js          组件清单、总览索引、上一个 / 下一个
│   ├── js/icons.js         图标库：257 个线性图标 + 38 个支付 / 加密货币品牌图标
│   ├── img/favicon.svg
│   └── vendor/bootstrap/   本地化的 Bootstrap 6 产物
│       ├── bootstrap.min.css
│       ├── bootstrap.bundle.min.js   经典脚本，挂 window.bootstrap
│       └── bootstrap.esm.min.js      ESM 版，需配 type="module"
├── LICENSE
└── README.md
```

## 快速开始

直接双击 `index.html`，或用任意静态服务器（推荐，避免部分浏览器对 file:// 的限制）：

```bash
python -m http.server 8080
```

然后访问 `http://127.0.0.1:8080/index.html`。

## 核心特性

- **多标签页**：内容页以 iframe 承载，标签可关闭、批量关闭，刷新只作用于当前标签。
- **默认简约白皮肤**：白色侧栏 + 浅灰画布，另有暗色主题。切换写在 `<html data-bs-theme>`，自动 `postMessage` 同步到所有内嵌页面，刷新后保持（localStorage）。
- **主题调色盘（全局）**：顶栏取色器提供 12 个预设色与自定义 HEX，选一个主色即派生 15 个主题变量（悬停、浅底、边框、焦点环、按钮前景），明暗两套同时生成并同步到内嵌页。面板里的「侧栏与顶栏跟随主题色」开关打开时，侧栏与顶栏会按同一主色派生整套外壳变量（背景、文字、选中条、Logo、顶栏底与边框），关闭则回到简约白中性皮肤——两个维度（明暗 / 染色）互相独立，各自持久化。
- **侧栏内置组件文档入口**：除「首页」外，侧栏全部是组件文档入口——一级 `组件总览`，下挂「基础 / 布局与响应式 / 实用程序 / 通用 / 数据展示 / 表单 / 导航 / 浮层 / 反馈 / 支付与品牌 / 主题与接口」十一个分组，分组内是具体组件，共三级。每个组件是一个独立页面（`pages/doc-*.html`），可单独访问、可刷新、可收藏。
- **组件文档（86 页）**：`components.html` 是总览索引，按同一套分组列出全部组件；每个组件页给预览、类名与函数名清单、可复制代码，以及跨分组的「上一个 / 下一个」。每页固定七段：功能说明、何时使用 / 何时不用、API 表、响应式行为、可访问性、常见问题。清单与翻页顺序集中在 `assets/js/docs.js` 的 `GROUPS` 里，一处改动全站生效。
- **布局与实用程序**：`布局与响应式` 覆盖断点前缀（`md:col-6`）、容器、`.grid` 与 `.row` 两套栅格、沟槽、display、flex、间距、尺寸、定位与层叠、溢出、垂直对齐、可见性、比例、浮动（v6 用 `.d-flow-root` 替代已移除的 `.clearfix`）；`实用程序` 覆盖背景、边框、阴影、不透明度、文本工具、彩色链接、文本截断、延伸链接、交互（`.hover-lift` / `.focus-ring`）、图片与图注。这些页的示例由 `lunshine.css` 末尾的 `.ls-util-*`、`.ls-callout`、`.ls-scroller`、`.ls-spy` 一组演示样式支撑。
- **侧栏折叠**：桌面端折叠为图标栏，移动端自动切换为抽屉 + 遮罩。
- **图标零依赖**：`icons.js` 中的 SVG symbol 由脚本注入为 sprite，用 `<svg class="ls-icon"><use href="#ls-i-xxx"></use></svg>` 引用。共 257 个 24×24 线性图标（按 11 个功能分类，见 `LS_ICON_GROUPS`），另有 38 个品牌图标，分三类：
  - **钱包与社交**：QQ、微信、支付宝
  - **支付渠道**：QQ 支付、微信支付、支付宝支付、银联、Visa、Mastercard、Maestro、JCB、American Express、Discover、PayPal、Apple Pay、Google Pay、Samsung Pay、Kakao Pay、LINE Pay、Stripe、抖音支付
  - **加密货币**：BTC、ETH、USDT、USDC、DOGE、LTC、BNB、TRX、SOL、XRP、ADA、DOT、MATIC、AVAX、Chainlink、TON、Binance

  品牌图标用 `<svg class="ls-icon ls-icon-brand">` 引用，颜色由容器上的 `--pay` 决定。`data-pay` 品牌色表现在写成全局属性选择器（`[data-pay="wechat"] { --pay: #07c160; }`），所以图标墙、行内胶囊、表格单元格都能直接用。近黑的官方色在暗色主题下会自动转浅（Apple Pay、抖音支付、XRP），避免图形融进深底。
- **图标总览**：`组件文档 → 基础 → 图标` 按 11 个功能分类 + 品牌组渲染，带搜索框与分类筛选，单击图标复制引用代码（品牌图标自动带 `ls-icon-brand`）。分类数据在 `icons.js` 的 `LS_ICON_GROUPS`，新加图标时把名字补进对应组即可，数量由脚本实时统计。
- **CSS 变量驱动**：所有颜色取自 `--ls-*` 与 `--bs-primary-*`，调色盘只在运行时覆盖这一层变量。
- **加载态**：`LS.setLoading(target, loading, options)` 一套接口覆盖两种形态——遮罩 spinner（二次刷新）与骨架屏（`< 576px` 首屏）。容器锁 `min-height`、按钮锁宽度并把 spinner 居中覆盖，加载前后零布局跳动；`aria-busy` + `role="status"` 播报 + `inert` 隔离，读屏可感知。详见侧栏 `通用 → 加载态`。
- **评分**：`.ls-rate` + `data-ls-rate`，点击 / 键盘（`←/→`、`Home/End`、数字键、`Delete`）都能改分，再点当前分值清零（`data-ls-rate-clear="off"` 可关）；`aria-checked` 只落在选中那颗，roving tabindex 让 Tab 只停在当前分值，`aria-live` 文本播报变化。只读统计用 `.ls-rate-static` + `data-value="4.3"`，每颗星按 `--fill` 裁剪，支持小数。函数：`LS.initRate / getRate / setRate / renderRateStatic`，事件 `ls:rate`。
- **日期与时间选择**：日期用原生 `input[type=date]`，时间用 `input[type=time]`；区间容器 `data-ls-daterange` 会自动互绑 `min` / `max` 并纠正「结束早于开始」，`data-ls-range="today|7d|30d|month|year"` 提供快捷区间；`data-ls-timepicker` + `data-step` 提供常用时间面板（`Esc` 关闭、点外部关闭、`aria-expanded` 同步）。函数：`LS.initDateRange / initTimePicker / initComponents`，事件 `ls:daterange` / `ls:time`。不引第三方日期库。
- **示例界面**：侧栏末尾「示例界面」分组集中放两类非组件页——「登录界面」（样式总览 + 6 套版式）与「异常页」。它们与组件文档分开，避免混在 `doc-*` 列表里。
- **登录界面 6 套版式**：`login.html`（左右分栏）＋ `pages/login-card|immersive|minimal|panel|tabs.html`，总览在 `pages/login-styles.html`。全部只引用主题变量，换主色、切明暗自动跟随；共用 `.ls-auth-*` 样式（`lunshine.css` 第 5b 节），各版式只换容器类名。交互统一由 `initAuth()` 事件委托处理：密码显隐（`data-ls-peek`）、登录/注册 tab（`data-ls-auth-tab` + `aria-controls`）、第三方登录占位提示（`data-ls-social`）。每个页面右上角有主题与样式切换按钮。登录页 `<body>` 带 `ls-auth-page` 类，会跳过侧栏顶栏染色，避免画布被带偏。
- **移动端适配**：断点沿用 Bootstrap（`<576` / `576–767` / `768–991` / `≥992`）；触屏下按钮与菜单项最小 44px 命中区、无 hover 设备去掉悬停位移、`env(safe-area-inset-*)` 适配刘海屏与手势条、`100dvh` 处理软键盘。375px 视口无横向滚动，宽内容只在 `.ls-table-wrap` / `.ls-doc-code` 内部滚动。侧滑面板版登录页在 `≤991` 收起左侧视觉墙，只留表单面板。

## JavaScript API

全部挂在全局 `window.LS`：

| 函数 | 说明 |
| --- | --- |
| `LS.notify(message, type)` | 顶部轻提示，`type` 取 `success` / `warning` / `danger` / `info` |
| `LS.setTheme(theme, broadcast)` | `light` / `dark`，`broadcast` 默认 true，同步内嵌页 |
| `LS.toggleTheme()` | 当前主题取反并广播 |
| `LS.setAccent(hex, broadcast)` | 换主色并派生整套主题变量，非法色值返回 false |
| `LS.getAccent()` | 返回当前主色 `#rrggbb` |
| `LS.setTint(on, broadcast)` | 侧栏与顶栏染色开关，返回当前状态 |
| `LS.getTint()` | 返回染色是否开启（默认 `true`） |
| `LS.ACCENT_PRESETS` | 调色盘预设色数组 |
| `LS.openTab(title, url)` | 在框架里打开标签页（内容页调用会自动转给父框架） |
| `LS.notifyCard({ title, text, type, duration })` | 右上角通知提醒，返回 DOM 节点，可手动关闭 |
| `LS.setLoading(target, loading, options)` | 加载态开关，`options` 为 `{ text, delay, focusTarget }`；`text` 默认 `'加载中'`、`delay` 默认 `120`；命中 `.btn-*` 自动走按钮模式 |
| `LS.announce(text)` | 写入 `role="status"` 隐藏区域，供自定义场景播报 |
| `LS.initRate(el)` | 初始化评分，返回 `true` / `false`；点击、键盘、清空都在这一步挂上 |
| `LS.getRate(el)` | 返回评分当前分值（数字） |
| `LS.setRate(el, value, { silent })` | 设值并派发 `ls:rate`，`silent: true` 时只改不派发 |
| `LS.renderRateStatic(el, value)` | 渲染小数只读星，返回裁剪到 `0..星数` 的值 |
| `LS.initDateRange(el)` | 初始化日期区间：两端互绑 `min` / `max`、快捷区间写值、派发 `ls:daterange` |
| `LS.initTimePicker(el)` | 初始化时间面板，`data-step` 决定步长（默认 30 分钟），派发 `ls:time` |
| `LS.initComponents(scope)` | 初始化 `scope` 内全部评分 / 区间 / 时间面板，默认 `document`；动态插入节点后再调一次即可 |

状态持久化在 `localStorage`：`ls-theme`、`ls-accent`、`ls-tint`、`ls-sidebar-collapsed`。

## Bootstrap 6 使用说明

v6 alpha 与 v5 的类名差异较大，本项目按官方 v6 文档编写，替换自己代码时注意：

| 场景 | v5 写法 | v6 写法（本项目） |
| --- | --- | --- |
| 按钮 | `btn btn-primary` | `btn-solid theme-primary` |
| 下拉菜单 | `dropdown-menu` | `.menu` + `data-bs-toggle="menu"` |
| 弹窗 | `modal` | `<dialog class="dialog">` + `data-bs-toggle="dialog"` |
| 抽屉 | `offcanvas` | `<dialog class="drawer">` + `data-bs-toggle="drawer"` |
| 复选框 / 单选 | `form-check-input` | `check` / `radio`，配 `.form-field` |
| 下拉选择框 | `form-select` | `form-control`（原生 `<select>`） |
| 文字颜色 | `text-muted` | `fg-3` / `fg-muted` |
| 响应式 | `col-md-6` | `md:col-6` |

## 二次开发

1. 新增菜单：在 `index.html` 的 `.ls-menu` 中追加 `a.ls-menu-item`，填 `data-url`、`data-title`。带子项的父项加 `ls-menu-parent` 与 `data-ls-submenu`，紧跟其后的 `.ls-menu-sub` 就是它的子菜单；三级同理，在 `.ls-menu-sub` 里再放一对父项 + 子菜单。
2. 新增组件文档页：复制任意 `pages/doc-*.html`，改 `body` 上的 `data-doc="slug"`，然后在 `assets/js/docs.js` 的 `GROUPS` 里对应分组加一条 `{ slug, title }`，再到 `index.html` 侧栏对应分组里加一个 `a.ls-menu-item[data-url="pages/doc-{slug}.html"]`。总览索引与上一个 / 下一个会自动补上，不要手写。
3. 新增页面：在 `pages/` 下建 HTML，复用 `lunshine.css`；页面里可通过 `data-ls-open-tab` 打开新标签、`LS.notify()` 弹提示。
4. 换主题色：生产环境只改 `assets/css/lunshine.css` 顶部的 `--ls-brand` 一处即可——`--bs-primary-*` 已经全部指向它（`var(--ls-brand)` 与 `color-mix`），不要再写一套独立色值，否则会出现「改了主题色但按钮还是旧色」。运行时换色直接 `LS.setAccent('#3b82f6')`，或在顶栏调色盘里选色。
5. 查组件用法：侧栏 `通用 → 按钮` 这样点到具体组件，代码块可直接复制，底部是类名 / 函数名清单与「上一个 / 下一个」。
6. 给组件加加载态：容器用 `LS.setLoading(el, true, { text: '同步中', delay: 160 })`，请求结束传 `false`；按钮直接传按钮元素，会自动禁用、居中显示 spinner 并锁宽。首屏没有数据时用 `.ls-skeleton` / `.ls-skeleton-row` 骨架，不要用空容器开遮罩——空容器锁出来的高度是 0，数据到达时会跳。
7. 给侧栏 / 顶栏染色：`LS.setTint(true)` 会把外壳变量也按主色派生；不想让外壳跟随就传 `false`，回到 `:root` 里的中性色。染色只在 `html[data-ls-tint="on"]` 下生效，所以改中性皮肤直接改 `lunshine.css` 的 `:root` 与 `[data-bs-theme="dark"]` 即可，不会和染色打架。
8. 加品牌 / 支付图标：在 `assets/js/icons.js` 的 `LS_BRAND_ICONS` 里加一条 24×24 填充路径（用 `fill="currentColor" stroke="none"`），然后 `<svg class="ls-icon ls-icon-brand"><use href="#ls-i-名字"></use></svg>`；想指定品牌色就在任意祖先上加 `data-pay="名字"`（色值在 `lunshine.css` 的 `[data-pay=…]` 段，全局选择器，不再限定 `.ls-pay-item`）。字标类图标（Visa、支付宝的「支」）用 SVG `<text>` 渲染，需注意字体回落，见下方常见问题。
9. 升级 Bootstrap：替换 `assets/vendor/bootstrap/` 下的文件。**注意发行包里的 `bootstrap.bundle.min.js` 是 ESM 版（末尾有 `export{...}`），用经典 `<script src>` 引入会直接语法报错、整段不执行**，表现是 `window.bootstrap` 为 undefined，`data-bs-toggle`（tab / dialog / drawer / menu）全部失灵。本项目已把它包成 IIFE 并挂 `window.bootstrap`，ESM 原件另存为 `bootstrap.esm.min.js`；升级时按同样方式处理，或改用 `<script type="module">` 引 ESM 版。
10. 接评分：容器写 `<div class="ls-rate" data-ls-rate data-value="3">`，里面每颗星是一个 `<button role="radio" aria-label="N 星">`，星数由按钮数量决定；要进表单就在容器里放 `<input type="hidden" name="score">`，脚本会自动同步值。只读展示改用 `<span class="ls-rate-static" data-value="4.3"></span>`，不要拿交互容器假装只读。取值用 `LS.getRate(el)` 或监听 `ls:rate`。
11. 接日期与时间：区间写 `<div data-ls-daterange>` 包两个 `input[type=date]`（可加 `data-ls-date-start` / `-end` 指定），快捷项写 `data-ls-range="7d"`；时间写 `<div data-ls-timepicker data-step="15">` 包 `input[type=time]` 与开关按钮 `data-ls-time-toggle`。**动态插入的节点**要再调一次 `LS.initComponents(容器)`，否则点击没反应。

### 按钮颜色不对怎么排查

按这个顺序看，基本三步内能定位：

1. **改的是不是同一处变量**：v6 的 `.btn-solid.theme-primary` 不读 `--ls-brand`，只读 `--bs-primary-*`（链路是 `.theme-primary` → `--bs-theme-base/fg/bg`）。所以只改 `--ls-brand` 而 `--bs-primary-base` 还留着旧的硬编码紫色，按钮就不会变。本项目已把 `--bs-primary-*` 全部改成引用 `--ls-brand`，改主色只需改一处。
2. **调色盘是否覆盖着**：`LS.setAccent()` 会把派生变量写进 `document.head` 的 `#ls-accent-style`，它在 `lunshine.css` 之后加载，优先级更高；同时值存在 `localStorage.ls-accent`。出现「怎么改 CSS 都没反应」，先在控制台执行 `localStorage.removeItem('ls-accent')` 再刷新。
3. **是不是缓存**：`lunshine.css` 与 `bootstrap.min.css` 都带 `?v=` 版本号，改样式后必须同步升版本号，否则浏览器会继续用旧文件。可以先把 `?v=` 临时去掉，访问一次后再加回来确认。
4. **确认实际生效值**：在按钮上右键「检查」，看 Computed 里的 `background-color`；如果它等于 `--bs-primary-base` 的旧值，就是变量问题；如果显示 `var()` 未解析，说明变量名写错或没定义在能继承到的祖先上。

### 换主题色后侧栏颜色不对

侧栏与顶栏有两条路径，先分清你想要哪种：

1. **染色开启（默认）**：外壳变量由 `tintVars()` 按主色派生，写在 `#ls-accent-style` 的 `[data-ls-tint="on"]` 段里。若换了主色但侧栏没变，先看 `html` 上有没有 `data-ls-tint="on"`，再看 `localStorage.ls-tint` 是不是 `off`。
2. **染色关闭**：外壳回到 `lunshine.css` 里 `:root` / `[data-bs-theme="dark"]` 的中性变量（`--ls-sidebar-*`、`--ls-nav-active-*`、`--ls-logo-*` 等），此时换主色只应影响按钮、链接、徽章、进度条、标签页选中态、表格悬浮与焦点环。

如果染色关闭后侧栏仍跟着变，说明 `lunshine.css` 的侧栏段里混进了 `--ls-brand-*`：在 `.ls-sidebar` 到 `.ls-sidebar-foot` 之间搜索 `--ls-brand`，命中就是漏改，换成对应的中性变量。

### 品牌图标看不清或不显示

1. **图形太小看不清**：`.ls-pay-item .ls-icon` 固定 26px、行内胶囊里是 15px。图标是按 24 栅格画的，字标类（Visa、JCB、AMEX、Stripe）在 15px 下会糊，行内场景建议只用几何辨识度高的图标（微信、支付宝、银联），或把胶囊图标提到 18px。
2. **暗色下看不见**：Apple Pay、抖音支付、XRP 的官方色接近黑色，深底上会融掉。`lunshine.css` 里已用 `[data-bs-theme="dark"] [data-pay="…"]` 把它们转成浅中性色；加新图标时如果官方色也很深，记得补一条。
3. **「支」「VISA」显示成别的字形**：这类字标用 SVG `<text>` 渲染，依赖 `Microsoft YaHei` / `PingFang SC` / `Arial`。部署环境缺字体时「支」会回落到其它中文字体（VISA 不受影响）。要彻底摆脱字体依赖，只能把字形转成 path。
4. **`data-pay` 没上色**：`--pay` 由属性选择器写在元素自身，只对**该元素及其后代**生效；把 `data-pay` 加在图标上而不是容器上，图标自身能取到颜色，但容器里的其它元素取不到。

## 开源协议

本项目采用 **MIT License**，详见 [LICENSE](LICENSE)。

版权与著作权人：**厦门市集美区泠曦云网络科技有限责任公司**（Xiamen Jimei District Lingxi Cloud Network Technology Co., Ltd.）。

选择 MIT 的理由：后台模板的典型使用场景是嵌入商业项目（SaaS 后台、企业内部系统、外包交付），MIT 只要求保留版权声明，不限制商业使用、修改与再分发，也不要求衍生作品开源，接受度最高。

如果你希望衍生作品也必须开源（例如做成竞品模板分发时强制回馈），可改用 GPL-3.0；如果需要专利授权条款与商标保护，可考虑 Apache-2.0。这两者都比 MIT 更严格，会显著降低企业采用意愿，后台模板一般不建议。

注意：`assets/vendor/bootstrap/` 中的 Bootstrap 本身也是 MIT 协议，其版权归 Bootstrap 作者所有，请勿删除其中的许可注释。

如果你希望衍生作品也必须开源（例如做成竞品模板分发时强制回馈），可改用 GPL-3.0；如果需要专利授权条款与商标保护，可考虑 Apache-2.0。这两者都比 MIT 更严格，会显著降低企业采用意愿，后台模板一般不建议。

注意：`assets/vendor/bootstrap/` 中的 Bootstrap 本身也是 MIT 协议，其版权归 Bootstrap 作者所有，请勿删除其中的许可注释。

## 浏览器支持

Chrome / Edge / Firefox / Safari 最新版本。依赖原生 `<dialog>`、CSS `light-dark()`、`color-mix()`、容器查询等特性，不支持 IE 与旧版浏览器。

断点与移动端：

| 断点 | 布局 |
| --- | --- |
| `<576px` | 侧栏为抽屉、文档页面包屑换行、翻页纵向堆叠、并列按钮换行 |
| `576–767px` | 同上，内容留白加大，表格保留横向滚动 |
| `768–991px` | 侧栏仍为抽屉，文档双列内容合并单列 |
| `≥992px` | 侧栏常驻并可折叠为图标栏，文档内容按原宽度呈现 |

触屏相关规则写在 `@media (pointer: coarse)` 与 `(hover: none)`：按钮 / 菜单项命中区 ≥44px、去掉仅靠 hover 的交互反馈。加载态在 `prefers-reduced-motion: reduce` 下停止旋转与流光，保留静态占位与文案。
