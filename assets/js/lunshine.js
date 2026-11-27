/*!
 * LunShine_Admin v1.0.0
 * 后台框架交互：侧栏折叠、多标签、主题切换、图标注入、轻提示、评分、日期与时间选择
 * 基于 Bootstrap 6.0.0-alpha.2
 * 开发公司：厦门市集美区泠曦云网络科技有限责任公司
 * Licensed under the MIT License
 */
(function (window, document) {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var KEY_THEME = 'ls-theme';
  var KEY_SIDEBAR = 'ls-sidebar-collapsed';
  var KEY_ACCENT = 'ls-accent';
  var KEY_TINT = 'ls-tint';
  var ACCENT_DEFAULT = '#2563eb';
  var TOAST_ICONS = { success: 'check', danger: 'warning', warning: 'warning', info: 'bell' };

  /* 调色盘预设：与主题派生色配合，都保证浅色底与深色底上的可读性 */
  var ACCENT_PRESETS = [
    '#2563eb', '#3b82f6', '#0ea5e9', '#14b8a6',
    '#10b981', '#eab308', '#f97316', '#ef4444',
    '#ec4899', '#a855f7', '#5b5bd6', '#475569'
  ];

  var LS = (window.LS = window.LS || {});

  function readStore(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function writeStore(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* 隐私模式下不可用，忽略 */
    }
  }

  function currentTheme() {
    return document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light';
  }

  function injectSprite() {
    if (document.getElementById('ls-sprite') || !window.LS_ICONS) return;
    var sprite = document.createElementNS(SVG_NS, 'svg');
    sprite.id = 'ls-sprite';
    sprite.setAttribute('class', 'ls-sprite');
    sprite.setAttribute('aria-hidden', 'true');

    var all = Object.assign({}, window.LS_ICONS, window.LS_BRAND_ICONS || {});
    Object.keys(all).forEach(function (name) {
      var symbol = document.createElementNS(SVG_NS, 'symbol');
      symbol.id = 'ls-i-' + name;
      symbol.setAttribute('viewBox', '0 0 24 24');
      symbol.innerHTML = all[name];
      sprite.appendChild(symbol);
    });
    document.body.insertBefore(sprite, document.body.firstChild);
  }

  /* 品牌图标是填充图形，走这条：<svg class="ls-icon ls-icon-brand"><use href="#ls-i-wechat"></use></svg> */
  function initTooltips() {
    var Bootstrap = window.bootstrap;
    if (!Bootstrap || !Bootstrap.Tooltip) return;
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) {
      if (el.dataset.lsTipReady) return;
      el.dataset.lsTipReady = '1';
      new Bootstrap.Tooltip(el);
    });
  }

  function syncThemeButtons(theme) {
    document.querySelectorAll('[data-ls-theme-toggle] use').forEach(function (use) {
      use.setAttribute('href', theme === 'dark' ? '#ls-i-sun' : '#ls-i-moon');
    });
  }

  function setTheme(theme, broadcast) {
    document.documentElement.setAttribute('data-bs-theme', theme);
    writeStore(KEY_THEME, theme);
    syncThemeButtons(theme);
    if (broadcast) {
      document.querySelectorAll('.ls-frame').forEach(function (frame) {
        if (frame.contentWindow) {
          frame.contentWindow.postMessage({ type: 'ls:theme', theme: theme }, '*');
        }
      });
    }
  }

  function toggleTheme() {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    setTheme(next, true);
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'ls:theme', theme: next }, '*');
    }
  }

  LS.setTheme = setTheme;
  LS.toggleTheme = toggleTheme;

  /* ================= 主题调色盘 ================= */
  /* 只认 #rgb / #rrggbb，非法输入返回 null */
  function normalizeHex(input) {
    if (!input) return null;
    var hex = String(input).trim().replace(/^#/, '');
    if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    return /^[0-9a-f]{6}$/i.test(hex) ? '#' + hex.toLowerCase() : null;
  }

  function toRgb(hex) {
    var value = parseInt(normalizeHex(hex).slice(1), 16);
    return { r: (value >> 16) & 255, g: (value >> 8) & 255, b: value & 255 };
  }

  function toHex(r, g, b) {
    return (
      '#' +
      [r, g, b]
        .map(function (channel) {
          var part = Math.max(0, Math.min(255, Math.round(channel))).toString(16);
          return part.length === 1 ? '0' + part : part;
        })
        .join('')
    );
  }

  /* weight 是 target 的占比：0 = 原色，1 = target */
  function mix(hex, target, weight) {
    var from = toRgb(hex);
    var to = toRgb(target);
    return toHex(
      from.r + (to.r - from.r) * weight,
      from.g + (to.g - from.g) * weight,
      from.b + (to.b - from.b) * weight
    );
  }

  function rgba(hex, alpha) {
    var color = toRgb(hex);
    return 'rgba(' + color.r + ', ' + color.g + ', ' + color.b + ', ' + alpha + ')';
  }

  /* 决定按钮上压白字还是深字 */
  function luminance(hex) {
    var color = toRgb(hex);
    var channels = [color.r, color.g, color.b].map(function (channel) {
      var value = channel / 255;
      return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  /* 由一个主色派生全部主题变量，浅色与深色各一套 */
  function accentVars(base, dark) {
    var white = '#ffffff';
    var ink = '#1f2430';
    var surface = dark ? '#1c1e3a' : white;
    var brand = dark ? mix(base, white, 0.38) : base;
    var deep = dark ? base : mix(base, ink, 0.3);

    return {
      '--ls-brand': brand,
      '--ls-brand-hover': dark ? mix(base, white, 0.5) : mix(base, ink, 0.16),
      '--ls-brand-deep': deep,
      '--ls-brand-weak': dark ? mix(base, surface, 0.86) : mix(base, white, 0.9),
      '--ls-brand-ring': rgba(brand, dark ? 0.35 : 0.28),
      '--ls-brand-grad':
        'linear-gradient(140deg, ' + mix(base, white, dark ? 0.42 : 0.28) + ', ' + deep + ')',
      '--bs-primary-base': base,
      '--bs-primary-bg': base,
      '--bs-primary-fg': dark ? mix(base, white, 0.42) : mix(base, ink, 0.08),
      '--bs-primary-fg-emphasis': dark ? mix(base, white, 0.58) : mix(base, ink, 0.3),
      '--bs-primary-bg-subtle': dark ? mix(base, surface, 0.82) : mix(base, white, 0.9),
      '--bs-primary-bg-muted': dark ? mix(base, surface, 0.72) : mix(base, white, 0.84),
      '--bs-primary-border': dark ? mix(base, surface, 0.5) : mix(base, white, 0.68),
      '--bs-primary-focus-ring': rgba(brand, dark ? 0.35 : 0.3),
      '--bs-primary-contrast': luminance(base) > 0.62 ? ink : white
    };
  }

  /* 侧栏与顶栏染色：与主色同源派生，只在 <html data-ls-tint="on"> 时生效 */
  function tintVars(base, dark) {
    if (dark) {
      var shell = mix(base, '#0b1020', 0.74);
      return {
        '--ls-sidebar-bg':
          'linear-gradient(178deg, ' +
          mix(base, '#0b1020', 0.58) +
          ' 0%, ' +
          shell +
          ' 52%, ' +
          mix(base, '#080a18', 0.84) +
          ' 100%)',
        '--ls-sidebar-fg': mix(base, '#ffffff', 0.68),
        '--ls-sidebar-fg-dim': mix(base, '#ffffff', 0.42),
        '--ls-sidebar-strong': '#ffffff',
        '--ls-sidebar-active-bg': rgba(base, 0.24),
        '--ls-sidebar-hover-bg': rgba(base, 0.14),
        '--ls-sidebar-line': rgba(base, 0.2),
        '--ls-sidebar-border': 'transparent',
        '--ls-nav-active-fg': '#ffffff',
        '--ls-nav-active-bar': mix(base, '#ffffff', 0.62),
        '--ls-nav-badge-bg': rgba(base, 0.26),
        '--ls-nav-badge-fg': mix(base, '#ffffff', 0.8),
        '--ls-logo-grad':
          'linear-gradient(140deg, ' + mix(base, '#ffffff', 0.2) + ', ' + mix(base, '#0b1020', 0.52) + ')',
        '--ls-logo-ring': rgba(base, 0.5),
        '--ls-header-bg': mix(base, '#12142a', 0.9),
        '--ls-border': mix(base, '#12142a', 0.76),
        '--ls-page-bg': mix(base, '#0e1024', 0.94)
      };
    }

    return {
      '--ls-sidebar-bg': mix(base, '#ffffff', 0.88),
      '--ls-sidebar-fg': mix(base, '#1f2430', 0.46),
      '--ls-sidebar-fg-dim': mix(base, '#1f2430', 0.28),
      '--ls-sidebar-strong': mix(base, '#1f2430', 0.7),
      '--ls-sidebar-active-bg': rgba(base, 0.22),
      '--ls-sidebar-hover-bg': rgba(base, 0.13),
      '--ls-sidebar-line': rgba(base, 0.22),
      '--ls-sidebar-border': rgba(base, 0.3),
      '--ls-nav-active-fg': mix(base, '#1f2430', 0.74),
      '--ls-nav-active-bar': mix(base, '#1f2430', 0.12),
      '--ls-nav-badge-bg': rgba(base, 0.2),
      '--ls-nav-badge-fg': mix(base, '#1f2430', 0.6),
      '--ls-logo-grad':
        'linear-gradient(140deg, ' + mix(base, '#ffffff', 0.24) + ', ' + mix(base, '#1f2430', 0.36) + ')',
      '--ls-logo-ring': rgba(base, 0.4),
      '--ls-header-bg': mix(base, '#ffffff', 0.93),
      '--ls-border': mix(base, '#ffffff', 0.82),
      '--ls-page-bg': mix(base, '#ffffff', 0.965)
    };
  }

  function declaration(vars) {
    return Object.keys(vars)
      .map(function (name) {
        return name + ':' + vars[name];
      })
      .join(';');
  }

  function accentCss(base) {
    return (
      ':root{' +
      declaration(accentVars(base, false)) +
      '}[data-bs-theme="dark"]{' +
      declaration(accentVars(base, true)) +
      '}' +
      /* 染色态与中性态共用同一份样式表，切开关只改 html 属性，不重建样式 */
      '[data-ls-tint="on"]{' +
      declaration(tintVars(base, false)) +
      '}[data-ls-tint="on"][data-bs-theme="dark"]{' +
      declaration(tintVars(base, true)) +
      '}'
    );
  }

  function syncAccentControls(hex) {
    document.querySelectorAll('.ls-swatch[data-accent]').forEach(function (swatch) {
      swatch.classList.toggle('active', normalizeHex(swatch.dataset.accent) === hex);
    });
    document.querySelectorAll('[data-ls-accent-picker]').forEach(function (input) {
      input.value = hex;
    });
    document.querySelectorAll('[data-ls-accent-input]').forEach(function (input) {
      input.value = hex.toUpperCase();
    });
  }

  function applyAccent(accent, broadcast) {
    var hex = normalizeHex(accent);
    if (!hex) return false;

    var style = document.getElementById('ls-accent-style');
    if (!style) {
      style = document.createElement('style');
      style.id = 'ls-accent-style';
      document.head.appendChild(style);
    }
    style.textContent = accentCss(hex);
    writeStore(KEY_ACCENT, hex);
    syncAccentControls(hex);

    if (broadcast) {
      document.querySelectorAll('.ls-frame').forEach(function (frame) {
        if (frame.contentWindow) {
          frame.contentWindow.postMessage({ type: 'ls:accent', accent: hex }, '*');
        }
      });
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'ls:accent', accent: hex }, '*');
      }
    }
    return true;
  }

  function currentAccent() {
    return normalizeHex(readStore(KEY_ACCENT)) || ACCENT_DEFAULT;
  }

  /* ================= 侧栏 / 顶栏染色开关 ================= */
  function tintEnabled() {
    return readStore(KEY_TINT) !== 'off';
  }

  function syncTintControls(on) {
    document.querySelectorAll('[data-ls-tint-switch]').forEach(function (input) {
      input.checked = on;
    });
  }

  function applyTint(on, broadcast) {
    var value = on ? 'on' : 'off';
    document.documentElement.setAttribute('data-ls-tint', value);
    writeStore(KEY_TINT, value);
    syncTintControls(on);

    if (broadcast) {
      document.querySelectorAll('.ls-frame').forEach(function (frame) {
        if (frame.contentWindow) {
          frame.contentWindow.postMessage({ type: 'ls:tint', tint: on }, '*');
        }
      });
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'ls:tint', tint: on }, '*');
      }
    }
    return on;
  }

  LS.setTint = function (on, broadcast) {
    return applyTint(on !== false, broadcast !== false);
  };
  LS.getTint = tintEnabled;

  LS.setAccent = function (accent, broadcast) {
    return applyAccent(accent, broadcast !== false);
  };
  LS.getAccent = currentAccent;
  LS.ACCENT_PRESETS = ACCENT_PRESETS.slice();

  /* 内容页调用时转给父框架，框架页初始化后会被真正的 openTab 覆盖 */
  LS.openTab = function (title, url) {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'ls:open-tab', title: title, url: url }, '*');
    }
  };

  function initPalette() {
    var trigger = document.querySelector('[data-ls-palette]');
    var panel = document.querySelector('[data-ls-palette-panel]');
    if (!trigger || !panel) return;

    var grid = panel.querySelector('[data-ls-accent-presets]');
    if (grid && !grid.children.length) {
      ACCENT_PRESETS.forEach(function (hex) {
        var swatch = document.createElement('button');
        swatch.type = 'button';
        swatch.className = 'ls-swatch';
        swatch.dataset.accent = hex;
        swatch.style.background = hex;
        swatch.title = hex;
        swatch.setAttribute('aria-label', '主题色 ' + hex);
        grid.appendChild(swatch);
      });
    }

    var picker = panel.querySelector('[data-ls-accent-picker]');
    var text = panel.querySelector('[data-ls-accent-input]');
    var reset = panel.querySelector('[data-ls-accent-reset]');

    function open(show) {
      panel.hidden = !show;
      trigger.setAttribute('aria-expanded', show ? 'true' : 'false');
    }

    trigger.addEventListener('click', function (event) {
      event.stopPropagation();
      open(panel.hidden);
    });

    panel.addEventListener('click', function (event) {
      event.stopPropagation();
      var swatch = event.target.closest('[data-accent]');
      if (swatch) applyAccent(swatch.dataset.accent, true);
    });

    if (picker) {
      picker.addEventListener('input', function () {
        applyAccent(picker.value, true);
      });
    }

    if (text) {
      text.addEventListener('change', function () {
        if (!applyAccent(text.value, true)) syncAccentControls(currentAccent());
      });
    }

    if (reset) {
      reset.addEventListener('click', function () {
        applyAccent(ACCENT_DEFAULT, true);
      });
    }

    document.addEventListener('click', function () {
      if (!panel.hidden) open(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !panel.hidden) open(false);
    });

    syncAccentControls(currentAccent());

    /* 侧栏 / 顶栏染色开关：默认开启，关掉即回到中性皮肤 */
    document.querySelectorAll('[data-ls-tint-switch]').forEach(function (input) {
      input.checked = tintEnabled();
      input.addEventListener('change', function () {
        applyTint(input.checked, true);
      });
    });
  }

  LS.notify = function (message, type) {
    var host = document.getElementById('ls-toast-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'ls-toast-host';
      host.className = 'ls-toast-host';
      document.body.appendChild(host);
    }
    var item = document.createElement('div');
    item.className = 'ls-toast ' + (type || 'info');
    item.innerHTML =
      '<svg class="ls-icon"><use href="#ls-i-' + (TOAST_ICONS[type] || 'bell') + '"></use></svg><span></span>';
    item.querySelector('span').textContent = message;
    host.appendChild(item);
    window.setTimeout(function () {
      item.classList.add('out');
      window.setTimeout(function () {
        item.remove();
      }, 280);
    }, 2600);
  };

  /* 通知提醒：右上角卡片堆叠，带标题与正文，需要手动关闭或超时消失 */
  LS.notifyCard = function (options) {
    var config = typeof options === 'string' ? { text: options } : options || {};
    var host = document.getElementById('ls-notify-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'ls-notify-host';
      host.className = 'ls-notify-host';
      document.body.appendChild(host);
    }
    var card = document.createElement('div');
    card.className = 'ls-notify-card ' + (config.type || 'info');
    card.innerHTML =
      '<span class="ls-notify-icon"><svg class="ls-icon"><use href="#ls-i-' +
      (TOAST_ICONS[config.type] || 'bell') +
      '"></use></svg></span>' +
      '<div class="ls-notify-body"><strong></strong><p></p></div>' +
      '<button type="button" class="ls-notify-close" aria-label="关闭通知">' +
      '<svg class="ls-icon"><use href="#ls-i-close"></use></svg></button>';
    card.querySelector('strong').textContent = config.title || '通知提醒';
    card.querySelector('p').textContent = config.text || '';
    host.appendChild(card);

    var close = function () {
      card.classList.add('out');
      window.setTimeout(function () {
        card.remove();
      }, 240);
    };
    card.querySelector('.ls-notify-close').addEventListener('click', close);
    window.setTimeout(close, Number(config.duration) || 5000);
    return card;
  };

  /* ================= 加载态 ================= */
  /* 容器用遮罩 + 锁定 min-height；按钮用内联 spinner + 锁定 min-width。
     两者都只加最小尺寸，不接管 padding / border，收起时不会有回流。 */
  var BUSY_TIMERS = new WeakMap();
  var BUSY_SNAPSHOT = new WeakMap();
  var BUSY_SEQ = 0;

  function liveRegion() {
    var host = document.getElementById('ls-live');
    if (!host) {
      host = document.createElement('div');
      host.id = 'ls-live';
      host.className = 'ls-visually-hidden';
      host.setAttribute('role', 'status');
      host.setAttribute('aria-live', 'polite');
      host.setAttribute('aria-atomic', 'true');
      document.body.appendChild(host);
    }
    return host;
  }

  /* 播报走独立 status 区：宿主被 inert 后自身不会再被朗读 */
  function announce(text) {
    liveRegion().textContent = text || '';
  }

  function loadingTarget(target) {
    if (!target) return null;
    if (typeof target === 'string') return document.querySelector(target);
    return target.nodeType === 1 ? target : null;
  }

  function isButton(el) {
    return /(^|\s)btn-(solid|outline|text|icon)(\s|$)/.test(el.className);
  }

  function maskFor(id, text) {
    var mask = document.createElement('div');
    mask.className = 'ls-loading-mask';
    mask.dataset.loadingMask = id;

    var spinner = document.createElement('span');
    spinner.className = 'ls-spinner';
    spinner.setAttribute('aria-hidden', 'true');
    mask.appendChild(spinner);

    if (text) {
      var label = document.createElement('span');
      label.className = 'ls-loading-text';
      label.textContent = text;
      mask.appendChild(label);
    }
    return mask;
  }

  function setRegionBusy(el, busy, opts) {
    var text = opts.text === undefined ? '加载中' : opts.text;
    var delay = opts.delay || 0;

    if (busy) {
      if (el.getAttribute('aria-busy') === 'true') return true;
      var box = el.getBoundingClientRect();
      var inside = el.contains(document.activeElement) ? document.activeElement : null;
      BUSY_SNAPSHOT.set(el, { height: box.height, focus: inside });

      el.classList.add('ls-loading');
      if (box.height > 0) el.style.minHeight = Math.round(box.height) + 'px';
      el.setAttribute('aria-busy', 'true');
      if ('inert' in HTMLElement.prototype) el.inert = true;
      if (inside) inside.blur();
      announce(text);

      /* 延迟上遮罩：请求很快返回时不闪一下；delay 为 0 时同步挂上 */
      var id = 'ls-busy-' + ++BUSY_SEQ;
      var mount = function () {
        if (el.getAttribute('aria-busy') !== 'true') return;
        el.appendChild(maskFor(id, text));
      };
      if (delay > 0) {
        BUSY_TIMERS.set(el, window.setTimeout(mount, delay));
      } else {
        mount();
      }
      return true;
    }

    var timer = BUSY_TIMERS.get(el);
    if (timer) window.clearTimeout(timer);
    BUSY_TIMERS.delete(el);

    Array.prototype.forEach.call(el.querySelectorAll('[data-loading-mask]'), function (mask) {
      mask.remove();
    });
    el.classList.remove('ls-loading');
    el.style.minHeight = '';
    el.removeAttribute('aria-busy');
    if ('inert' in HTMLElement.prototype) el.inert = false;

    var snapshot = BUSY_SNAPSHOT.get(el);
    BUSY_SNAPSHOT.delete(el);
    /* 焦点回到原元素，键盘用户不会因为加载而丢失位置 */
    if (snapshot && snapshot.focus && document.contains(snapshot.focus)) {
      snapshot.focus.focus({ preventScroll: true });
    }
    announce('');
    return true;
  }

  function setButtonBusy(btn, busy) {
    if (busy) {
      if (btn.dataset.loading === '1') return true;
      btn.dataset.loading = '1';
      btn.dataset.loadingPrevDisabled = btn.disabled ? '1' : '0';
      /* 双保险：锁宽度，同时文字转透明、spinner 居中覆盖，尺寸零变化 */
      btn.style.minWidth = Math.round(btn.getBoundingClientRect().width) + 'px';
      btn.disabled = true;
      btn.setAttribute('aria-busy', 'true');

      var fg = window.getComputedStyle(btn).color;
      var spinner = document.createElement('span');
      spinner.className = 'ls-spinner inline';
      spinner.setAttribute('aria-hidden', 'true');
      /* currentColor 已被 .ls-btn-loading 置透明，颜色显式写回 */
      spinner.style.borderColor = fg;
      spinner.style.borderRightColor = 'transparent';
      btn.appendChild(spinner);
      btn.classList.add('ls-btn-loading');
      announce(btn.dataset.loadingText || '处理中');
      return true;
    }

    if (btn.dataset.loading !== '1') return true;
    var inline = btn.querySelector('.ls-spinner.inline');
    if (inline) inline.remove();
    btn.classList.remove('ls-btn-loading');
    btn.style.minWidth = '';
    btn.disabled = btn.dataset.loadingPrevDisabled === '1';
    btn.removeAttribute('aria-busy');
    delete btn.dataset.loading;
    delete btn.dataset.loadingPrevDisabled;
    announce('');
    return true;
  }

  /* LS.setLoading(target, loading, { text, delay, mode })
     target 可以是选择器、元素；按钮类元素自动走按钮模式 */
  LS.setLoading = function (target, loading, options) {
    var el = loadingTarget(target);
    if (!el) return false;
    var opts = options || {};
    if (opts.text !== undefined) el.dataset.loadingText = opts.text;
    var busy = loading !== false;
    return isButton(el) || opts.mode === 'button' ? setButtonBusy(el, busy) : setRegionBusy(el, busy, opts);
  };

  LS.announce = announce;

  /* ================= 评分 =================
     交互：<div class="ls-rate" data-ls-rate data-value="3">…button…</div>
     只读：<span class="ls-rate-static" data-value="4.3"></span>（星星由脚本生成，支持小数）
     事件：ls:rate，detail = { value, max } */
  function rateStars(root) {
    return Array.prototype.slice.call(root.querySelectorAll('button'));
  }

  function rateOutput(root) {
    var inner = root.querySelector('[data-ls-rate-text]');
    if (inner) return inner;
    if (!root.parentElement) return null;
    var peer = root.parentElement.querySelector('[data-ls-rate-text]');
    /* 父级里第一个命中的可能就是容器自身，不能把整个容器的内容覆盖成文本 */
    return peer && peer !== root ? peer : null;
  }

  function paintRate(root, value, silent) {
    var stars = rateStars(root);
    var max = stars.length;
    var v = Math.max(0, Math.min(max, Math.round(Number(value) || 0)));
    stars.forEach(function (btn, i) {
      var on = i < v;
      btn.classList.toggle('on', on);
      /* 单选组语义：只有被选中的那颗是 checked，其余是未选 */
      btn.setAttribute('aria-checked', i === v - 1 ? 'true' : 'false');
      btn.tabIndex = i === v - 1 || (v === 0 && i === 0) ? 0 : -1;
    });
    root.dataset.lsRateValue = String(v);

    var field = root.querySelector('input[type="hidden"]');
    if (field) field.value = v ? String(v) : '';

    var out = rateOutput(root);
    if (out) out.textContent = v ? v + ' 分' : '未评分';

    if (!silent) {
      root.dispatchEvent(
        new CustomEvent('ls:rate', { bubbles: true, detail: { value: v, max: max } })
      );
    }
    return v;
  }

  function initRate(root) {
    if (!root || root.dataset.lsRateReady === '1') return false;
    root.dataset.lsRateReady = '1';
    if (!root.getAttribute('role')) root.setAttribute('role', 'radiogroup');

    var stars = rateStars(root);
    if (!stars.length) return false;

    var lit = stars.filter(function (btn) {
      return btn.classList.contains('on');
    }).length;
    var initial = root.dataset.value !== undefined ? Number(root.dataset.value) : lit;
    paintRate(root, initial, true);

    /* 悬停预览：鼠标移到第 N 颗时前 N 颗临时点亮，移出恢复真实分值 */
    root.addEventListener('mouseover', function (event) {
      var btn = event.target.closest('button');
      if (!btn) return;
      var index = stars.indexOf(btn) + 1;
      if (index > 0) stars.forEach(function (s, i) {
        s.classList.toggle('on', i < index);
      });
    });

    root.addEventListener('mouseleave', function () {
      paintRate(root, Number(root.dataset.lsRateValue || 0), true);
    });

    root.addEventListener('click', function (event) {
      var btn = event.target.closest('button');
      if (!btn) return;
      var next = stars.indexOf(btn) + 1;
      var current = Number(root.dataset.lsRateValue || 0);
      /* 再点一次当前分值视为清空，除非显式写了 data-ls-rate-clear="off" */
      if (next === current && root.dataset.lsRateClear !== 'off') next = 0;
      paintRate(root, next);
      var keep = stars[Math.max(0, next - 1)];
      if (keep) keep.focus({ preventScroll: true });
    });

    root.addEventListener('keydown', function (event) {
      var current = Number(root.dataset.lsRateValue || 0);
      var next = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = Math.min(stars.length, current + 1);
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = Math.max(0, current - 1);
      else if (event.key === 'Home') next = 1;
      else if (event.key === 'End') next = stars.length;
      else if (event.key === 'Delete' || event.key === 'Backspace') next = 0;
      else if (/^[1-9]$/.test(event.key) && Number(event.key) <= stars.length) next = Number(event.key);
      if (next === null) return;
      event.preventDefault();
      paintRate(root, next);
      var target = stars[Math.max(0, next - 1)];
      if (target) target.focus({ preventScroll: true });
    });

    return true;
  }

  function renderRateStatic(el, value) {
    var max = Number(el.dataset.max || 5);
    var v = Math.max(0, Math.min(max, Number(value) || 0));
    el.setAttribute('aria-label', v + ' / ' + max + ' 分');
    el.dataset.lsRateValue = String(v);
    el.innerHTML = '';
    for (var i = 0; i < max; i++) {
      /* 4.3 - 4 会算出 0.29999…，取两位小数，避免 CSS 里出现一长串浮点尾数 */
      var fill = Math.round(Math.max(0, Math.min(1, v - i)) * 10000) / 100;
      var star = document.createElement('span');
      star.className = 'ls-rate-star';
      star.style.setProperty('--fill', fill + '%');
      star.innerHTML =
        '<svg class="ls-icon"><use href="#ls-i-starFill"></use></svg>' +
        '<svg class="ls-icon ls-rate-star-full"><use href="#ls-i-starFill"></use></svg>';
      el.appendChild(star);
    }
    return v;
  }

  function rateTarget(target) {
    if (!target) return null;
    if (typeof target === 'string') return document.querySelector(target);
    return target;
  }

  /* 配合 [data-ls-xxx-text] 的输出节点：容器内找不到就看父级，示例里常常挂在同一行 */
  function fieldOutput(root, name) {
    return (
      root.querySelector('[data-ls-' + name + '-text]') ||
      (root.parentElement && root.parentElement.querySelector('[data-ls-' + name + '-text]'))
    );
  }

  LS.initRate = function (target) {
    var el = rateTarget(target);
    return el ? initRate(el) : false;
  };

  LS.getRate = function (target) {
    var el = rateTarget(target);
    return el ? Number(el.dataset.lsRateValue || 0) : 0;
  };

  LS.setRate = function (target, value, options) {
    var el = rateTarget(target);
    if (!el) return false;
    paintRate(el, value, !!(options && options.silent));
    return Number(el.dataset.lsRateValue || 0);
  };

  LS.renderRateStatic = function (target, value) {
    var el = rateTarget(target);
    return el ? renderRateStatic(el, value) : false;
  };

  /* ================= 日期与时间选择 =================
     区间：<div data-ls-daterange><input type="date" data-ls-date-start>…<button data-ls-range="7d">
     时间：<div data-ls-timepicker data-step="30"><input type="time"><button data-ls-time-toggle>
     事件：ls:daterange / ls:time */
  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function dateValue(date) {
    return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
  }

  /* 快捷区间的日期在本地时区算，跨越夏令时也不会偏一天 */
  function quickRange(key) {
    var today = new Date();
    today.setHours(0, 0, 0, 0);
    var start = new Date(today);
    var end = new Date(today);
    if (key === 'today') {
      /* 当天 */
    } else if (key === 'yesterday') {
      start.setDate(start.getDate() - 1);
      end = new Date(start);
    } else if (key === '7d') {
      start.setDate(start.getDate() - 6);
    } else if (key === '30d') {
      start.setDate(start.getDate() - 29);
    } else if (key === 'month') {
      start = new Date(today.getFullYear(), today.getMonth(), 1);
    } else if (key === 'year') {
      start = new Date(today.getFullYear(), 0, 1);
    } else {
      return null;
    }
    return { start: dateValue(start), end: dateValue(end) };
  }

  function initDateRange(root) {
    if (!root || root.dataset.lsDaterangeReady === '1') return false;
    root.dataset.lsDaterangeReady = '1';
    root.classList.add('ls-date-range');

    var dates = Array.prototype.slice.call(root.querySelectorAll('input[type="date"]'));
    var startEl = root.querySelector('[data-ls-date-start]') || dates[0];
    var endEl = root.querySelector('[data-ls-date-end]') || dates[1];
    if (!startEl) return false;

    var out = fieldOutput(root, 'date');

    function emit() {
      if (out) {
        out.textContent = startEl.value
          ? startEl.value + ' 至 ' + (endEl && endEl.value ? endEl.value : '…')
          : '未选择日期';
      }
      root.dispatchEvent(
        new CustomEvent('ls:daterange', {
          bubbles: true,
          detail: { start: startEl.value, end: endEl ? endEl.value : '' }
        })
      );
    }

    /* 结束不得早于开始：min/max 同时约束原生面板与脚本设值 */
    function guard() {
      if (!endEl) return;
      if (startEl.value) endEl.min = startEl.value;
      else endEl.removeAttribute('min');
      if (startEl.value && endEl.value && endEl.value < startEl.value) endEl.value = startEl.value;
      if (endEl.value) startEl.max = endEl.value;
      else startEl.removeAttribute('max');
    }

    [startEl, endEl].forEach(function (input) {
      if (!input) return;
      input.addEventListener('change', function () {
        guard();
        emit();
      });
    });

    var quickBtns = Array.prototype.slice.call(root.querySelectorAll('[data-ls-range]'));
    quickBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var range = quickRange(btn.dataset.lsRange);
        if (!range) return;
        startEl.value = range.start;
        if (endEl) endEl.value = range.end;
        quickBtns.forEach(function (other) {
          other.classList.toggle('on', other === btn);
          other.setAttribute('aria-pressed', other === btn ? 'true' : 'false');
        });
        guard();
        emit();
      });
    });

    guard();
    if (out) {
      out.textContent = startEl.value
        ? startEl.value + ' 至 ' + (endEl && endEl.value ? endEl.value : '…')
        : '未选择日期';
    }
    return true;
  }

  function initTimePicker(root, options) {
    if (!root || root.dataset.lsTimeReady === '1') return false;
    root.dataset.lsTimeReady = '1';
    root.classList.add('ls-time-field');

    var input = root.querySelector('input[type="time"]');
    var toggle = root.querySelector('[data-ls-time-toggle]');
    if (!input || !toggle) return false;

    var out = fieldOutput(root, 'time');

    var step = Number(root.dataset.step || (options && options.step) || 30);
    if (!(step > 0)) step = 30;

    var panel = root.querySelector('.ls-time-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.className = 'ls-time-panel';
      root.appendChild(panel);
    }

    var title = document.createElement('div');
    title.className = 'ls-time-panel-title';
    title.textContent = '常用时间（每 ' + step + ' 分钟）';

    var list = document.createElement('div');
    list.className = 'ls-time-list';
    list.setAttribute('role', 'listbox');
    list.setAttribute('aria-label', '时间列表');
    for (var m = 0; m < 24 * 60; m += step) {
      var slot = pad2(Math.floor(m / 60)) + ':' + pad2(m % 60);
      var item = document.createElement('button');
      item.type = 'button';
      item.className = 'ls-time-item';
      item.dataset.time = slot;
      item.setAttribute('role', 'option');
      item.textContent = slot;
      list.appendChild(item);
    }

    var foot = document.createElement('div');
    foot.className = 'ls-time-panel-foot';
    foot.innerHTML = '<button type="button" class="btn-outline theme-secondary btn-sm" data-ls-time-now>使用当前时间</button>';

    panel.innerHTML = '';
    panel.appendChild(title);
    panel.appendChild(list);
    panel.appendChild(foot);
    /* 新建的容器默认没有 hidden 属性，必须显式收起，否则首屏就是展开的 */
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');

    function sync() {
      Array.prototype.forEach.call(list.children, function (item) {
        var on = item.dataset.time === input.value;
        item.classList.toggle('on', on);
        item.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    }

    function close() {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    }

    function open() {
      sync();
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
    }

    function pick(value) {
      input.value = value;
      if (out) out.textContent = '当前 ' + value;
      input.dispatchEvent(new Event('change', { bubbles: true }));
      root.dispatchEvent(new CustomEvent('ls:time', { bubbles: true, detail: { value: value } }));
      close();
      toggle.focus({ preventScroll: true });
    }

    toggle.addEventListener('click', function () {
      if (panel.hidden) open();
      else close();
    });

    list.addEventListener('click', function (event) {
      var item = event.target.closest('.ls-time-item');
      if (item) pick(item.dataset.time);
    });

    foot.addEventListener('click', function () {
      var now = new Date();
      pick(pad2(now.getHours()) + ':' + pad2(now.getMinutes()));
    });

    root.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !panel.hidden) {
        close();
        toggle.focus({ preventScroll: true });
      }
    });

    document.addEventListener('click', function (event) {
      if (!panel.hidden && !root.contains(event.target)) close();
    });

    return true;
  }

  /* 登录页交互：密码显隐、登录/注册切换、第三方登录占位提示。
     用事件委托，动态插入的登录表单无需重新初始化 */
  function initAuth() {
    if (document.documentElement.dataset.lsAuthReady === '1') return;
    document.documentElement.dataset.lsAuthReady = '1';

    document.addEventListener('click', function (event) {
      var peek = event.target.closest('[data-ls-peek]');
      if (peek) {
        var input = document.getElementById(peek.getAttribute('data-ls-peek'));
        if (!input) return;
        event.preventDefault();
        var visible = input.type === 'text';
        input.type = visible ? 'password' : 'text';
        var use = peek.querySelector('use');
        if (use) use.setAttribute('href', '#ls-i-' + (visible ? 'eye' : 'eyeClose'));
        peek.setAttribute('aria-pressed', visible ? 'false' : 'true');
        peek.setAttribute('aria-label', visible ? '显示密码' : '隐藏密码');
        input.focus();
        return;
      }

      var tab = event.target.closest('[data-ls-auth-tab]');
      if (tab) {
        event.preventDefault();
        var box = tab.closest('.ls-auth-tabs');
        Array.prototype.forEach.call(box.querySelectorAll('[data-ls-auth-tab]'), function (btn) {
          var on = btn === tab;
          btn.setAttribute('aria-selected', on ? 'true' : 'false');
          var pane = document.getElementById(btn.getAttribute('aria-controls'));
          if (pane) pane.hidden = !on;
        });
        var target = document.getElementById(tab.getAttribute('aria-controls'));
        var first = target && target.querySelector('input');
        if (first) first.focus();
        return;
      }

      var social = event.target.closest('[data-ls-social]');
      if (social) {
        event.preventDefault();
        if (LS.notify) LS.notify(social.getAttribute('data-ls-social') + '登录仅作界面演示', 'info');
      }
    });
  }

  /* 页面加载后统一初始化；动态插入的节点可再调一次 LS.initComponents(container) */
  function initComponents(scope) {
    var host = scope || document;
    Array.prototype.forEach.call(host.querySelectorAll('.ls-rate[data-ls-rate]'), initRate);
    Array.prototype.forEach.call(host.querySelectorAll('.ls-rate-static[data-value]'), function (el) {
      if (el.dataset.lsRateReady !== '1') {
        el.dataset.lsRateReady = '1';
        renderRateStatic(el, Number(el.dataset.value));
      }
    });
    Array.prototype.forEach.call(host.querySelectorAll('[data-ls-daterange]'), initDateRange);
    Array.prototype.forEach.call(host.querySelectorAll('[data-ls-timepicker]'), initTimePicker);
    initAuth();
  }

  LS.initComponents = initComponents;
  LS.initDateRange = function (target) {
    return initDateRange(rateTarget(target));
  };
  LS.initTimePicker = function (target) {
    return initTimePicker(rateTarget(target));
  };

  /* ================= 主框架 ================= */
  function initLayout() {
    var body = document.body;
    var frameHost = document.querySelector('.ls-content');
    var tabHost = document.querySelector('.ls-tabs');
    var crumbHost = document.querySelector('[data-ls-crumb]');

    var tabs = [];
    var seq = 0;

    if (readStore(KEY_SIDEBAR) === '1') body.classList.add('ls-sidebar-collapsed');
    setTheme(readStore(KEY_THEME) || 'light', false);
    applyAccent(currentAccent(), false);
    initPalette();

    function tabEl(id) {
      return tabHost.querySelector('.ls-tab[data-tab="' + id + '"]');
    }

    function frameEl(id) {
      return frameHost.querySelector('.ls-frame[data-tab="' + id + '"]');
    }

    function activateTab(id) {
      var tab = tabs.filter(function (item) {
        return item.id === id;
      })[0];
      if (!tab) return;
      tabs.forEach(function (item) {
        var el = tabEl(item.id);
        var frame = frameEl(item.id);
        if (el) el.classList.toggle('active', item.id === id);
        if (frame) frame.classList.toggle('active', item.id === id);
      });
      if (crumbHost) {
        var strong = crumbHost.querySelector('strong');
        if (strong) strong.textContent = tab.title;
      }
      window.document.title = tab.title + ' - LunShine_Admin';
    }

    function appendTab(tab) {
      var el = document.createElement('div');
      el.className = 'ls-tab';
      el.dataset.tab = tab.id;
      el.setAttribute('role', 'button');
      el.innerHTML =
        '<span class="ls-tab-text"></span>' +
        (tab.home
          ? ''
          : '<span class="ls-tab-close" data-close="' + tab.id + '" title="关闭"><svg class="ls-icon ls-icon-sm"><use href="#ls-i-close"></use></svg></span>');
      el.querySelector('.ls-tab-text').textContent = tab.title;
      el.addEventListener('click', function (event) {
        if (event.target.closest('[data-close]')) {
          closeTab(tab.id);
          return;
        }
        activateTab(tab.id);
      });
      tabHost.appendChild(el);
      el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }

    function appendFrame(tab) {
      var frame = document.createElement('iframe');
      frame.className = 'ls-frame';
      frame.dataset.tab = tab.id;
      frame.title = tab.title;
      frame.src = tab.url;
      frame.addEventListener('load', function () {
        frame.dataset.loaded = '1';
      });
      frameHost.appendChild(frame);
    }

    function openTab(title, url) {
      if (!url) return;
      var tab = tabs.filter(function (item) {
        return item.url === url;
      })[0];
      if (!tab) {
        tab = { id: 'ls-tab-' + ++seq, title: title || url, url: url, home: tabs.length === 0 };
        tabs.push(tab);
        appendTab(tab);
        appendFrame(tab);
      }
      activateTab(tab.id);
      return tab;
    }

    LS.openTab = openTab;

    function closeTab(id) {
      var index = -1;
      tabs = tabs.filter(function (item, i) {
        if (item.id === id) {
          index = i;
          return false;
        }
        return true;
      });
      if (index < 0) return;
      var el = tabEl(id);
      var frame = frameEl(id);
      if (el) el.remove();
      if (frame) frame.remove();
      var next = tabs[Math.min(index, tabs.length - 1)];
      if (next) activateTab(next.id);
    }

    function closeOthers(keepId) {
      tabs.slice().forEach(function (item) {
        if (item.id !== keepId && item.home !== true) closeTab(item.id);
      });
    }

    function closeAll() {
      tabs.slice().forEach(function (item) {
        if (item.home !== true) closeTab(item.id);
      });
      if (tabs[0]) activateTab(tabs[0].id);
    }

    function activeTabId() {
      var active = tabHost.querySelector('.ls-tab.active');
      return active ? active.dataset.tab : null;
    }

    /* 打开所有祖先分组，三级菜单也能正确展开 */
    function markMenu(item) {
      document.querySelectorAll('.ls-menu-item.active').forEach(function (el) {
        el.classList.remove('active');
      });
      item.classList.add('active');
      var node = item.parentElement;
      while (node) {
        if (node.classList && node.classList.contains('ls-menu-sub') && node.previousElementSibling) {
          node.previousElementSibling.classList.add('open');
        }
        node = node.parentElement;
      }
    }

    /* 每个组件是独立页面，侧栏按 data-url 各开一个标签；同 URL 会复用已有标签 */
    document.querySelectorAll('.ls-menu-item[data-url]').forEach(function (item) {
      item.addEventListener('click', function (event) {
        event.preventDefault();
        openTab(item.dataset.title, item.dataset.url);
        markMenu(item);
        if (window.innerWidth < 992) body.classList.remove('ls-sidebar-open');
      });
    });

    document.querySelectorAll('[data-ls-submenu]').forEach(function (parent) {
      parent.addEventListener('click', function (event) {
        event.preventDefault();
        if (body.classList.contains('ls-sidebar-collapsed') && window.innerWidth >= 992) {
          body.classList.remove('ls-sidebar-collapsed');
          writeStore(KEY_SIDEBAR, '0');
        }
        var willOpen = !parent.classList.contains('open');
        /* 同级手风琴：只展开当前分组，避免长菜单撑出滚动 */
        if (willOpen && parent.parentElement) {
          Array.prototype.forEach.call(parent.parentElement.children, function (node) {
            if (node !== parent && node.classList.contains('ls-menu-parent')) {
              node.classList.remove('open');
            }
          });
        }
        parent.classList.toggle('open', willOpen);
      });
    });

    /* 侧栏折叠 / 抽屉 */
    var foldBtn = document.querySelector('[data-ls-fold]');
    if (foldBtn) {
      foldBtn.addEventListener('click', function () {
        if (window.innerWidth < 992) {
          body.classList.toggle('ls-sidebar-open');
          return;
        }
        body.classList.toggle('ls-sidebar-collapsed');
        writeStore(KEY_SIDEBAR, body.classList.contains('ls-sidebar-collapsed') ? '1' : '0');
      });
    }

    var mask = document.querySelector('.ls-mask');
    if (mask) {
      mask.addEventListener('click', function () {
        body.classList.remove('ls-sidebar-open');
      });
    }

    /* 顶栏动作 */
    document.querySelectorAll('[data-ls-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', toggleTheme);
    });

    document.querySelectorAll('[data-ls-refresh]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = activeTabId();
        var frame = id && frameEl(id);
        if (frame) frame.src = frame.src;
      });
    });

    document.querySelectorAll('[data-ls-fullscreen]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (document.fullscreenElement) {
          document.exitFullscreen();
        } else {
          document.documentElement.requestFullscreen();
        }
      });
    });

    document.querySelectorAll('[data-ls-close-others]').forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        event.preventDefault();
        closeOthers(activeTabId());
      });
    });

    document.querySelectorAll('[data-ls-close-all]').forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        event.preventDefault();
        closeAll();
      });
    });

    /* 全局搜索：回车打开组件总览 */
    var search = document.querySelector('[data-ls-search]');
    if (search) {
      search.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter') return;
        openTab('组件总览', 'pages/components.html');
        var menuItem = document.querySelector('.ls-menu-item[data-url="pages/components.html"]');
        if (menuItem) markMenu(menuItem);
      });
    }

    /* 从内容页发起：打开标签页 / 同步主题 */
    window.addEventListener('message', function (event) {
      var data = event.data || {};
      if (data.type === 'ls:theme') setTheme(data.theme, true);
      if (data.type === 'ls:accent') applyAccent(data.accent, true);
      if (data.type === 'ls:tint') applyTint(data.tint, true);
      if (data.type === 'ls:open-tab' && data.url) openTab(data.title, data.url);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 992) body.classList.remove('ls-sidebar-open');
    });

    syncThemeButtons(currentTheme());
    applyTint(tintEnabled(), false);
    openTab('控制台', 'pages/console.html');
    var first = document.querySelector('.ls-menu-item[data-url="pages/console.html"]');
    if (first) markMenu(first);
  }

  /* ================= 内容页（iframe） ================= */
  function initPage() {
    injectSprite();
    setTheme(readStore(KEY_THEME) || 'light', false);
    applyAccent(currentAccent(), false);
    /* 登录页没有侧栏与顶栏，染色只会把画布和边框带偏，这里只让主色生效 */
    if (!document.body.classList.contains('ls-auth-page')) applyTint(tintEnabled(), false);

    document.addEventListener('click', function (event) {
      var themeBtn = event.target.closest('[data-ls-theme-toggle]');
      if (themeBtn) {
        event.preventDefault();
        toggleTheme();
        return;
      }
      var opener = event.target.closest('[data-ls-open-tab]');
      if (opener) {
        event.preventDefault();
        if (window.parent !== window) {
          window.parent.postMessage(
            { type: 'ls:open-tab', title: opener.dataset.title, url: opener.dataset.url },
            '*'
          );
        }
      }
    });

    window.addEventListener('message', function (event) {
      var data = event.data || {};
      if (data.type === 'ls:theme') setTheme(data.theme, false);
      if (data.type === 'ls:accent') applyAccent(data.accent, false);
      if (data.type === 'ls:tint' && !document.body.classList.contains('ls-auth-page')) {
        applyTint(data.tint, false);
      }
    });
  }

  function boot() {
    injectSprite();
    if (document.body && document.body.classList.contains('ls-layout-page')) {
      initLayout();
    } else {
      initPage();
    }
    initTooltips();
    /* 图标 sprite 注入后再渲染评分星星，否则 <use> 引用不到 symbol */
    initComponents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window, document);
