/* ==========================================================================
   玉聖府全站共用設定與元件腳本（common.js）
   修改此檔案即可同步更新全站 5 個頁面的導覽列、頁尾、聯絡資訊與共用互動功能
   ========================================================================== */
(function () {
  'use strict';

  /**
   * 1. 全站共用基本資料與導覽選單設定（改這裡就會同步更新全站 5 頁）
   */
  var SITE_CONFIG = {
    templeName: '玉聖府',
    logoSrc: './images/logo3.png',
    address: '彰化縣鹿港鎮頂番里鹿和路四段423巷58弄48號',
    phone: '04-7719238',
    phoneDisplay: '04-7719238',
    fontSizeStorageKey: 'yushengfu_font_size_v2',
    fontSizeOptions: [
      { key: 'base', label: '標準' },
      { key: 'lg', label: '放大' },
      { key: 'xl', label: '特大' }
    ],
    navItems: [
      { key: 'home', label: '首頁', href: './index.html' },
      { key: 'announcements', label: '最新活動', href: './announcements.html' },
      {
        key: 'public-info',
        label: '公開資訊',
        children: [
          { key: 'consultation', label: '問事時間', href: './consultation.html' },
          { key: 'worship-hours', label: '參拜時間', href: './worship-hours.html' }
        ]
      },
      { key: 'livestream-prize', label: '直播領獎教學', href: './livestream-prize.html' },
      { key: 'transit', label: '交通資訊', href: './index.html#transit', homeHref: '#transit', closeOnMobile: true }
    ],
    footerLinks: [
      { label: '首頁', href: './index.html' },
      { label: '最新活動', href: './announcements.html' },
      { label: '公開資訊：問事時間', href: './consultation.html' },
      { label: '公開資訊：參拜時間', href: './worship-hours.html' },
      { label: '直播領獎教學', href: './livestream-prize.html' }
    ],
    socialLinks: [
      { label: 'Facebook 官方粉絲專頁', url: 'https://www.facebook.com/yusheng.family' },
      { label: 'Facebook 官方社團', url: 'https://www.facebook.com/groups/766171623505265' }
    ]
  };

  /**
   * 2. 設定 Tailwind CSS 主題色票與字體（在 <body> 載入前執行）
   */
  window.tailwind = window.tailwind || {};
  window.tailwind.config = {
    theme: {
      extend: {
        colors: {
          ink: '#1C1A17',
          paper: '#F3ECDD',
          cinnabar: '#B3361E',
          gold: '#B08D3F',
          jade: '#46594A',
          smoke: '#8C8576'
        },
        fontFamily: {
          display: [
            'LXGWWenKaiMonoTC',
            '"Noto Serif TC"',
            '"Noto Sans Symbols 2"',
            '"Noto Sans Symbols"',
            '"Apple Color Emoji"',
            '"Segoe UI Emoji"',
            '"Segoe UI Symbol"',
            '"Noto Color Emoji"',
            'serif'
          ],
          body: [
            'LXGWWenKaiMonoTC',
            '"Noto Sans TC"',
            '"Noto Sans Symbols 2"',
            '"Noto Sans Symbols"',
            '"Apple Color Emoji"',
            '"Segoe UI Emoji"',
            '"Segoe UI Symbol"',
            '"Noto Color Emoji"',
            'sans-serif'
          ],
          chen: ['LXGWWenKaiMonoTC', '"Noto Serif TC"', 'serif'],
          seal: ['LXGWWenKaiMonoTC', '"Noto Serif TC"', 'serif'],
          Bakudai: ['LXGWWenKaiMonoTC', '"Noto Serif TC"', 'serif']
        },
        letterSpacing: {
          wider2: '0.25em'
        }
      }
    }
  };

  /**
   * 3. 頁面載入前立即套用儲存的字級設定，避免畫面閃動
   */
  function getSavedFontSize() {
    try {
      var val = localStorage.getItem(SITE_CONFIG.fontSizeStorageKey);
      return (val === 'lg' || val === 'xl') ? val : 'base';
    } catch (e) {
      return 'base';
    }
  }

  function applyRootFontSize(size) {
    if (size === 'lg' || size === 'xl') {
      document.documentElement.setAttribute('data-font-size', size);
    } else {
      document.documentElement.removeAttribute('data-font-size');
      size = 'base';
    }
    return size;
  }

  applyRootFontSize(getSavedFontSize());

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * 4. 產生共用頂部導覽列（<header>）
   */
  function renderSiteHeader(activePage) {
    var host = document.getElementById('site-header');
    if (!host) return;

    var isHome = activePage === 'home';
    var logoHref = isHome ? '#top' : './index.html';

    var desktopItemsHtml = SITE_CONFIG.navItems.map(function (item) {
      if (item.children && item.children.length) {
        var groupActive = item.children.some(function (c) { return c.key === activePage; });
        var btnCls = groupActive ? 'text-gold font-bold' : 'text-paper/85 hover:text-gold';
        var childrenHtml = item.children.map(function (child) {
          var isChildActive = child.key === activePage;
          var childCls = isChildActive
            ? 'bg-gold/15 font-bold text-gold'
            : 'text-paper/85 hover:bg-gold/10 hover:text-gold';
          var ariaCurr = isChildActive ? ' aria-current="page"' : '';
          return (
            '<li>' +
              '<a href="' + escHtml(child.href) + '" class="block whitespace-nowrap px-5 py-2.5 text-base transition-colors ' + childCls + '"' + ariaCurr + '>' +
                escHtml(child.label) +
              '</a>' +
            '</li>'
          );
        }).join('');

        return (
          '<li class="relative" id="public-dropdown-wrapper">' +
            '<button type="button" id="public-dropdown-btn" class="inline-flex items-center gap-1.5 whitespace-nowrap py-2 transition-colors ' + btnCls + '" aria-expanded="false" aria-haspopup="true" aria-controls="public-dropdown-menu">' +
              '<span>' + escHtml(item.label) + '</span>' +
              '<svg id="public-dropdown-arrow" class="h-4 w-4 transition-transform duration-200" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">' +
                '<path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd" />' +
              '</svg>' +
            '</button>' +
            '<div id="public-dropdown-menu" class="absolute left-0 top-full hidden pt-2">' +
              '<ul class="min-w-[11rem] rounded-sm border border-gold/25 bg-ink/95 py-2 shadow-xl">' +
                childrenHtml +
              '</ul>' +
            '</div>' +
          '</li>'
        );
      }

      var href = (isHome && item.homeHref) ? item.homeHref : item.href;
      var isActive = item.key === activePage;
      var linkCls = isActive
        ? 'border-b-2 border-gold font-bold text-gold'
        : 'text-paper/85 hover:text-gold';
      var ariaCurr = isActive ? ' aria-current="page"' : '';

      return (
        '<li>' +
          '<a href="' + escHtml(href) + '" class="whitespace-nowrap py-2 transition-colors ' + linkCls + '"' + ariaCurr + '>' +
            escHtml(item.label) +
          '</a>' +
        '</li>'
      );
    }).join('');

    var mobileItemsHtml = SITE_CONFIG.navItems.map(function (item) {
      if (item.children && item.children.length) {
        var subHtml = item.children.map(function (child) {
          var isChildActive = child.key === activePage;
          var childCls = isChildActive ? 'font-bold text-gold' : 'text-paper/85 hover:text-gold';
          var ariaCurr = isChildActive ? ' aria-current="page"' : '';
          return (
            '<li>' +
              '<a href="' + escHtml(child.href) + '" class="block py-2 ' + childCls + '"' + ariaCurr + '>' +
                escHtml(child.label) +
              '</a>' +
            '</li>'
          );
        }).join('');

        return (
          '<li class="pt-2">' +
            '<p class="py-1 text-xs font-bold tracking-wider2 text-gold">' + escHtml(item.label) + '</p>' +
            '<ul class="ml-3 border-l border-gold/25 pl-4">' + subHtml + '</ul>' +
          '</li>'
        );
      }

      var href = (isHome && item.homeHref) ? item.homeHref : item.href;
      var isActive = item.key === activePage;
      var mCls = isActive ? 'font-bold text-gold' : 'text-paper/85 hover:text-gold';
      var ariaCurr = isActive ? ' aria-current="page"' : '';
      var closeAttr = item.closeOnMobile ? ' data-mobile-close' : '';

      return (
        '<li>' +
          '<a href="' + escHtml(href) + '" class="block py-2.5 ' + mCls + '"' + ariaCurr + closeAttr + '>' +
            escHtml(item.label) +
          '</a>' +
        '</li>'
      );
    }).join('');

    var desktopFontBtnsHtml = SITE_CONFIG.fontSizeOptions.map(function (opt) {
      return '<button type="button" data-font-btn="' + opt.key + '" class="rounded-sm px-2 py-1 text-paper/80 transition-colors hover:text-gold">' + escHtml(opt.label) + '</button>';
    }).join('');

    var mobileFontBtnsHtml = SITE_CONFIG.fontSizeOptions.map(function (opt) {
      return '<button type="button" data-font-btn="' + opt.key + '" class="rounded-sm border border-gold/30 px-2.5 py-1">' + escHtml(opt.label) + '</button>';
    }).join('');

    host.innerHTML =
      '<header class="sticky top-0 z-50 border-b border-gold/20 bg-ink/95 backdrop-blur">' +
        '<nav class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 md:py-6" aria-label="主導覽列">' +
          '<a href="' + escHtml(logoHref) + '" class="flex shrink-0 items-center gap-3 font-display text-xl font-bold tracking-wider2 text-paper">' +
            '<img src="' + escHtml(SITE_CONFIG.logoSrc) + '" alt="' + escHtml(SITE_CONFIG.templeName) + '" class="h-11 w-auto object-contain md:h-12" onerror="this.style.display=\'none\';this.nextElementSibling.classList.remove(\'hidden\');" />' +
            '<span class="hidden text-gold">' + escHtml(SITE_CONFIG.templeName) + '</span>' +
          '</a>' +
          '<ul class="hidden items-center gap-6 font-body text-base tracking-wide lg:gap-8 lg:text-lg md:flex">' +
            desktopItemsHtml +
          '</ul>' +
          '<div class="flex items-center gap-3">' +
            '<div class="hidden items-center rounded-sm border border-gold/30 p-0.5 text-xs sm:flex" role="group" aria-label="字體大小切換">' +
              desktopFontBtnsHtml +
            '</div>' +
            '<button type="button" id="mobile-menu-btn" class="rounded-sm p-2 text-paper md:hidden" aria-expanded="false" aria-controls="mobile-menu" aria-label="切換導覽選單">' +
              '<svg id="mobile-icon-open" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 6h18M3 12h18M3 18h18" /></svg>' +
              '<svg id="mobile-icon-close" class="hidden" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 6l12 12M18 6l-12 12" /></svg>' +
            '</button>' +
          '</div>' +
        '</nav>' +
        '<div id="mobile-menu" class="hidden border-t border-gold/20 bg-ink px-6 py-4 md:hidden">' +
          '<ul class="flex flex-col gap-1 font-body text-base">' +
            mobileItemsHtml +
          '</ul>' +
          '<div class="mt-4 flex flex-wrap items-center gap-2 border-t border-gold/15 pt-4 text-xs text-paper/70">' +
            '<span>字體大小：</span>' +
            mobileFontBtnsHtml +
          '</div>' +
        '</div>' +
      '</header>';
  }

  /**
   * 5. 產生共用頁尾（<footer>）
   */
  function renderSiteFooter() {
    var host = document.getElementById('site-footer');
    if (!host) return;

    var year = new Date().getFullYear();
    var quickLinksHtml = SITE_CONFIG.footerLinks.map(function (link) {
      return '<a href="' + escHtml(link.href) + '" class="transition-colors hover:text-gold">' + escHtml(link.label) + '</a>';
    }).join('');

    var socialLinksHtml = SITE_CONFIG.socialLinks.map(function (s) {
      return (
        '<a href="' + escHtml(s.url) + '" target="_blank" rel="noopener noreferrer" class="rounded-sm border border-gold/25 px-3 py-1 text-gold/90 transition-colors hover:border-gold hover:bg-gold/10">' +
          escHtml(s.label) + ' ↗' +
        '</a>'
      );
    }).join('');

    host.innerHTML =
      '<footer class="border-t border-gold/15 bg-ink px-6 py-12 text-center text-paper/60">' +
        '<div class="mx-auto max-w-5xl">' +
          '<p class="font-display text-lg font-bold tracking-wider2 text-gold">' + escHtml(SITE_CONFIG.templeName) + '</p>' +
          '<p class="mt-2 font-body text-xs tracking-wide text-paper/70">' +
            escHtml(SITE_CONFIG.address) + ' ｜ ' +
            '<a href="tel:' + escHtml(SITE_CONFIG.phone) + '" class="transition-colors hover:text-gold">' + escHtml(SITE_CONFIG.phoneDisplay) + '</a>' +
          '</p>' +
          '<nav class="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 font-body text-xs text-paper/75" aria-label="頁尾快速連結">' +
            quickLinksHtml +
          '</nav>' +
          '<div class="mt-4 flex flex-wrap justify-center gap-3 text-xs">' +
            socialLinksHtml +
          '</div>' +
          '<p class="mt-6 font-body text-xs text-paper/45">© ' + year + ' ' + escHtml(SITE_CONFIG.templeName) + ' All Rights Reserved.</p>' +
        '</div>' +
      '</footer>';
  }

  /**
   * 6. 綁定全站共用互動（導覽列下拉、手機選單、字級按鈕、香煙線動畫、FAQ 手風琴）
   */
  function initSharedInteractions() {
    var dropWrapper = document.getElementById('public-dropdown-wrapper');
    var dropBtn = document.getElementById('public-dropdown-btn');
    var dropMenu = document.getElementById('public-dropdown-menu');
    var dropArrow = document.getElementById('public-dropdown-arrow');

    function setDropdown(open) {
      if (!dropMenu || !dropBtn) return;
      dropMenu.classList.toggle('hidden', !open);
      dropBtn.setAttribute('aria-expanded', String(open));
      if (dropArrow) dropArrow.classList.toggle('rotate-180', open);
    }

    if (dropWrapper && dropBtn && dropMenu) {
      dropWrapper.addEventListener('mouseenter', function () { setDropdown(true); });
      dropWrapper.addEventListener('mouseleave', function () { setDropdown(false); });
      dropBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        setDropdown(dropMenu.classList.contains('hidden'));
      });
      document.addEventListener('click', function (e) {
        if (!dropWrapper.contains(e.target)) setDropdown(false);
      });
    }

    var mobileBtn = document.getElementById('mobile-menu-btn');
    var mobileMenu = document.getElementById('mobile-menu');
    var iconOpen = document.getElementById('mobile-icon-open');
    var iconClose = document.getElementById('mobile-icon-close');

    function setMobileMenu(open) {
      if (!mobileMenu || !mobileBtn) return;
      mobileMenu.classList.toggle('hidden', !open);
      mobileBtn.setAttribute('aria-expanded', String(open));
      if (iconOpen) iconOpen.classList.toggle('hidden', open);
      if (iconClose) iconClose.classList.toggle('hidden', !open);
    }

    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', function () {
        setMobileMenu(mobileMenu.classList.contains('hidden'));
      });
      mobileMenu.querySelectorAll('[data-mobile-close]').forEach(function (el) {
        el.addEventListener('click', function () { setMobileMenu(false); });
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setDropdown(false);
        setMobileMenu(false);
      }
    });

    var fontBtns = document.querySelectorAll('[data-font-btn]');
    function updateFontSize(size) {
      var applied = applyRootFontSize(size);
      try { localStorage.setItem(SITE_CONFIG.fontSizeStorageKey, applied); } catch (e) {}
      fontBtns.forEach(function (btn) {
        var active = btn.getAttribute('data-font-btn') === applied;
        btn.classList.toggle('bg-gold', active);
        btn.classList.toggle('text-ink', active);
        btn.classList.toggle('font-bold', active);
      });
    }

    updateFontSize(getSavedFontSize());
    fontBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        updateFontSize(btn.getAttribute('data-font-btn'));
      });
    });

    var paths = document.querySelectorAll('.incense-path');
    if (paths.length) {
      if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
            }
          });
        }, { threshold: 0.35 });
        paths.forEach(function (p) { observer.observe(p); });
      } else {
        paths.forEach(function (p) { p.classList.add('is-visible'); });
      }
    }

    document.querySelectorAll('[data-faq-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        var panel = btn.parentElement.querySelector('[data-faq-panel]');
        var icon = btn.querySelector('[data-faq-icon]');
        btn.setAttribute('aria-expanded', String(!expanded));
        if (panel) panel.classList.toggle('hidden', expanded);
        if (icon) icon.textContent = expanded ? '＋' : '－';
      });
    });
  }

  /**
   * 7. 共用工具函式（提供給最新活動與參拜動線頁面呼叫，避免重複撰寫）
   */
  function initLightbox() {
    var lightbox = document.getElementById('image-lightbox');
    var lightboxImg = document.getElementById('lightbox-img');
    var lightboxCaption = document.getElementById('lightbox-caption');
    var lightboxClose = document.getElementById('lightbox-close');

    function openLightbox(src, alt, caption) {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = src;
      lightboxImg.alt = alt || '';
      if (lightboxCaption) {
        lightboxCaption.textContent = caption || '';
        lightboxCaption.classList.toggle('hidden', !caption);
      }
      lightbox.classList.remove('hidden');
      lightbox.classList.add('flex');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      if (!lightbox || !lightboxImg) return;
      lightbox.classList.add('hidden');
      lightbox.classList.remove('flex');
      lightboxImg.src = '';
      document.body.style.overflow = '';
    }

    if (lightboxClose && lightbox) {
      lightboxClose.addEventListener('click', closeLightbox);
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
          closeLightbox();
        }
      });
    }

    return {
      openLightbox: openLightbox,
      closeLightbox: closeLightbox
    };
  }

  function appendRichTextWithLinks(container, rawText) {
    if (!rawText) return;
    var text = String(rawText);
    var tokenRegex = /\[([^\]\n]+)\]\((https?:\/\/[^\s()<>]+)\)|(https?:\/\/[A-Za-z0-9\-._~:/?#\[\]@!$&'()*+,;=%]+)/g;
    var lastIndex = 0;
    var match;

    function createLinkNode(url, label) {
      var a = document.createElement('a');
      a.href = url;
      a.textContent = label;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'text-cinnabar underline decoration-gold/80 underline-offset-4 transition-colors hover:text-gold break-all';
      return a;
    }

    function trimTrailingPunctuation(url) {
      var trailing = '';
      while (url.length > 0) {
        var lastChar = url.charAt(url.length - 1);
        if (/[.,;:!?\]}>]/.test(lastChar)) {
          trailing = lastChar + trailing;
          url = url.slice(0, -1);
        } else if (lastChar === ')') {
          var openCount = (url.match(/\(/g) || []).length;
          var closeCount = (url.match(/\)/g) || []).length;
          if (closeCount > openCount) {
            trailing = ')' + trailing;
            url = url.slice(0, -1);
          } else {
            break;
          }
        } else {
          break;
        }
      }
      return { url: url, trailing: trailing };
    }

    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        container.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }
      if (match[1] && match[2]) {
        container.appendChild(createLinkNode(match[2], match[1]));
      } else if (match[3]) {
        var trimmed = trimTrailingPunctuation(match[3]);
        if (trimmed.url) {
          container.appendChild(createLinkNode(trimmed.url, trimmed.url));
        }
        if (trimmed.trailing) {
          container.appendChild(document.createTextNode(trimmed.trailing));
        }
      }
      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      container.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  function bootstrap() {
    if (!document.querySelector('.body-background')) {
      var bg = document.createElement('div');
      bg.className = 'body-background';
      bg.setAttribute('aria-hidden', 'true');
      document.body.insertBefore(bg, document.body.firstChild);
    }

    var activePage = document.body.getAttribute('data-page') || 'home';
    renderSiteHeader(activePage);
    renderSiteFooter();
    initSharedInteractions();

    var lb = initLightbox();
    window.YushengfuCommon = {
      config: SITE_CONFIG,
      openLightbox: lb.openLightbox,
      closeLightbox: lb.closeLightbox,
      appendRichTextWithLinks: appendRichTextWithLinks
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
