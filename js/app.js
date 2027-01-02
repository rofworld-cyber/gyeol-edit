/* =========================================================
   결 편집숍 (GYEOL · Living & Craft Edit) — app.js
   데이터: data/products.js (window.CATALOG_DATA) 또는 data/products.json
   모든 판매처(쿠팡·G마켓)의 공식 링크가 있는 상품만 활성 <a rel="sponsored ...">로 열고,
   하나라도 비어 있으면 두 버튼 모두 "링크 발급 대기"로 둔다.
   ========================================================= */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var PRICE_NOTICE = '가격과 재고, 배송 조건은 각 판매처의 실시간 결제 화면을 기준으로 확인해 주세요.';
  var PARTNER_REL = 'sponsored nofollow noopener noreferrer';

  /* ---------- 미니멀 카테고리 라인 아이콘 (인라인 SVG) ---------- */
  var ICONS = {
    gaiwan:
      '<ellipse cx="60" cy="88" rx="34" ry="7"/>' +
      '<path d="M36 56c0 16 11 27 24 27s24-11 24-27"/>' +
      '<path d="M32 56h56"/>' +
      '<path d="M40 56c2-11 10-17 20-17s18 6 20 17"/>' +
      '<circle cx="60" cy="33" r="4"/>',
    pitcher:
      '<path d="M28 50h34l4 22a8 8 0 0 1-8 9H34a8 8 0 0 1-8-9z"/>' +
      '<path d="M28 53l-7-6"/>' +
      '<path d="M66 58c10 0 11 15 0 19"/>' +
      '<circle cx="42" cy="58" r="1" fill="currentColor" stroke="none"/>' +
      '<circle cx="47" cy="61" r="1" fill="currentColor" stroke="none"/>' +
      '<circle cx="48" cy="55" r="1" fill="currentColor" stroke="none"/>' +
      '<circle cx="42" cy="64" r="1" fill="currentColor" stroke="none"/>' +
      '<path d="M82 72h22c0 8-4 14-11 14s-11-6-11-14z"/>' +
      '<path d="M78 92c4 2 8 3 15 3s11-1 15-3"/>',
    vase:
      '<path d="M48 42c-2 9-11 15-11 29 0 14 9 23 23 23s23-9 23-23c0-14-9-20-11-29"/>' +
      '<path d="M48 42h24"/>' +
      '<path d="M60 42c0-11 3-18 9-25"/>' +
      '<path d="M64 30c6-2 10 0 12 4-5 1-9 0-12-4z"/>' +
      '<path d="M60 22c-5-1-8 1-10 5 4 1 8 0 10-5z"/>',
    tray:
      '<path d="M24 72c0-13 12-20 27-20 17 0 32 4 36 15 4 11-7 21-30 21-24 0-33-6-33-16z"/>' +
      '<path d="M34 72c0-8 8-12 18-12 11 0 21 2 24 9 2 7-5 13-21 13-15 0-21-4-21-10z" opacity=".45"/>' +
      '<circle cx="86" cy="42" r="10"/>' +
      '<circle cx="86" cy="42" r="5.5"/>',
    holder:
      '<ellipse cx="60" cy="78" rx="30" ry="7"/>' +
      '<path d="M30 78c0 9 13 15 30 15s30-6 30-15"/>' +
      '<path d="M56 74L76 32"/>' +
      '<circle cx="77" cy="30" r="2.4" fill="currentColor" stroke="none"/>' +
      '<path d="M82 24c4-3-2-7 2-11"/>' +
      '<path d="M89 20c3-2-1-5 2-8"/>' +
      '<circle cx="52" cy="80" r="1.4" fill="currentColor" stroke="none"/>' +
      '<circle cx="64" cy="82" r="1.1" fill="currentColor" stroke="none"/>',
    sticks:
      '<ellipse cx="60" cy="86" rx="26" ry="6"/>' +
      '<path d="M51 85l1-19h16l1 19"/>' +
      '<path d="M56 66L44 30"/>' +
      '<path d="M60 66V24"/>' +
      '<path d="M64 66l12-36"/>' +
      '<circle cx="44" cy="30" r="2" fill="currentColor" stroke="none"/>' +
      '<circle cx="60" cy="24" r="2" fill="currentColor" stroke="none"/>' +
      '<circle cx="76" cy="30" r="2" fill="currentColor" stroke="none"/>',
    bowl:
      '<path d="M30 68h60"/>' +
      '<path d="M32 68c0 13 12 22 28 22s28-9 28-22"/>' +
      '<path d="M54 92h12"/>' +
      '<path d="M36 46h48"/>' +
      '<path d="M38 46c0 11 9 18 22 18s22-7 22-18"/>',
    mug:
      '<ellipse cx="60" cy="86" rx="34" ry="6"/>' +
      '<path d="M38 50h36v22a11 11 0 0 1-11 11H49a11 11 0 0 1-11-11z"/>' +
      '<path d="M74 57c11 0 12 17-1 19"/>' +
      '<path d="M50 41c3-4-3-7 0-11"/>' +
      '<path d="M62 41c3-4-3-7 0-11"/>',
    woodtray:
      '<rect x="22" y="48" width="76" height="32" rx="8"/>' +
      '<rect x="29" y="54" width="62" height="20" rx="5" opacity=".45"/>' +
      '<path d="M22 56c-5 0-5 10 0 10"/>' +
      '<path d="M98 56c5 0 5 10 0 10"/>' +
      '<path d="M40 62c6-3 12 3 18 0s12-3 18 0"/>' +
      '<path d="M46 69c5-2 10 2 15 0s10-2 15 0" opacity=".6"/>',
    coaster:
      '<circle cx="68" cy="50" r="20" opacity=".45"/>' +
      '<circle cx="52" cy="62" r="20"/>' +
      '<path d="M37 55c9 4 21 4 30 0"/>' +
      '<path d="M34 63c11 3 25 3 36 0"/>' +
      '<path d="M37 71c9-4 21-4 30 0"/>',
    dishwasher:
      '<rect x="26" y="20" width="68" height="80" rx="7"/>' +
      '<path d="M26 38h68"/>' +
      '<circle cx="38" cy="29" r="2.2" fill="currentColor" stroke="none"/>' +
      '<circle cx="47" cy="29" r="2.2" fill="currentColor" stroke="none"/>' +
      '<circle cx="60" cy="66" r="21"/>' +
      '<path d="M52 56c2 3 2 6 0 9"/>' +
      '<path d="M60 53c2 4 2 8 0 12"/>' +
      '<path d="M68 56c2 3 2 6 0 9"/>' +
      '<path d="M44 98h32"/>',
    microwave:
      '<rect x="18" y="34" width="84" height="52" rx="7"/>' +
      '<rect x="28" y="44" width="46" height="32" rx="3"/>' +
      '<path d="M44 52c-4 5 4 9 0 14"/>' +
      '<path d="M56 52c-4 5 4 9 0 14"/>' +
      '<circle cx="86" cy="50" r="2.4" fill="currentColor" stroke="none"/>' +
      '<circle cx="86" cy="61" r="2.4" fill="currentColor" stroke="none"/>' +
      '<path d="M26 86h68" opacity=".5"/>' +
      '<path d="M36 86v4M52 86v4M68 86v4M84 86v4" opacity=".5"/>',
    oven:
      '<path d="M62 24c8 14 20 22 20 38 0 13-9 24-22 24S38 75 38 62c0-9 4-15 10-21 1 8 3 11 7 13-1-11 3-21 7-30z"/>' +
      '<path d="M60 86c-6 0-11-4-11-10 0-5 3-8 6-11 1 4 2 5 4 6 0-4 1-7 3-10 2 5 9 9 9 15 0 6-5 10-11 10z" opacity=".45"/>' +
      '<path d="M30 104h60" opacity=".5"/>',
    food:
      '<path d="M30 84c0-30 22-52 58-54 2 36-18 60-48 60-4 0-8-1-10-6z"/>' +
      '<path d="M34 82c12-16 24-26 42-34"/>' +
      '<path d="M44 72c2-8 6-14 12-18"/>' +
      '<path d="M64 62c1-6 4-11 9-14" opacity=".55"/>'
  };

  /* 카테고리 대표 도판 아이콘 매핑 (히어로 도판 콜라주·소재 관리표용) */
  var CATEGORY_ICONS = {
    tea: 'gaiwan',
    ceramic: 'vase',
    tableware: 'bowl',
    incense: 'holder',
    wood: 'woodtray'
  };

  /* 상품 카테고리 → 소재·관리 비교표 열 매핑 (테이블웨어는 도자기·세라믹군) */
  var MATERIAL_MAP = {
    tea: 'glass',
    ceramic: 'ceramic',
    tableware: 'ceramic',
    incense: 'incense',
    wood: 'wood'
  };

  /* 소재·관리 비교표 행 정의 */
  var MATRIX_ROWS = [
    { key: 'space', label: '어울리는 공간' },
    { key: 'care', label: '일상 세척·관리' },
    { key: 'caution', label: '주의할 점' },
    { key: 'tip', label: '오래 쓰는 팁' },
    { key: 'match', label: '잘 맞는 품목' }
  ];

  var state = {
    data: null,
    category: 'all',
    sort: 'recommended',
    modalProductId: null,
    compareGroupId: null,
    lastFocused: null
  };

  var revealObserver = null;
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
    );
  }

  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function $all(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function pad2(num) {
    var n = String(num == null ? '' : num);
    return n.length < 2 ? ('0' + n) : n;
  }

  function safeTone(value) {
    var v = String(value == null ? '' : value).trim();
    return /^#[0-9a-fA-F]{3,8}$/.test(v) ? v : '#d9cfbf';
  }

  function findProduct(productId) {
    var list = (state.data && state.data.products) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === productId) return list[i];
    }
    return null;
  }

  function safeUrl(url) {
    if (typeof url !== 'string') return '';
    var trimmed = url.trim();
    return /^https:\/\/[^\s"'<>]+$/i.test(trimmed) ? trimmed : '';
  }

  function observeReveals(scope) {
    $all('[data-reveal]:not(.is-in)', scope || document).forEach(function (el) {
      if (revealObserver) revealObserver.observe(el);
      else el.classList.add('is-in');
    });
  }

  function categoryInfo(id) {
    var cats = (state.data && state.data.categories) || [];
    for (var i = 0; i < cats.length; i++) {
      if (cats[i].id === id) return cats[i];
    }
    return { id: id, label: id, en: '' };
  }

  function materialInfo(categoryId) {
    var cols = (state.data && state.data.materialMatrix) || [];
    var want = MATERIAL_MAP[categoryId] || categoryId;
    for (var i = 0; i < cols.length; i++) {
      if (cols[i].id === want || cols[i].category === want) return cols[i];
    }
    return null;
  }

  /* 같은 질문(pickByNeed) 안에서 이 상품의 비교 상대를 찾는다 */
  function pickContextFor(productId) {
    var picks = (state.data && state.data.pickByNeed) || [];
    for (var i = 0; i < picks.length; i++) {
      var opts = picks[i].options || [];
      var mine = null;
      var sibling = null;
      for (var j = 0; j < opts.length; j++) {
        if (opts[j].productId === productId) mine = opts[j];
        else if (!sibling) sibling = opts[j];
      }
      if (mine && sibling) return { pick: picks[i], mine: mine, sibling: sibling };
    }
    return null;
  }

  function partnersFor(product) {
    var partners = (state.data && state.data.partners) || [];
    if (product && Array.isArray(product.partnerIds) && product.partnerIds.length) {
      return partners.filter(function (pt) {
        return product.partnerIds.indexOf(pt.id) !== -1;
      });
    }
    return partners;
  }

  /* 발급 창구가 준 공식 호스트의 링크만 인정한다 */
  function partnerUrl(product, pt) {
    var url = safeUrl(product.links && product.links[pt.id]);
    return url && url.indexOf('https://' + pt.host + '/') === 0 ? url : '';
  }

  /* 두 판매처 링크가 모두 있어야 버튼을 연다 */
  function isReady(product) {
    var list = partnersFor(product);
    return list.length > 0 && list.every(function (pt) { return !!partnerUrl(product, pt); });
  }

  function statusInfo(product) {
    var live = isReady(product);
    var statuses = (state.data && state.data.statuses) || {};
    var key = live ? 'live' : 'link-pending';
    return statuses[key] || { label: key, tone: live ? 'live' : 'pending' };
  }

  function iconSvg(key) {
    var inner = ICONS[key] || ICONS.gaiwan;
    return (
      '<svg class="icon-art" viewBox="0 0 120 120" aria-hidden="true" focusable="false" ' +
      'fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">' +
      inner + '</svg>'
    );
  }

  /* ---------- Brand ---------- */
  function applyBrand() {
    var b = (state.data && state.data.brand) || {};
    $all('[data-brand]').forEach(function (el) {
      var key = el.getAttribute('data-brand');
      if (b[key]) el.textContent = b[key];
    });
    if (b.name) {
      var title = b.name + ' — 리빙·공예 제휴 큐레이션';
      if (b.latin) title += ' (' + b.latin + (b.latinSub ? ' · ' + b.latinSub : '') + ')';
      document.title = title;
      var bm = $('.brandmark');
      if (bm) bm.setAttribute('aria-label', b.name + ' 홈으로');
    }
  }

  /* ---------- Partner buttons (2열 제휴 가격 비교) ---------- */
  function partnerButtonsMarkup(product) {
    var ready = isReady(product);
    return partnersFor(product)
      .map(function (pt) {
        var cls = 'btn-partner btn-partner--' + String(pt.id).replace(/[^a-z0-9_-]/gi, '');
        if (ready) {
          var url = partnerUrl(product, pt);
          return (
            '<a class="' + cls + '" href="' + escapeHtml(url) + '" target="_blank" rel="' + PARTNER_REL + '"' +
            ' data-partner="' + escapeHtml(pt.id) + '" data-partner-state="live">' +
              '<span class="btn-partner__name">' + escapeHtml(pt.label) + '</span>' +
              '<span class="btn-partner__sub">' + escapeHtml(pt.activeLabel || '판매처에서 보기') +
                ' <span aria-hidden="true">↗</span></span>' +
              '<span class="sr-only">(새 창에서 열림)</span>' +
            '</a>'
          );
        }
        return (
          '<span class="' + cls + ' is-pending" aria-disabled="true" data-partner="' + escapeHtml(pt.id) + '" data-partner-state="pending">' +
            '<span class="btn-partner__name">' + escapeHtml(pt.label) + '</span>' +
            '<span class="btn-partner__sub">' + escapeHtml(pt.pendingLabel || '링크 발급 대기') + '</span>' +
          '</span>'
        );
      })
      .join('');
  }

  /* ---------- Hero visual: 카테고리 도판 5컷 + 이번 호 인덱스 ---------- */
  function renderHeroVisual() {
    var collage = $('#hero-collage');
    var index = $('#hero-index');
    if (!collage) return;
    var hero = state.data.hero || {};
    var cats = (state.data.categories || []).filter(function (c) { return c.id !== 'all'; });
    var products = state.data.products || [];

    collage.innerHTML = cats
      .map(function (cat, i) {
        return (
          '<div class="hero-plate hero-plate--' + (i + 1) + '" data-cat="' + escapeHtml(cat.id) + '">' +
            '<span class="hero-plate__no" aria-hidden="true">' + pad2(i + 1) + '</span>' +
            '<span class="hero-plate__art">' + iconSvg(CATEGORY_ICONS[cat.id] || 'gaiwan') + '</span>' +
            '<span class="hero-plate__label">' + escapeHtml(cat.label) + '</span>' +
            '<span class="hero-plate__en" aria-hidden="true">' + escapeHtml(cat.en || '') + '</span>' +
          '</div>'
        );
      })
      .join('');

    if (index) {
      index.innerHTML =
        '<div class="hero-index__head">' +
          '<p class="hero-index__en">' + escapeHtml(hero.indexEn || 'Index') + '</p>' +
          '<p class="hero-index__title">' + escapeHtml(hero.indexTitle || '이번 호 인덱스') + '</p>' +
        '</div>' +
        '<ul class="hero-index__list">' +
          cats
            .map(function (cat, i) {
              var count = products.filter(function (p) { return p.category === cat.id; }).length;
              return (
                '<li><button type="button" class="hero-index__row" data-jump-cat="' + escapeHtml(cat.id) + '"' +
                  ' aria-label="' + escapeHtml(cat.label) + ' ' + count + '종, 큐레이션에서 보기">' +
                  '<span class="hero-index__no" aria-hidden="true">' + pad2(i + 1) + '</span>' +
                  '<span class="hero-index__name">' + escapeHtml(cat.label) + '</span>' +
                  '<span class="hero-index__count">' + count + '종 <span aria-hidden="true">→</span></span>' +
                '</button></li>'
              );
            })
            .join('') +
        '</ul>' +
        '<p class="hero-index__note">' + escapeHtml(hero.indexNote || '') + '</p>';
    }
  }

  /* ---------- Pick by Need: 상황별 바로 고르기 ---------- */
  function renderPicks() {
    var mount = $('#picks-grid');
    if (!mount) return;
    var items = state.data.pickByNeed || [];

    mount.innerHTML = items
      .map(function (item) {
        var cat = categoryInfo(item.category);
        var options = (item.options || [])
          .map(function (opt) {
            return (
              '<li class="pick-option' + (opt.recommended ? ' is-recommended' : '') + '">' +
                '<p class="pick-option__when">' + escapeHtml(opt.when) +
                  (opt.recommended ? ' <span class="pick-option__badge">먼저 볼 쪽</span>' : '') + '</p>' +
                '<button type="button" class="pick-card__product" data-open="' + escapeHtml(opt.productId) + '" aria-haspopup="dialog">' +
                  '<span>' + escapeHtml(opt.label) + '</span><span class="pick-card__arrow" aria-hidden="true">→</span>' +
                  '<span class="sr-only"> 상세 보기</span>' +
                '</button>' +
                '<dl class="pick-option__notes">' +
                  '<div><dt>좋은 점</dt><dd>' + escapeHtml(opt.good) + '</dd></div>' +
                  '<div><dt>아쉬운 점</dt><dd>' + escapeHtml(opt.trade) + '</dd></div>' +
                '</dl>' +
              '</li>'
            );
          })
          .join('');

        return (
          '<article class="pick-card" data-reveal data-pick="' + escapeHtml(item.id) + '" data-cat="' + escapeHtml(item.category) + '">' +
            '<p class="pick-card__kicker">' + escapeHtml(item.index) + ' · ' + escapeHtml(cat.label) + '</p>' +
            '<h3 class="pick-card__need">' + escapeHtml(item.question) + '</h3>' +
            '<ul class="pick-options">' + options + '</ul>' +
            '<p class="pick-card__skip"><strong>둘 다 건너뛸 때</strong> ' + escapeHtml(item.skipIf) + '</p>' +
          '</article>'
        );
      })
      .join('');

    observeReveals(mount);
  }

  /* ---------- Material & Care Matrix: 소재·관리 한눈 비교표 ---------- */
  function renderMatrix() {
    var root = $('#matrix-root');
    if (!root) return;
    var cols = state.data.materialMatrix || [];
    if (!cols.length) {
      root.innerHTML = '';
      return;
    }

    var head =
      '<tr>' +
        '<td class="matrix__corner"><span class="matrix__corner-en">Compare</span><span>소재군</span></td>' +
        cols
          .map(function (col, i) {
            return (
              '<th scope="col" class="matrix__col-head" data-cat="' + escapeHtml(col.category) + '">' +
                '<span class="matrix__col-no" aria-hidden="true">' + pad2(i + 1) + '</span>' +
                '<span class="matrix__col-icon">' + iconSvg(col.icon || CATEGORY_ICONS[col.category] || 'gaiwan') + '</span>' +
                '<span class="matrix__col-name">' + escapeHtml(col.name) + '</span>' +
                '<span class="matrix__col-en" aria-hidden="true">' + escapeHtml(col.en || '') + '</span>' +
              '</th>'
            );
          })
          .join('') +
      '</tr>';

    var body = MATRIX_ROWS.map(function (row) {
      return (
        '<tr>' +
          '<th scope="row" class="matrix__row-head">' + escapeHtml(row.label) + '</th>' +
          cols
            .map(function (col) {
              return (
                '<td class="matrix__cell matrix__cell--' + row.key + '">' +
                  escapeHtml(col[row.key] || '') +
                '</td>'
              );
            })
            .join('') +
        '</tr>'
      );
    }).join('');

    var table =
      '<div class="matrix__table-wrap">' +
        '<table class="matrix__table">' +
          '<caption class="sr-only">소재군별 어울리는 공간, 일상 세척·관리, 주의할 점, 오래 쓰는 팁, 잘 맞는 품목 비교표</caption>' +
          '<thead>' + head + '</thead>' +
          '<tbody>' + body + '</tbody>' +
        '</table>' +
      '</div>';

    var cards =
      '<div class="matrix__cards">' +
        cols
          .map(function (col, i) {
            var rows = MATRIX_ROWS.map(function (row) {
              return (
                '<div class="matrix-card__row matrix-card__row--' + row.key + '">' +
                  '<dt>' + escapeHtml(row.label) + '</dt>' +
                  '<dd>' + escapeHtml(col[row.key] || '') + '</dd>' +
                '</div>'
              );
            }).join('');
            return (
              '<article class="matrix-card" data-reveal data-cat="' + escapeHtml(col.category) + '">' +
                '<header class="matrix-card__head">' +
                  '<span class="matrix-card__no" aria-hidden="true">' + pad2(i + 1) + '</span>' +
                  '<span class="matrix-card__icon">' + iconSvg(col.icon || CATEGORY_ICONS[col.category] || 'gaiwan') + '</span>' +
                  '<span class="matrix-card__titles">' +
                    '<span class="matrix-card__name">' + escapeHtml(col.name) + '</span>' +
                    '<span class="matrix-card__en" aria-hidden="true">' + escapeHtml(col.en || '') + '</span>' +
                  '</span>' +
                '</header>' +
                '<dl class="matrix-card__rows">' + rows + '</dl>' +
              '</article>'
            );
          })
          .join('') +
      '</div>';

    root.innerHTML = table + cards;
    observeReveals(root);
  }

  /* ---------- Pre-open Checklist: 링크 오픈 전 확인 체크리스트 ---------- */
  function renderPrecheck() {
    var mount = $('#precheck-list');
    if (!mount) return;
    var pre = state.data.precheck || {};
    var steps = pre.steps || [];
    mount.innerHTML = steps
      .map(function (step) {
        return (
          '<article class="precheck-card" data-reveal>' +
            '<p class="precheck-card__no" aria-hidden="true">' + escapeHtml(step.no) + '</p>' +
            '<h3 class="precheck-card__title">' + escapeHtml(step.title) + '</h3>' +
            '<p class="precheck-card__body">' + escapeHtml(step.body) + '</p>' +
            (step.anchor
              ? '<a class="precheck-card__link" href="' + escapeHtml(step.anchor) + '">' + escapeHtml(step.anchorLabel || '더 보기') + '</a>'
              : '') +
          '</article>'
        );
      })
      .join('');
    var note = $('#precheck-note');
    if (note) note.textContent = pre.note || '';
    observeReveals(mount);
  }

  /* ---------- FAQ: 고르기 전 체크 가이드 ---------- */
  function renderFaq() {
    var mount = $('#faq-list');
    if (!mount) return;
    var items = state.data.faq || [];
    mount.innerHTML = items
      .map(function (item) {
        return (
          '<article class="faq-card" data-reveal data-faq="' + escapeHtml(item.id) + '">' +
            '<p class="faq-card__no">' + escapeHtml(item.no || 'Q') + '</p>' +
            '<h3 class="faq-card__q">' + escapeHtml(item.question) + '</h3>' +
            '<p class="faq-card__a">' + escapeHtml(item.answer) + '</p>' +
          '</article>'
        );
      })
      .join('');
    observeReveals(mount);
  }

  /* ---------- 1) 신뢰 스펙 배지 (Fable Home 벤치마크) ---------- */
  function trustBadgesMarkup(product, extraClass) {
    var defs = (state.data && state.data.trustBadges) || {};
    var items = defs.items || [];
    var values = (product && product.trust) || {};
    if (!items.length) return '';
    var pendingValue = defs.pendingValue || '상세 확인';
    var naValue = defs.naValue || '해당 없음';
    var cells = items
      .map(function (item) {
        var value = values[item.key] || pendingValue;
        var tone = value === naValue ? 'na' : (value === pendingValue ? 'check' : 'ok');
        return (
          '<div class="trust-badge trust-badge--' + tone + '" role="listitem"' +
            ' aria-label="' + escapeHtml((item.label || '') + ': ' + value) + '"' +
            ' title="' + escapeHtml((item.label || '') + ' — ' + (item.desc || '')) + '">' +
            '<span class="trust-badge__icon" aria-hidden="true">' + iconSvg(item.icon) + '</span>' +
            '<span class="trust-badge__label" aria-hidden="true">' + escapeHtml(item.short || item.label || '') + '</span>' +
            '<span class="trust-badge__value" aria-hidden="true">' + escapeHtml(value) + '</span>' +
          '</div>'
        );
      })
      .join('');
    return (
      '<div class="trust-badges' + (extraClass ? ' ' + extraClass : '') + '" role="list" aria-label="사용 전 확인 배지">' +
        cells +
      '</div>'
    );
  }

  /* ---------- 4) 유약·소재 톤 스와치 (East Fork Pottery 벤치마크) ---------- */
  function swatchMarkup(product, extraClass) {
    var list = (product && product.swatches) || [];
    if (!list.length) return '';
    var pid = escapeHtml(product.id);
    var first = list[0];
    var buttons = list
      .map(function (s, i) {
        return (
          '<button type="button" class="swatch__btn' + (i === 0 ? ' is-active' : '') + '"' +
            ' data-swatch-btn="' + pid + '" data-swatch-id="' + escapeHtml(s.id) + '"' +
            ' aria-pressed="' + (i === 0 ? 'true' : 'false') + '"' +
            ' aria-label="' + escapeHtml(s.label) + '" title="' + escapeHtml(s.label) + '">' +
            '<span class="swatch__chip" style="--chip:' + escapeHtml(safeTone(s.tone)) + '" aria-hidden="true"></span>' +
          '</button>'
        );
      })
      .join('');
    return (
      '<div class="swatch' + (extraClass ? ' ' + extraClass : '') + '" data-swatch-root="' + pid + '">' +
        '<div class="swatch__head">' +
          '<span class="swatch__kicker">소재·유약</span>' +
          '<span class="swatch__name" data-swatch-name="' + pid + '">' + escapeHtml(first.label) + '</span>' +
          '<div class="swatch__buttons" role="group" aria-label="소재·유약 톤 보기">' + buttons + '</div>' +
        '</div>' +
        '<p class="swatch__desc" data-swatch-desc="' + pid + '">' + escapeHtml(first.desc) + '</p>' +
      '</div>'
    );
  }

  /* ---------- 2) 입문 가이드 3단계 + 수공예 편차 안내 (Astier de Villatte 벤치마크) ---------- */
  function renderStarterGuide() {
    var guide = (state.data && state.data.starterGuide) || {};
    var setText = function (selector, value) {
      var el = $(selector);
      if (el && value) el.textContent = value;
    };
    var titleEl = $('#starter-title');
    if (titleEl && guide.title) titleEl.innerHTML = escapeHtml(guide.title).replace(/\n/g, '<br>');
    setText('#starter-eyebrow-en', guide.eyebrowEn);
    setText('#starter-eyebrow', guide.eyebrow);
    setText('#starter-desc', guide.desc);

    var mount = $('#starter-steps');
    if (mount) {
      mount.innerHTML = (guide.steps || [])
        .map(function (step) {
          var links = (step.products || [])
            .map(function (pr) {
              return (
                '<button type="button" class="starter-step__product" data-open="' + escapeHtml(pr.id) + '" aria-haspopup="dialog">' +
                  '<span>' + escapeHtml(pr.label) + '</span>' +
                  '<span class="starter-step__arrow" aria-hidden="true">→</span>' +
                  '<span class="sr-only"> 상세 보기</span>' +
                '</button>'
              );
            })
            .join('');
          return (
            '<li class="starter-step" data-reveal>' +
              '<p class="starter-step__no">' +
                '<span class="starter-step__step">' + escapeHtml(step.no) + '</span>' +
                '<span class="starter-step__stage">' + escapeHtml(step.stage) + '</span>' +
              '</p>' +
              '<h3 class="starter-step__title">' + escapeHtml(step.title) + '</h3>' +
              '<p class="starter-step__when">' + escapeHtml(step.when) + '</p>' +
              '<p class="starter-step__body">' + escapeHtml(step.body) + '</p>' +
              '<p class="starter-step__check"><strong>확인</strong> ' + escapeHtml(step.check) + '</p>' +
              (links ? '<div class="starter-step__products">' + links + '</div>' : '') +
            '</li>'
          );
        })
        .join('');
      observeReveals(mount);
    }

    var noteMount = $('#craft-note');
    var note = guide.craftNote;
    if (noteMount && note) {
      var bullets = (note.bullets || [])
        .map(function (b) {
          return '<li>' + escapeHtml(b) + '</li>';
        })
        .join('');
      noteMount.innerHTML =
        '<p class="craft-note__eyebrow"><span class="craft-note__en">' + escapeHtml(note.eyebrowEn || '') + '</span>' +
          escapeHtml(note.eyebrow || '') + '</p>' +
        '<h3 class="craft-note__title" id="craft-note-title">' + escapeHtml(note.title) + '</h3>' +
        (note.body || [])
          .map(function (p) {
            return '<p class="craft-note__body">' + escapeHtml(p) + '</p>';
          })
          .join('') +
        (bullets ? '<ul class="craft-note__list">' + bullets + '</ul>' : '') +
        (note.note ? '<p class="craft-note__foot">' + escapeHtml(note.note) + '</p>' : '');
    }
  }

  /* ---------- 3) 흙·소성 비교 (도자기·자기·석기·백자) ---------- */
  function renderClayMatrix() {
    var root = $('#clay-matrix-root');
    if (!root) return;
    var clay = (state.data && state.data.clayMatrix) || {};
    var cols = clay.columns || [];
    var rows = clay.rows || [];
    if (!cols.length || !rows.length) return;

    var setText = function (selector, value) {
      var el = $(selector);
      if (el && value) el.textContent = value;
    };
    setText('#clay-title', clay.title);
    setText('#clay-desc', clay.desc);
    var noteEl = $('#clay-note');
    if (noteEl) noteEl.textContent = clay.note ? '※ ' + clay.note : '';

    var head =
      '<tr>' +
        '<td class="matrix__corner"><span class="matrix__corner-en">Clay</span><span>흙의 종류</span></td>' +
        cols
          .map(function (col, i) {
            return (
              '<th scope="col" class="matrix__col-head clay-col">' +
                '<span class="matrix__col-no" aria-hidden="true">' + pad2(i + 1) + '</span>' +
                '<span class="clay-chip" style="--chip:' + escapeHtml(safeTone(col.tone)) + '" aria-hidden="true"></span>' +
                '<span class="matrix__col-name">' + escapeHtml(col.name) + '</span>' +
                '<span class="matrix__col-en" aria-hidden="true">' + escapeHtml(col.en || '') + '</span>' +
              '</th>'
            );
          })
          .join('') +
      '</tr>';

    var body = rows
      .map(function (row) {
        return (
          '<tr>' +
            '<th scope="row" class="matrix__row-head">' + escapeHtml(row.label) + '</th>' +
            cols
              .map(function (col) {
                return '<td class="matrix__cell">' + escapeHtml(col[row.key] || '') + '</td>';
              })
              .join('') +
          '</tr>'
        );
      })
      .join('');

    var table =
      '<div class="matrix__table-wrap">' +
        '<table class="matrix__table">' +
          '<caption class="sr-only">흙의 종류별 강도, 흡수율, 무게·두께, 어울리는 용도, 관리 포인트 비교표</caption>' +
          '<thead>' + head + '</thead>' +
          '<tbody>' + body + '</tbody>' +
        '</table>' +
      '</div>';

    var cards =
      '<div class="matrix__cards">' +
        cols
          .map(function (col, i) {
            var dl = rows
              .map(function (row) {
                return (
                  '<div class="matrix-card__row">' +
                    '<dt>' + escapeHtml(row.label) + '</dt>' +
                    '<dd>' + escapeHtml(col[row.key] || '') + '</dd>' +
                  '</div>'
                );
              })
              .join('');
            return (
              '<article class="matrix-card" data-reveal>' +
                '<header class="matrix-card__head">' +
                  '<span class="matrix-card__no" aria-hidden="true">' + pad2(i + 1) + '</span>' +
                  '<span class="clay-chip clay-chip--card" style="--chip:' + escapeHtml(safeTone(col.tone)) + '" aria-hidden="true"></span>' +
                  '<span class="matrix-card__titles">' +
                    '<span class="matrix-card__name">' + escapeHtml(col.name) + '</span>' +
                    '<span class="matrix-card__en" aria-hidden="true">' + escapeHtml(col.en || '') + '</span>' +
                  '</span>' +
                '</header>' +
                '<dl class="matrix-card__rows">' + dl + '</dl>' +
              '</article>'
            );
          })
          .join('') +
      '</div>';

    root.innerHTML = table + cards;
    observeReveals(root);
  }

  /* ---------- 3) 관리 원칙 네 가지 + 참고 글 ---------- */
  function renderCarePrinciples() {
    var wrap = (state.data && state.data.carePrinciples) || {};
    var setText = function (selector, value) {
      var el = $(selector);
      if (el && value) el.textContent = value;
    };
    setText('#care-title', wrap.title);
    setText('#care-desc', wrap.desc);

    var mount = $('#care-grid');
    if (mount) {
      mount.innerHTML = (wrap.items || [])
        .map(function (item) {
          return (
            '<article class="care-card" data-reveal>' +
              '<p class="care-card__head">' +
                '<span class="care-card__no" aria-hidden="true">' + escapeHtml(item.no) + '</span>' +
                '<span class="care-card__en">' + escapeHtml(item.en || '') + '</span>' +
              '</p>' +
              '<h3 class="care-card__title">' + escapeHtml(item.title) + '</h3>' +
              '<p class="care-card__body">' + escapeHtml(item.body) + '</p>' +
            '</article>'
          );
        })
        .join('');
      observeReveals(mount);
    }

    var ref = wrap.reference;
    var refMount = $('#care-reference');
    if (refMount && ref && /^https:\/\/urpapa\.tistory\.com\//.test(ref.url || '')) {
      refMount.innerHTML =
        '<span class="matrix__reference-label">' + escapeHtml(ref.label || '참고 글') + '</span>' +
        '<a class="matrix__reference-link" href="' + escapeHtml(ref.url) + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(ref.title) + ' <span aria-hidden="true">↗</span>' +
        '</a>' +
        '<span class="matrix__reference-desc">' + escapeHtml(ref.desc || '') + '</span>';
    }
  }

  /* ---------- Tabs ---------- */
  function countForCategory(catId) {
    var products = state.data.products || [];
    if (catId === 'all') return products.length;
    return products.filter(function (p) {
      return p.category === catId;
    }).length;
  }

  function renderTabs() {
    var mount = $('#category-tabs');
    if (!mount) return;
    var cats = state.data.categories || [];
    mount.innerHTML = cats
      .map(function (cat) {
        var pressed = cat.id === state.category;
        return (
          '<button type="button" class="filter-tab" data-category="' + escapeHtml(cat.id) + '"' +
          ' aria-pressed="' + (pressed ? 'true' : 'false') + '">' +
          escapeHtml(cat.label) +
          '<span class="filter-tab__count">' + countForCategory(cat.id) + '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  function updateTabStates() {
    $all('#category-tabs .filter-tab, #mobile-filter-tabs .mobile-filter__btn').forEach(function (btn) {
      var pressed = btn.getAttribute('data-category') === state.category;
      btn.setAttribute('aria-pressed', pressed ? 'true' : 'false');
      btn.classList.toggle('is-active', pressed);
    });
  }

  /* 모바일 하단 고정 필터 바 (Heath Ceramics 벤치마크): 상단 탭과 같은 상태를 공유한다 */
  function renderMobileFilter() {
    var mount = $('#mobile-filter-tabs');
    if (!mount) return;
    var cats = state.data.categories || [];
    mount.innerHTML = cats
      .map(function (cat) {
        var pressed = cat.id === state.category;
        return (
          '<button type="button" class="mobile-filter__btn' + (pressed ? ' is-active' : '') + '" data-category="' + escapeHtml(cat.id) + '"' +
          ' aria-pressed="' + (pressed ? 'true' : 'false') + '">' +
          escapeHtml(cat.label) +
          '<span class="mobile-filter__count">' + countForCategory(cat.id) + '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  function scrollToCollection() {
    var collection = document.getElementById('collection');
    if (!collection) return;
    var rect = collection.getBoundingClientRect();
    if (rect.top < 0 || rect.top > window.innerHeight * 0.55) {
      collection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function setCategory(catId, opts) {
    if (!catId) return;
    var changed = catId !== state.category;
    if (changed) {
      state.category = catId;
      updateTabStates();
      renderGrid(true);
    }
    if (opts && opts.scroll) scrollToCollection();
  }

  /* ---------- Product cards ---------- */
  function platesMarkup(product, extraClass) {
    var cat = categoryInfo(product.category);
    var status = statusInfo(product);
    return (
      '<div class="plate' + (extraClass ? ' ' + extraClass : '') + '" data-cat="' + escapeHtml(product.category) + '">' +
        '<span class="plate__no" aria-hidden="true">' + escapeHtml(pad2(product.order)) + '</span>' +
        '<span class="badge badge--' + escapeHtml(status.tone) + '">' + escapeHtml(status.label) + '</span>' +
        '<span class="plate__cat">' + escapeHtml(cat.label) + '</span>' +
        '<span class="plate__art">' + iconSvg(product.icon) + '</span>' +
        '<span class="plate__en" aria-hidden="true">' + escapeHtml(cat.en || '') + '</span>' +
      '</div>'
    );
  }

  function productCardMarkup(p, enterIndex) {
    var ctx = pickContextFor(p.id);
    var cmpGroup = compareGroupFor(p.id);
    var tags = (p.tags || [])
      .map(function (t) {
        return '#' + escapeHtml(t);
      })
      .join(' · ');
    var enterAttr = '';
    if (typeof enterIndex === 'number' && enterIndex >= 0) {
      enterAttr = ' style="--i:' + Math.min(enterIndex, 6) + '"';
    }

    return (
      '<article class="product-card' + (enterAttr ? ' is-entering' : '') + '" data-id="' + escapeHtml(p.id) + '" data-cat="' + escapeHtml(p.category) + '"' + enterAttr + '>' +
        platesMarkup(p, 'plate--card') +
        '<div class="product-card__body">' +
          (tags ? '<p class="product-card__tags">' + tags + '</p>' : '') +
          '<h3 class="product-card__title">' + escapeHtml(p.name) +
            ' <span class="name-note">' + escapeHtml(p.nameNote || '') + '</span></h3>' +
          '<p class="product-card__verdict">' + escapeHtml(p.verdict || p.summary) + '</p>' +
          ((p.skipIf || []).length
            ? '<p class="product-card__skip"><strong>건너뛸 분</strong> ' + escapeHtml(p.skipIf.join(', ')) + '</p>'
            : '') +
          trustBadgesMarkup(p, 'trust-badges--card') +
          swatchMarkup(p, 'swatch--card') +
          (ctx
            ? '<p class="product-card__compare">' +
                '<span class="product-card__compare-label">비교</span>' +
                '<button type="button" class="compare-link" data-open="' + escapeHtml(ctx.sibling.productId) + '" aria-haspopup="dialog">' +
                  escapeHtml(ctx.sibling.label) +
                  ' <span aria-hidden="true">↔</span><span class="sr-only"> 상세 보기</span>' +
                '</button>' +
              '</p>'
            : '') +
          '<dl class="product-card__meta">' +
            '<div><dt>구매처</dt><dd>쿠팡 · G마켓</dd></div>' +
            '<div><dt>가격·재고</dt><dd class="is-pending">판매처 실시간 기준</dd></div>' +
          '</dl>' +
          '<div class="product-card__actions">' +
            '<div class="partner-compare" role="group" aria-label="제휴 가격 비교">' +
              partnerButtonsMarkup(p) +
            '</div>' +
            '<div class="product-card__actions-row">' +
              '<div class="product-card__cta">' +
                '<button class="btn--detail" type="button" data-open="' + escapeHtml(p.id) + '" aria-haspopup="dialog">상세 보기</button>' +
                (cmpGroup
                  ? '<button class="btn--compare" type="button" data-compare-open="' + escapeHtml(cmpGroup.id) + '" aria-haspopup="dialog">빠른 비교</button>'
                  : '') +
              '</div>' +
              '<span class="product-card__hint">실사진·가격은 판매처에서</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function sortedFilteredProducts() {
    var products = (state.data.products || []).slice();
    if (state.category !== 'all') {
      products = products.filter(function (p) {
        return p.category === state.category;
      });
    }
    products.sort(function (a, b) {
      if (state.sort === 'name') {
        return String(a.name).localeCompare(String(b.name), 'ko');
      }
      /* 살 수 있는 상품을 먼저, 그 안에서는 편집 순서대로 */
      return (isReady(b) - isReady(a)) || (a.order || 0) - (b.order || 0);
    });
    return products;
  }

  function renderGrid(animate) {
    var grid = $('#product-grid');
    if (!grid) return;
    var products = sortedFilteredProducts();

    if (!products.length) {
      grid.innerHTML = '<p class="product-grid__empty">이 카테고리의 큐레이션은 아직 준비 중입니다.</p>';
    } else {
      grid.innerHTML = products
        .map(function (p, idx) {
          return productCardMarkup(p, animate ? idx : -1);
        })
        .join('');
    }

    var count = $('#product-count');
    if (count) {
      count.innerHTML =
        escapeHtml(categoryInfo(state.category).label) + ' · <strong>' + products.length + '</strong>점';
    }
  }

  /* ---------- Link status (dynamic, honest) ---------- */
  function linkTotals() {
    var products = (state.data && state.data.products) || [];
    var partners = (state.data && state.data.partners) || [];
    var total = 0;
    var active = 0;
    var perPartner = partners.map(function (pt) {
      var relevant = products.filter(function (p) {
        return partnersFor(p).some(function (x) { return x.id === pt.id; });
      });
      var n = relevant.filter(function (p) {
        return !!partnerUrl(p, pt);
      }).length;
      total += relevant.length;
      active += n;
      return { partner: pt, active: n, total: relevant.length };
    });
    return { active: active, total: total, perPartner: perPartner, products: products.length };
  }

  function renderLinkStatus() {
    var totals = linkTotals();
    var note = $('#link-status');
    if (note) {
      note.innerHTML =
        '※ 쿠팡과 G마켓 링크가 둘 다 확인된 품목부터 버튼이 열립니다. 현재 확인된 제휴 링크는 <strong>' +
        totals.active + ' / ' + totals.total + '</strong>개입니다. ' +
        '<a class="collection__note-link" href="#precheck">사기 전 확인 세 가지 보기 →</a>';
    }
    var list = $('#link-status-list');
    if (list) {
      list.innerHTML =
        totals.perPartner
          .map(function (row) {
            return (
              '<li><span class="link-status-list__name">' + escapeHtml(row.partner.program || row.partner.label) + '</span>' +
              '<span class="link-status-list__value">' + row.active + ' / ' + row.total + '</span></li>'
            );
          })
          .join('');
    }
  }

  /* ---------- 걱정 3개(objections) · 확인 체크리스트 · 비교 바로가기 ---------- */
  function objectionsMarkup(product) {
    var items = product.objections;
    if (!Array.isArray(items) || !items.length) return '';
    return (
      '<section class="modal-objections" aria-label="사기 전에 망설이는 걱정 세 가지">' +
        '<h3>사기 전에 망설이는 걱정 세 가지</h3>' +
        '<p class="modal-objections__lead">직접 써 본 후기가 아니라, 구매 전에 확인하면 좋은 기준입니다.</p>' +
        '<ol class="objection-list">' +
          items.slice(0, 3).map(function (item, idx) {
            return (
              '<li class="objection">' +
                '<p class="objection__meta">' +
                  '<span class="objection__no" aria-hidden="true">' + pad2(idx + 1) + '</span>' +
                  '<span class="objection__topic">' + escapeHtml(item.topic || '') + '</span>' +
                '</p>' +
                '<p class="objection__worry">' + escapeHtml(item.worry) + '</p>' +
                '<p class="objection__check"><span class="objection__check-label">확인 기준</span>' + escapeHtml(item.check) + '</p>' +
              '</li>'
            );
          }).join('') +
        '</ol>' +
      '</section>'
    );
  }

  function checklistMarkup(product) {
    var pre = (state.data && state.data.precheck) || {};
    var steps = pre.steps || [];
    if (!steps.length) return '';
    var title = '사기 전 확인 세 가지';
    return (
      '<div class="modal-checklist" role="note" aria-label="' + title + '">' +
        '<p class="modal-checklist__title">' + title + '</p>' +
        '<ol class="modal-checklist__list">' +
          steps.map(function (step) {
            return (
              '<li><span class="modal-checklist__no" aria-hidden="true">' + escapeHtml(step.no) + '</span>' +
                '<span>' + escapeHtml(step.short) + '</span></li>'
            );
          }).join('') +
        '</ol>' +
      '</div>'
    );
  }

  function compareShortcutsMarkup(product) {
    var ctx = pickContextFor(product.id);
    var mat = materialInfo(product.category);
    var group = compareGroupFor(product.id);
    var cards = '';
    if (group) {
      cards +=
        '<button type="button" class="compare-card compare-card--trio" data-compare-open="' + escapeHtml(group.id) + '" aria-haspopup="dialog">' +
          '<span class="compare-card__label">빠른 비교 · 추천 1 + 대안 2</span>' +
          '<span class="compare-card__name">' + escapeHtml(group.question) + '</span>' +
          '<span class="compare-card__note">스펙·관리·주의점을 한 화면에서 나란히</span>' +
          '<span class="compare-card__arrow" aria-hidden="true">→</span>' +
        '</button>';
    }
    if (ctx) {
      cards +=
        '<button type="button" class="compare-card" data-open="' + escapeHtml(ctx.sibling.productId) + '" aria-haspopup="dialog">' +
          '<span class="compare-card__label">같은 질문의 다른 보기</span>' +
          '<span class="compare-card__name">' + escapeHtml(ctx.sibling.label) + '</span>' +
          '<span class="compare-card__note">' + escapeHtml(ctx.sibling.when) + '</span>' +
          '<span class="compare-card__arrow" aria-hidden="true">→</span>' +
        '</button>';
    }
    if (mat) {
      cards +=
        '<a class="compare-card" href="#matrix" data-modal-jump="#matrix">' +
          '<span class="compare-card__label">소재·관리 비교표</span>' +
          '<span class="compare-card__name">' + escapeHtml(mat.name) + ' 관리법 보기</span>' +
          '<span class="compare-card__note">어울리는 공간 · 세척 · 주의할 점 · 오래 쓰는 팁</span>' +
          '<span class="compare-card__arrow" aria-hidden="true">→</span>' +
        '</a>';
    }
    cards +=
      '<a class="compare-card" href="#picks" data-modal-jump="#picks">' +
        '<span class="compare-card__label">질문으로 고르기</span>' +
        '<span class="compare-card__name">' + escapeHtml(ctx ? ctx.pick.question : '상황에 맞는 쪽 다시 고르기') + '</span>' +
        '<span class="compare-card__note">보기마다 좋은 점과 아쉬운 점을 나란히</span>' +
        '<span class="compare-card__arrow" aria-hidden="true">→</span>' +
      '</a>';
    return (
      '<div class="modal-compare">' +
        '<h3>비교 바로가기</h3>' +
        '<div class="modal-compare__grid">' + cards + '</div>' +
      '</div>'
    );
  }

  /* ---------- 4) 빠른 비교 모달: 추천 1 + 대안 2 (East Fork Pottery 벤치마크) ---------- */
  function compareGroupFor(productId) {
    var groups = (state.data && state.data.quickCompare && state.data.quickCompare.groups) || [];
    var i, j;
    for (i = 0; i < groups.length; i++) {
      if (groups[i].pick && groups[i].pick.productId === productId) return groups[i];
    }
    for (i = 0; i < groups.length; i++) {
      var alts = groups[i].alternatives || [];
      for (j = 0; j < alts.length; j++) {
        if (alts[j].productId === productId) return groups[i];
      }
    }
    return groups[0] || null;
  }

  function compareRowDefs(entry) {
    var p = entry.product;
    var mat = materialInfo(p.category);
    var li = function (text) { return '<li>' + escapeHtml(text) + '</li>'; };
    var forWhom = (p.forWhom || []).slice(0, 2).map(li).join('');
    var skip = (p.skipIf || []).slice(0, 2).map(li).join('');
    var specs = (p.specs || [])
      .filter(function (s) { return s.label === '소재' || s.label === '식품용 표시' || s.label === '카테고리'; })
      .map(function (s) {
        return '<li><span>' + escapeHtml(s.label) + '</span> ' + escapeHtml(s.value) + '</li>';
      })
      .join('');
    return [
      { key: 'reason', label: '고른 이유', html: '<p class="compare-cell__text">' + escapeHtml(entry.reason || '') + '</p>' },
      { key: 'verdict', label: '한 줄 결론', html: '<p class="compare-cell__verdict">' + escapeHtml(p.verdict || '') + '</p>' },
      { key: 'for', label: '이런 분께', html: '<ul class="compare-cell__list compare-cell__list--yes">' + forWhom + '</ul>' },
      { key: 'skip', label: '건너뛸 분', html: '<ul class="compare-cell__list compare-cell__list--skip">' + skip + '</ul>' },
      { key: 'trust', label: '사용 전 확인', html: trustBadgesMarkup(p, 'trust-badges--compact') },
      { key: 'specs', label: '소재·스펙', html: '<ul class="compare-specs">' + specs + '</ul>' },
      { key: 'care', label: '관리', html: '<p class="compare-cell__text">' + escapeHtml(mat ? mat.care : '상품 상세 확인') + '</p>' },
      { key: 'caution', label: '주의할 점', html: '<p class="compare-cell__text compare-cell__text--caution">' + escapeHtml(mat ? mat.caution : '상품 상세 확인') + '</p>' },
      { key: 'buy', label: '제휴 판매처', html: '<div class="partner-compare partner-compare--compare" role="group" aria-label="제휴 가격 비교">' + partnerButtonsMarkup(p) + '</div>' +
        '<button type="button" class="btn--detail compare__detail-btn" data-open="' + escapeHtml(p.id) + '" aria-haspopup="dialog">상세 보기</button>' }
    ];
  }

  function buildCompareContent(group) {
    var qc = (state.data && state.data.quickCompare) || {};
    var entries = [];
    if (group.pick) {
      var pickProduct = findProduct(group.pick.productId);
      if (pickProduct) entries.push({ product: pickProduct, role: '추천', roleKey: 'pick', reason: group.pick.reason });
    }
    (group.alternatives || []).forEach(function (alt) {
      var altProduct = findProduct(alt.productId);
      if (altProduct) entries.push({ product: altProduct, role: '대안', roleKey: 'alt', reason: alt.reason });
    });
    if (!entries.length) return '';

    var defs = entries.map(function (entry) { return compareRowDefs(entry); });
    var labels = defs[0].map(function (row) { return row.label; });

    var heads = entries.map(function (entry) {
      return (
        '<th scope="col" class="compare__col-head compare__col-head--' + entry.roleKey + '">' +
          '<span class="compare__role">' + escapeHtml(entry.role) + '</span>' +
          '<button type="button" class="compare__name" data-open="' + escapeHtml(entry.product.id) + '" aria-haspopup="dialog">' +
            escapeHtml(entry.product.name) + '</button>' +
          '<span class="compare__cat">' + escapeHtml(categoryInfo(entry.product.category).label) + '</span>' +
        '</th>'
      );
    }).join('');

    var tableRows = labels.map(function (label, idx) {
      return (
        '<tr>' +
          '<th scope="row" class="compare__row-head">' + escapeHtml(label) + '</th>' +
          entries.map(function (entry, c) {
            return '<td class="compare__cell compare__cell--' + defs[c][idx].key + '">' + defs[c][idx].html + '</td>';
          }).join('') +
        '</tr>'
      );
    }).join('');

    var table =
      '<div class="compare__table-wrap">' +
        '<table class="compare__table">' +
          '<caption class="sr-only">' + escapeHtml(group.question || '') + ' — 추천 1개와 대안 2개의 스펙·관리·주의점 비교</caption>' +
          '<thead><tr><th scope="col" class="compare__corner"><span class="compare__corner-en">Compare</span>추천 1 + 대안 2</th>' + heads + '</tr></thead>' +
          '<tbody>' + tableRows + '</tbody>' +
        '</table>' +
      '</div>';

    var cards =
      '<div class="compare__cards">' +
        entries.map(function (entry, c) {
          var rows = defs[c].map(function (row) {
            return (
              '<div class="compare-card-detail__row compare-card-detail__row--' + row.key + '">' +
                '<dt>' + escapeHtml(row.label) + '</dt><dd>' + row.html + '</dd>' +
              '</div>'
            );
          }).join('');
          return (
            '<article class="compare-card-detail compare-card-detail--' + entry.roleKey + '">' +
              '<header class="compare-card-detail__head">' +
                '<span class="compare__role">' + escapeHtml(entry.role) + '</span>' +
                '<button type="button" class="compare__name" data-open="' + escapeHtml(entry.product.id) + '" aria-haspopup="dialog">' + escapeHtml(entry.product.name) + '</button>' +
                '<span class="compare__cat">' + escapeHtml(categoryInfo(entry.product.category).label) + '</span>' +
              '</header>' +
              '<dl class="compare-card-detail__rows">' + rows + '</dl>' +
            '</article>'
          );
        }).join('') +
      '</div>';

    var groupsHtml = (qc.groups || [])
      .map(function (g) {
        var active = g.id === group.id;
        return (
          '<button type="button" class="compare__group-btn' + (active ? ' is-active' : '') + '" data-compare-group="' + escapeHtml(g.id) + '"' +
          ' aria-pressed="' + (active ? 'true' : 'false') + '">' + escapeHtml(g.label || g.id) + '</button>'
        );
      })
      .join('');

    return (
      '<header class="compare__head">' +
        '<p class="eyebrow eyebrow--ink"><span class="eyebrow__en">' + escapeHtml(qc.eyebrowEn || 'Quick Compare') + '</span>' + escapeHtml(qc.eyebrow || '빠른 비교') + '</p>' +
        '<h2 class="compare__title" id="compare-title">' + escapeHtml(group.question || qc.title || '') + '</h2>' +
        '<p class="compare__desc">' + escapeHtml(qc.desc || '') + '</p>' +
        '<p class="compare__disclosure">' + escapeHtml((state.data.brand && state.data.brand.disclosure) || '') + '</p>' +
        '<div class="compare__groups" role="group" aria-label="비교 주제 고르기">' + groupsHtml + '</div>' +
      '</header>' +
      table + cards +
      '<p class="compare__note">' + escapeHtml(qc.note || '') + '</p>'
    );
  }

  function renderCompareGroup(groupId) {
    var qc = (state.data && state.data.quickCompare) || {};
    var groups = qc.groups || [];
    var group = null;
    groups.forEach(function (g) { if (g.id === groupId) group = g; });
    if (!group) return;
    state.compareGroupId = group.id;
    var content = $('#compare-content');
    if (content) content.innerHTML = buildCompareContent(group);
  }

  var compareCloseTimer = null;

  function openCompare(groupId) {
    var qc = (state.data && state.data.quickCompare) || {};
    var groups = qc.groups || [];
    var group = null;
    groups.forEach(function (g) { if (g.id === groupId) group = g; });
    if (!group) return;
    var modal = $('#compare-modal');
    var dialog = modal ? $('.modal__dialog', modal) : null;
    if (!modal || !dialog) return;
    if (!state.modalProductId && !state.compareGroupId) state.lastFocused = document.activeElement;
    if (compareCloseTimer) {
      clearTimeout(compareCloseTimer);
      compareCloseTimer = null;
    }
    renderCompareGroup(group.id);
    modal.hidden = false;
    updateNoScroll();
    dialog.scrollTop = 0;
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(function () { modal.classList.add('is-open'); });
    } else {
      modal.classList.add('is-open');
    }
    dialog.focus({ preventScroll: true });
  }

  function closeCompare() {
    var modal = $('#compare-modal');
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    state.compareGroupId = null;
    updateNoScroll();
    if (compareCloseTimer) clearTimeout(compareCloseTimer);
    compareCloseTimer = setTimeout(function () {
      modal.hidden = true;
      compareCloseTimer = null;
    }, 190);
    if (state.modalProductId) {
      var productDialog = $('#product-modal .modal__dialog');
      if (productDialog) productDialog.focus({ preventScroll: true });
      return;
    }
    var restore = state.lastFocused;
    state.lastFocused = null;
    if (restore && typeof restore.focus === 'function') restore.focus({ preventScroll: true });
  }

  function applySwatch(btn) {
    var root = btn.closest ? btn.closest('[data-swatch-root]') : null;
    var pid = btn.getAttribute('data-swatch-btn');
    var sid = btn.getAttribute('data-swatch-id');
    var product = findProduct(pid);
    if (!root || !product) return;
    var item = null;
    (product.swatches || []).forEach(function (s) { if (s.id === sid) item = s; });
    if (!item) return;
    $all('.swatch__btn', root).forEach(function (b) {
      var active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    var nameEl = $('[data-swatch-name]', root);
    var descEl = $('[data-swatch-desc]', root);
    if (nameEl) nameEl.textContent = item.label;
    if (descEl) descEl.textContent = item.desc;
  }

  /* ---------- Modal ---------- */
  function buildModalContent(product) {
    var cat = categoryInfo(product.category);
    var status = statusInfo(product);

    var highlights = (product.highlights || [])
      .map(function (h) {
        return '<li>' + escapeHtml(h) + '</li>';
      })
      .join('');

    var storyHtml = (product.story || [])
      .map(function (para) {
        return '<p>' + escapeHtml(para) + '</p>';
      })
      .join('');

    function listBlock(title, rows, mod) {
      if (!rows || !rows.length) return '';
      return '<div class="fit fit--' + mod + '"><h3>' + title + '</h3><ul>' +
        rows.map(function (r) { return '<li>' + escapeHtml(r) + '</li>'; }).join('') + '</ul></div>';
    }

    var tagsHtml = (product.tags || [])
      .map(function (t) {
        return '<span>#' + escapeHtml(t) + '</span>';
      })
      .join('');

    var specsHtml = (product.specs || [])
      .map(function (s) {
        return (
          '<div><dt>' + escapeHtml(s.label) + '</dt>' +
          '<dd class="' + (s.pending ? 'is-pending' : '') + '">' + escapeHtml(s.value) + '</dd></div>'
        );
      })
      .join('');

    return (
      '<div class="modal-visual">' +
        platesMarkup(product, 'plate--modal') +
        '<p class="modal-visual__caption">카테고리 아이콘으로 표시한 자리입니다. 실제 상품 사진과 색상은 판매처 페이지에서 확인해 주세요.</p>' +
        (highlights
          ? '<div class="modal-highlights">' +
              '<p class="modal-highlights__title">고를 때 볼 점</p>' +
              '<ul>' + highlights + '</ul>' +
            '</div>'
          : '') +
      '</div>' +
      '<div class="modal-info">' +
        '<div class="modal-badges">' +
          '<span class="badge badge--' + escapeHtml(status.tone) + '">' + escapeHtml(status.label) + '</span>' +
          '<span class="modal-category">' + escapeHtml(cat.label) + '</span>' +
        '</div>' +
        '<h2 class="modal-title" id="modal-title">' + escapeHtml(product.name) + '</h2>' +
        (product.nameNote ? '<p class="modal-namenote">' + escapeHtml(product.nameNote) + '</p>' : '') +
        (product.verdict ? '<p class="modal-verdict">' + escapeHtml(product.verdict) + '</p>' : '') +
        '<div class="modal-trust">' +
          '<p class="modal-trust__title">사용 전 확인</p>' +
          trustBadgesMarkup(product, 'trust-badges--modal') +
          '<p class="modal-trust__note">' + escapeHtml(((state.data.trustBadges && state.data.trustBadges.note) || '')) + '</p>' +
        '</div>' +
        swatchMarkup(product, 'swatch--modal') +
        '<div class="fit-grid">' +
          listBlock('이런 분께', product.forWhom, 'yes') +
          listBlock('건너뛸 분', product.skipIf, 'skip') +
        '</div>' +
        '<div class="modal-partners">' +
          '<h3>제휴 가격 비교</h3>' +
          /* 수수료 고지는 버튼보다 먼저, 본문보다 작지 않게 (공정위 심사지침 Ⅴ.6.나) */
          '<p class="modal-partners__disclosure">' + escapeHtml((state.data.brand && state.data.brand.disclosure) || '') + '</p>' +
          '<p class="modal-partners__lead">' + (isReady(product)
            ? '버튼을 누르면 각 판매처의 실시간 가격과 배송 조건을 확인할 수 있습니다.'
            : '쿠팡과 G마켓 링크가 모두 확인되면 버튼이 열려 바로 판매처로 이동합니다.') + '</p>' +
          '<div class="partner-compare partner-compare--modal" role="group" aria-label="제휴 가격 비교">' +
            partnerButtonsMarkup(product) +
          '</div>' +
          '<p class="modal-partners__note">' + escapeHtml(PRICE_NOTICE) + '</p>' +
          checklistMarkup(product) +
        '</div>' +
        '<p class="modal-summary">' + escapeHtml(product.summary) + '</p>' +
        '<div class="modal-story">' + storyHtml + '</div>' +
        (tagsHtml ? '<div class="modal-tags">' + tagsHtml + '</div>' : '') +
        '<dl class="modal-specs">' + specsHtml + '</dl>' +
        objectionsMarkup(product) +
        compareShortcutsMarkup(product) +
      '</div>'
    );
  }

  var modalCloseTimer = null;

  function anyModalOpen() {
    return !!(state.modalProductId || state.compareGroupId);
  }

  function updateNoScroll() {
    document.body.classList.toggle('no-scroll', anyModalOpen());
  }

  function openModal(productId) {
    var product = null;
    (state.data.products || []).forEach(function (p) {
      if (p.id === productId) product = p;
    });
    if (!product) return;

    var modal = $('#product-modal');
    var content = $('#modal-content');
    var dialog = $('.modal__dialog', modal);
    if (!modal || !content || !dialog) return;

    if (modalCloseTimer) {
      clearTimeout(modalCloseTimer);
      modalCloseTimer = null;
    }
    content.innerHTML = buildModalContent(product);
    if (!state.modalProductId && !state.compareGroupId) state.lastFocused = document.activeElement;
    state.modalProductId = productId;
    modal.hidden = false;
    updateNoScroll();
    dialog.scrollTop = 0;
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(function () {
        modal.classList.add('is-open');
      });
    } else {
      modal.classList.add('is-open');
    }
    dialog.focus({ preventScroll: true });
  }

  function closeModal() {
    var modal = $('#product-modal');
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    state.modalProductId = null;
    updateNoScroll();
    if (modalCloseTimer) clearTimeout(modalCloseTimer);
    modalCloseTimer = setTimeout(function () {
      modal.hidden = true;
      modalCloseTimer = null;
    }, 190);
    if (state.compareGroupId) return;
    if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
      state.lastFocused.focus({ preventScroll: true });
    }
    state.lastFocused = null;
  }

  function trapFocus(event) {
    var compareModal = $('#compare-modal');
    var productModal = $('#product-modal');
    var topModal = (compareModal && !compareModal.hidden) ? compareModal : ((productModal && !productModal.hidden) ? productModal : null);
    if (!topModal) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      if (topModal === compareModal) closeCompare();
      else closeModal();
      return;
    }
    if (event.key !== 'Tab') return;
    var dialog = $('.modal__dialog', topModal);
    var focusables = $all(
      'a[href], button:not([disabled]), select, input, textarea, [tabindex]:not([tabindex="-1"])',
      dialog
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- Header / navigation ---------- */
  function initHeader() {
    var header = $('#site-header');
    var toggle = $('.nav-toggle');
    var nav = $('#site-nav');

    function onScroll() {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
      updateActiveNav();
    }

    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var isOpen = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        toggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
      });
      $all('a', nav).forEach(function (link) {
        link.addEventListener('click', function () {
          nav.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.setAttribute('aria-label', '메뉴 열기');
        });
      });
      document.addEventListener('click', function (event) {
        if (!nav.classList.contains('is-open')) return;
        if (nav.contains(event.target) || toggle.contains(event.target)) return;
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', '메뉴 열기');
      });
    }

    var spyIds = ['picks', 'starter-guide', 'collection', 'matrix', 'faq'];
    function updateActiveNav() {
      var y = window.scrollY + 150;
      var current = '';
      spyIds.forEach(function (id) {
        var section = document.getElementById(id);
        if (section && section.offsetTop <= y) current = id;
      });
      var disclosure = document.getElementById('disclosure');
      if (disclosure) {
        var dTop = disclosure.getBoundingClientRect().top + window.scrollY;
        if (dTop <= window.scrollY + 150) current = 'disclosure';
      }
      $all('.nav-link[data-nav]').forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('data-nav') === current);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && nav && toggle && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', '메뉴 열기');
      }
    });
    onScroll();
  }

  function initDelegatedEvents() {
    document.addEventListener('click', function (event) {
      var target = event.target;

      var openBtn = target.closest ? target.closest('[data-open]') : null;
      if (openBtn) {
        if (state.compareGroupId) closeCompare();
        openModal(openBtn.getAttribute('data-open'));
        return;
      }

      var compareCloseEl = target.closest ? target.closest('[data-compare-close]') : null;
      if (compareCloseEl) {
        closeCompare();
        return;
      }

      var compareOpenEl = target.closest ? target.closest('[data-compare-open]') : null;
      if (compareOpenEl) {
        openCompare(compareOpenEl.getAttribute('data-compare-open'));
        return;
      }

      var compareGroupEl = target.closest ? target.closest('[data-compare-group]') : null;
      if (compareGroupEl) {
        renderCompareGroup(compareGroupEl.getAttribute('data-compare-group'));
        var compareDialog = $('#compare-modal .modal__dialog');
        if (compareDialog) compareDialog.scrollTop = 0;
        return;
      }

      var swatchBtn = target.closest ? target.closest('[data-swatch-btn]') : null;
      if (swatchBtn) {
        applySwatch(swatchBtn);
        return;
      }

      var jumpEl = target.closest ? target.closest('[data-modal-jump]') : null;
      if (jumpEl) {
        event.preventDefault();
        var jumpSel = jumpEl.getAttribute('data-modal-jump');
        var jumpTarget = jumpSel ? document.querySelector(jumpSel) : null;
        closeModal();
        if (jumpTarget) {
          setTimeout(function () {
            jumpTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 210);
        }
        return;
      }

      var closeEl = target.closest ? target.closest('[data-modal-close]') : null;
      if (closeEl) {
        closeModal();
        return;
      }

      var tabBtn = target.closest ? target.closest('#category-tabs .filter-tab') : null;
      if (tabBtn) {
        setCategory(tabBtn.getAttribute('data-category'));
        return;
      }

      var mobileBtn = target.closest ? target.closest('#mobile-filter-tabs .mobile-filter__btn') : null;
      if (mobileBtn) {
        setCategory(mobileBtn.getAttribute('data-category'), { scroll: true });
        return;
      }

      var jumpBtn = target.closest ? target.closest('[data-jump-cat]') : null;
      if (jumpBtn) {
        var jumpCat = jumpBtn.getAttribute('data-jump-cat');
        if (jumpCat) {
          setCategory(jumpCat);
          var collection = document.getElementById('collection');
          if (collection) collection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }
    });

    document.addEventListener('change', function (event) {
      if (event.target && event.target.id === 'sort-select') {
        state.sort = event.target.value;
        renderGrid(true);
      }
    });

    document.addEventListener('keydown', trapFocus);
  }

  /* 블로그·인스타그램에서 상품으로 바로 들어오는 주소: #상품ID */
  function openFromHash() {
    openModal(location.hash.slice(1));
  }

  /* ---------- Boot ---------- */
  function boot(data) {
    if (!data) return;
    state.data = data;
    applyBrand();
    renderHeroVisual();
    renderTabs();
    renderMobileFilter();
    renderGrid();
    renderPicks();
    renderStarterGuide();
    renderPrecheck();
    renderMatrix();
    renderCarePrinciples();
    renderClayMatrix();
    renderFaq();
    renderLinkStatus();
    observeReveals(document);
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
  }

  function start() {
    initHeader();
    initDelegatedEvents();
    observeReveals(document);

    if (window.CATALOG_DATA) {
      boot(window.CATALOG_DATA);
      return;
    }

    if (typeof fetch === 'function') {
      fetch('data/products.json')
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        })
        .then(boot)
        .catch(function () {
          var grid = $('#product-grid');
          if (grid) {
            grid.innerHTML = '<p class="product-grid__empty">상품 데이터를 불러오지 못했습니다. data/products.js 파일을 확인해 주세요.</p>';
          }
        });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
