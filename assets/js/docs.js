/*!
 * LunShine_Admin v1.0.0
 * 组件文档：组件清单、独立页装配（分组 / 上一个 / 下一个 / 总览索引）、示例交互
 * 与 assets/js/lunshine.js 配合使用，页面只需在 body 上标 data-doc="slug"
 * Licensed under the MIT License
 */
(function (window, document) {
  'use strict';

  /* 组件清单：slug 与 pages/doc-{slug}.html 一一对应，顺序决定翻页顺序 */
  var GROUPS = [
    {
      name: '基础',
      items: [
        { slug: 'layout', title: '布局与栅格' },
        { slug: 'card', title: '卡片' },
        { slug: 'stat', title: '统计卡' },
        { slug: 'typography', title: '文字排版' },
        { slug: 'icon', title: '图标' },
        { slug: 'color', title: '色彩' },
        { slug: 'divider', title: '分割线' }
      ]
    },
    {
      name: '布局与响应式',
      items: [
        { slug: 'breakpoints', title: '断点' },
        { slug: 'container', title: '容器' },
        { slug: 'grid', title: '栅格与列' },
        { slug: 'gutters', title: '沟槽' },
        { slug: 'display', title: '显示属性' },
        { slug: 'flex', title: '弹性布局' },
        { slug: 'spacing', title: '间距' },
        { slug: 'sizing', title: '尺寸' },
        { slug: 'position', title: '定位与层叠' },
        { slug: 'overflow', title: '溢出处理' },
        { slug: 'align', title: '垂直对齐' },
        { slug: 'visibility', title: '可见性' },
        { slug: 'ratio', title: '比例' },
        { slug: 'float', title: '浮动与清除' }
      ]
    },
    {
      name: '实用程序',
      items: [
        { slug: 'background', title: '背景' },
        { slug: 'border', title: '边框' },
        { slug: 'shadow', title: '阴影' },
        { slug: 'opacity', title: '不透明度' },
        { slug: 'text-utils', title: '文本工具' },
        { slug: 'link', title: '彩色链接' },
        { slug: 'truncate', title: '文本截断' },
        { slug: 'stretched-link', title: '延伸链接' },
        { slug: 'interaction', title: '交互' },
        { slug: 'image', title: '图片与图注' }
      ]
    },
    {
      name: '通用',
      items: [
        { slug: 'button', title: '按钮' },
        { slug: 'tag', title: '标签' },
        { slug: 'badge', title: '徽章与状态' },
        { slug: 'avatar', title: '头像' },
        { slug: 'alert', title: '提示条' },
        { slug: 'progress', title: '进度与加载' },
        { slug: 'loading', title: '加载态' },
        { slug: 'skeleton', title: '骨架屏' },
        { slug: 'empty', title: '空状态' },
        { slug: 'button-group', title: '按钮组' },
        { slug: 'close-btn', title: '关闭按钮' },
        { slug: 'placeholder', title: '占位符' },
        { slug: 'callout', title: '标注' }
      ]
    },
    {
      name: '数据展示',
      items: [
        { slug: 'table', title: '数据表格' },
        { slug: 'list', title: '列表' },
        { slug: 'descriptions', title: '描述列表' },
        { slug: 'timeline', title: '时间线' },
        { slug: 'tree', title: '树形' },
        { slug: 'collapse', title: '折叠面板' },
        { slug: 'carousel', title: '轮播' },
        { slug: 'tabs', title: '标签页' },
        { slug: 'qrcode', title: '二维码' },
        { slug: 'watermark', title: '水印' }
      ]
    },
    {
      name: '表单',
      items: [
        { slug: 'form', title: '输入控件' },
        { slug: 'choice', title: '选择控件' },
        { slug: 'switch-row', title: '设置行' },
        { slug: 'slider', title: '滑块' },
        { slug: 'rate', title: '评分' },
        { slug: 'upload', title: '上传' },
        { slug: 'datepicker', title: '日期与时间选择' },
        { slug: 'select', title: '下拉选框' },
        { slug: 'input-group', title: '输入组' },
        { slug: 'floating', title: '浮动标签' },
        { slug: 'validation', title: '表单验证' }
      ]
    },
    {
      name: '导航',
      items: [
        { slug: 'steps', title: '步骤条' },
        { slug: 'breadcrumb', title: '面包屑' },
        { slug: 'pagination', title: '分页' },
        { slug: 'backtop', title: '回到顶部' },
        { slug: 'navbar', title: '导航栏' },
        { slug: 'scroller', title: '滑动容器' },
        { slug: 'scrollspy', title: '滚动监听' }
      ]
    },
    {
      name: '浮层',
      items: [
        { slug: 'dialog', title: '对话框' },
        { slug: 'drawer', title: '抽屉' },
        { slug: 'menu', title: '下拉菜单' },
        { slug: 'tooltip', title: '文字提示' },
        { slug: 'popover', title: '气泡卡片' },
        { slug: 'toast', title: '轻提示' },
        { slug: 'notification', title: '通知提醒' }
      ]
    },
    {
      name: '反馈',
      items: [{ slug: 'result', title: '结果页' }]
    },
    {
      name: '支付与品牌',
      items: [
        { slug: 'pay', title: '支付方式图标' },
        { slug: 'crypto', title: '加密货币图标' }
      ]
    },
    {
      name: '主题与接口',
      items: [
        { slug: 'theme', title: '明暗主题' },
        { slug: 'palette', title: '主题调色盘' },
        { slug: 'api', title: 'JavaScript API' },
        { slug: 'data', title: 'data-* 属性' }
      ]
    }
  ];

  var DOCS = [];

  GROUPS.forEach(function (group) {
    group.items.forEach(function (item) {
      DOCS.push({ slug: item.slug, title: item.title, group: group.name });
    });
  });

  function docHref(slug) {
    return 'doc-' + slug + '.html';
  }

  function docIndex(slug) {
    for (var i = 0; i < DOCS.length; i++) {
      if (DOCS[i].slug === slug) return i;
    }
    return -1;
  }

  function pagerLink(doc, label, side) {
    var link = document.createElement('a');
    link.className = 'ls-doc-pager-link ' + side;
    link.href = docHref(doc.slug);
    link.innerHTML =
      '<span class="ls-doc-pager-label">' + label + '</span><span class="ls-doc-pager-title"></span>';
    link.querySelector('.ls-doc-pager-title').textContent = doc.title;
    return link;
  }

  /* 总览页：按分组渲染组件卡片，内容完全由清单决定 */
  function renderIndex() {
    var host = document.querySelector('[data-ls-doc-index]');
    if (!host) return;

    GROUPS.forEach(function (group) {
      var section = document.createElement('section');
      section.className = 'ls-doc-index-group';

      var title = document.createElement('h2');
      title.className = 'ls-doc-index-title';
      title.textContent = group.name;

      var grid = document.createElement('div');
      grid.className = 'ls-doc-index-grid';

      group.items.forEach(function (item) {
        var card = document.createElement('a');
        card.className = 'ls-doc-index-card';
        card.href = docHref(item.slug);

        var name = document.createElement('strong');
        name.textContent = item.title;

        var path = document.createElement('span');
        path.textContent = docHref(item.slug);

        card.appendChild(name);
        card.appendChild(path);
        grid.appendChild(card);
      });

      section.appendChild(title);
      section.appendChild(grid);
      host.appendChild(section);
    });
  }

  /* 单个组件页：补分组、补齐页面标题与上一个 / 下一个 */
  function renderPage() {
    var slug = document.body.getAttribute('data-doc');
    if (!slug) return;

    var index = docIndex(slug);
    if (index < 0) return;
    var doc = DOCS[index];

    document.title = doc.title + ' - 组件文档 - LunShine_Admin';

    var groupHost = document.querySelector('[data-ls-doc-group]');
    if (groupHost) groupHost.textContent = doc.group;

    var pager = document.querySelector('[data-ls-doc-pager]');
    if (!pager) return;

    if (DOCS[index - 1]) pager.appendChild(pagerLink(DOCS[index - 1], '上一个', 'prev'));
    if (DOCS[index + 1]) pager.appendChild(pagerLink(DOCS[index + 1], '下一个', 'next'));
  }

  /* 图标页：品牌图标 + 11 个线性分组，带搜索、分组筛选、点击复制 */
  function renderIconGrid() {
    var host = document.querySelector('[data-ls-icon-grid]');
    if (!host || !window.LS_ICONS) return;

    var BRAND_TITLE = '品牌与支付';
    var groups = [
      { title: BRAND_TITLE, icons: window.LS_BRAND_ICONS || {}, brand: true }
    ].concat(
      (window.LS_ICON_GROUPS || []).map(function (g) {
        return { title: g.title, icons: pickIcons(g.names), brand: false };
      })
    );

    function pickIcons(names) {
      var out = {};
      names.forEach(function (name) {
        if (window.LS_ICONS[name]) out[name] = window.LS_ICONS[name];
      });
      return out;
    }

    var allCount = groups.reduce(function (n, g) {
      return n + Object.keys(g.icons).length;
    }, 0);

    host.innerHTML =
      '<div class="ls-icon-toolbar">' +
      '<input type="search" class="ls-icon-search" placeholder="搜索图标名，例如 user、chart、pay" aria-label="搜索图标" data-ls-icon-search>' +
      '</div>' +
      '<div class="ls-icon-filters" data-ls-icon-filters></div>' +
      '<p class="ls-icon-hint">单击任意图标复制引用代码，品牌图标自动带上 <code>ls-icon-brand</code>。</p>' +
      '<div class="ls-icon-body" data-ls-icon-body></div>';

    var filterHost = host.querySelector('[data-ls-icon-filters]');
    var bodyHost = host.querySelector('[data-ls-icon-body]');
    var search = host.querySelector('[data-ls-icon-search]');
    var state = { q: '', group: 'all' };

    [{ title: '全部', count: allCount, key: 'all' }]
      .concat(
        groups.map(function (g) {
          return { title: g.title, count: Object.keys(g.icons).length, key: g.title };
        })
      )
      .forEach(function (item) {
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'ls-icon-chip' + (item.key === 'all' ? ' active' : '');
        chip.dataset.group = item.key;
        chip.innerHTML = item.title + '<em>' + item.count + '</em>';
        filterHost.appendChild(chip);
      });

    filterHost.addEventListener('click', function (event) {
      var chip = event.target.closest('.ls-icon-chip');
      if (!chip) return;
      state.group = chip.dataset.group;
      filterHost.querySelectorAll('.ls-icon-chip').forEach(function (el) {
        el.classList.toggle('active', el === chip);
      });
      render();
    });

    search.addEventListener('input', function () {
      state.q = search.value.trim().toLowerCase();
      render();
    });

    function render() {
      bodyHost.innerHTML = '';
      var shown = 0;

      groups.forEach(function (group) {
        if (state.group !== 'all' && state.group !== group.title) return;

        var names = Object.keys(group.icons).filter(function (name) {
          return !state.q || name.toLowerCase().indexOf(state.q) >= 0;
        });
        if (!names.length) return;
        shown += names.length;

        var box = document.createElement('div');
        box.className = 'ls-icon-group';

        var head = document.createElement('p');
        head.className = 'ls-icon-group-title';
        head.textContent = group.title + '（' + names.length + '）';

        var grid = document.createElement('div');
        grid.className = 'ls-icon-grid';

        names.forEach(function (name) {
          var cell = document.createElement('button');
          cell.type = 'button';
          cell.className = 'ls-icon-cell';
          cell.title = '复制 #ls-i-' + name;
          cell.dataset.icon = name;
          cell.innerHTML =
            '<svg class="ls-icon' +
            (group.brand ? ' ls-icon-brand' : '') +
            '" aria-hidden="true"><use href="#ls-i-' +
            name +
            '"></use></svg><span></span>';
          cell.querySelector('span').textContent = name;
          grid.appendChild(cell);
        });

        box.appendChild(head);
        box.appendChild(grid);
        bodyHost.appendChild(box);
      });

      if (!shown) {
        var empty = document.createElement('p');
        empty.className = 'ls-icon-empty';
        empty.textContent = '没有匹配的图标，换个关键词试试。';
        bodyHost.appendChild(empty);
      }
    }

    /* 点击复制引用代码：优先 Clipboard API，失败退回 textarea */
    bodyHost.addEventListener('click', function (event) {
      var cell = event.target.closest('.ls-icon-cell');
      if (!cell) return;
      var name = cell.dataset.icon;
      var isBrand = !!groups.filter(function (g) {
        return g.brand;
      })[0].icons[name];
      var snippet =
        '<svg class="ls-icon' +
        (isBrand ? ' ls-icon-brand' : '') +
        '"><use href="#ls-i-' +
        name +
        '"></use></svg>';

      function done() {
        cell.classList.add('copied');
        setTimeout(function () {
          cell.classList.remove('copied');
        }, 1200);
        if (window.LS && window.LS.notify) window.LS.notify('已复制 ' + name, 'success');
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(snippet).then(done, function () {
          fallbackCopy(snippet);
          done();
        });
      } else {
        fallbackCopy(snippet);
        done();
      }
    });

    function fallbackCopy(text) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
      } catch (e) {
        /* 复制失败就只提示，不阻断 */
      }
      area.remove();
    }

    render();
  }

  var TOAST_TEXT = {
    success: '配置已保存',
    warning: '带宽接近上限',
    danger: '节点连接失败',
    info: '正在同步数据'
  };

  /* 二维码页只演示版式：按内容哈希填格子，扫描不出来，真实二维码请接 qrcode 库 */
  function paintQrCode(host) {
    var seed = host.getAttribute('data-ls-qrcode') || 'LunShine_Admin';
    var matrix = host.querySelector('.ls-qrcode');
    if (!matrix) {
      matrix = document.createElement('div');
      matrix.className = 'ls-qrcode';
      host.appendChild(matrix);
    }
    var size = 21;
    var hash = 0;
    for (var i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) % 100000;
    matrix.innerHTML = '';
    var anchors = [[0, 0], [size - 7, 0], [0, size - 7]];
    for (var y = 0; y < size; y++) {
      for (var x = 0; x < size; x++) {
        var on = (hash >> ((x * 7 + y * 13) % 19)) & 1;
        anchors.forEach(function (spot) {
          var dx = x - spot[0];
          var dy = y - spot[1];
          if (dx >= 0 && dx < 7 && dy >= 0 && dy < 7) {
            var edge = dx === 0 || dy === 0 || dx === 6 || dy === 6;
            var core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
            on = edge || core;
          }
        });
        var dot = document.createElement('i');
        if (on) dot.className = 'on';
        matrix.appendChild(dot);
      }
    }
  }

  function bindActions() {
    document.addEventListener('click', function (event) {
      var toastBtn = event.target.closest('[data-ls-toast]');
      if (toastBtn) {
        var type = toastBtn.getAttribute('data-ls-toast');
        if (window.LS.notify) window.LS.notify(TOAST_TEXT[type] || TOAST_TEXT.info, type);
        return;
      }

      var notifyBtn = event.target.closest('[data-ls-notify]');
      if (notifyBtn && window.LS.notifyCard) {
        window.LS.notifyCard({
          title: notifyBtn.getAttribute('data-title') || '通知提醒',
          text: notifyBtn.getAttribute('data-text') || '这是一条演示通知，右上角堆叠展示。'
        });
        return;
      }

      var themeBtn = event.target.closest('[data-ls-set-theme]');
      if (themeBtn) {
        if (window.LS.setTheme) window.LS.setTheme(themeBtn.getAttribute('data-ls-set-theme'), true);
        return;
      }

      var tintBtn = event.target.closest('[data-ls-set-tint]');
      if (tintBtn && window.LS.setTint) {
        window.LS.setTint(tintBtn.getAttribute('data-ls-set-tint') !== 'off');
        return;
      }

      var accentBtn = event.target.closest('[data-ls-accent-sample]');
      if (accentBtn && window.LS.setAccent) {
        window.LS.setAccent(accentBtn.getAttribute('data-ls-accent-sample'));
        return;
      }

      /* 标签关闭：示例里直接移除元素 */
      var tagClose = event.target.closest('.ls-tag-close');
      if (tagClose && tagClose.hasAttribute('data-ls-demo')) {
        tagClose.parentElement.remove();
        return;
      }

      /* 评分由 LS.initComponents 接管（点击 / 键盘 / 事件），这里只演示外部监听 */

      /* 树形：点箭头展开 / 收起 */
      var toggle = event.target.closest('[data-ls-tree-toggle]');
      if (toggle) {
        var node = toggle.closest('.ls-tree-node');
        var next = node.nextElementSibling;
        node.classList.toggle('open');
        if (next && next.classList.contains('ls-tree')) next.hidden = !node.classList.contains('open');
        return;
      }

      /* 回到顶部 */
      var top = event.target.closest('[data-ls-backtop]');
      if (top) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      var loadBtn = event.target.closest('[data-ls-loading-demo]');
      if (loadBtn && window.LS.setLoading) {
        var selector = loadBtn.getAttribute('data-ls-loading-demo');
        var target = selector === 'self' ? loadBtn : document.querySelector(selector);
        if (target) {
          window.LS.setLoading(target, true, {
            text: loadBtn.getAttribute('data-ls-loading-text') || '加载中',
            delay: Number(loadBtn.getAttribute('data-ls-loading-delay')) || 120
          });
          window.setTimeout(function () {
            window.LS.setLoading(target, false);
          }, Number(loadBtn.getAttribute('data-ls-loading-ms')) || 1800);
        }
      }
    });

    /* 滑块：把进度写进 CSS 变量，轨道按当前值染色 */
    document.querySelectorAll('[data-ls-range]').forEach(function (range) {
      function paint() {
        var min = Number(range.min || 0);
        var max = Number(range.max || 100);
        var percent = ((range.value - min) / (max - min)) * 100;
        range.style.setProperty('--ls-range-fill', percent + '%');
        var out = range.parentElement.querySelector('[data-ls-range-value]');
        if (out) out.textContent = range.value;
      }
      range.style.setProperty('--ls-range-fill', '40%');
      range.addEventListener('input', paint);
      paint();
    });

    /* 上传区：拖入文件只更新文案，不真正上传 */
    document.querySelectorAll('[data-ls-upload]').forEach(function (zone) {
      var text = zone.querySelector('[data-ls-upload-text]');
      ['dragenter', 'dragover'].forEach(function (type) {
        zone.addEventListener(type, function (event) {
          event.preventDefault();
          zone.classList.add('dragging');
        });
      });
      ['dragleave', 'drop'].forEach(function (type) {
        zone.addEventListener(type, function (event) {
          event.preventDefault();
          zone.classList.remove('dragging');
        });
      });
      zone.addEventListener('drop', function (event) {
        var count = event.dataTransfer ? event.dataTransfer.files.length : 0;
        if (count && text) text.textContent = '已选择 ' + count + ' 个文件（演示，未上传）';
      });
    });

    /* 二维码版式 */
    document.querySelectorAll('[data-ls-qrcode]').forEach(paintQrCode);

    /* 回到顶部按钮的显隐 */
    var backtop = document.querySelector('[data-ls-backtop]');
    if (backtop) {
      var sync = function () {
        backtop.classList.toggle('show', window.scrollY > 220);
      };
      window.addEventListener('scroll', sync, { passive: true });
      sync();
    }

    /* 滚动监听：监听 .ls-spy-body 里的章节，同步左侧导航高亮 */
    document.querySelectorAll('[data-ls-scrollspy]').forEach(function (host) {
      var body = host.querySelector('.ls-spy-body');
      var links = Array.prototype.slice.call(host.querySelectorAll('.ls-spy-nav a'));
      var sections = body ? body.querySelectorAll('section[id]') : [];
      if (!body || !links.length || !sections.length) return;

      function mark(id) {
        links.forEach(function (link) {
          var on = link.getAttribute('href') === '#' + id;
          link.classList.toggle('active', on);
          if (on) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      }

      /* 取「当前可视区最上面那一段」作为高亮项：多段同时可见时，
         以进场顺序标记会跳到下方章节，与阅读位置不一致 */
      function syncActive() {
        var line = body.getBoundingClientRect().top + 4;
        var current = sections[0];
        Array.prototype.forEach.call(sections, function (section) {
          if (section.getBoundingClientRect().top - line <= 4) current = section;
        });
        mark(current.id);
      }

      var ticking = false;
      body.addEventListener(
        'scroll',
        function () {
          if (ticking) return;
          ticking = true;
          window.requestAnimationFrame(function () {
            syncActive();
            ticking = false;
          });
        },
        { passive: true }
      );

      var smooth = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      links.forEach(function (link) {
        link.addEventListener('click', function (event) {
          var target = body.querySelector(link.getAttribute('href'));
          if (!target) return;
          event.preventDefault();
          var offset = target.getBoundingClientRect().top - body.getBoundingClientRect().top;
          body.scrollTo({ top: body.scrollTop + offset, behavior: smooth });
          mark(link.getAttribute('href').slice(1));
        });
      });

      syncActive();
    });
  }

  function boot() {
    renderIndex();
    renderPage();
    renderIconGrid();
    bindActions();

    /* 调色盘页展示当前主色 */
    document.querySelectorAll('[data-ls-accent-value]').forEach(function (host) {
      host.textContent = window.LS && window.LS.getAccent ? window.LS.getAccent() : '';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.LS_DOCS = { groups: GROUPS, docs: DOCS.slice(), href: docHref };
})(window, document);
