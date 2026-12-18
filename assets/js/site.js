// 사이트 동작: 좁은 화면 메뉴, 강의 목차(강의 대주제·강의 소주제) 접기, 검색 창, 오른쪽 목차, 읽은 정도 막대, 맨 위로,
// 강의 글 강의 장 접기(펼친 상태로 시작, 모두 접기·펼치기), 표 가로 스크롤, 코드 색과 복사 버튼
(function () {
  var body = document.body;

  // 기존 공지의 목차는 강의 수만 표시한다. 준비 중인 항목에도 대주제 링크가 있다.
  var oldTree = document.querySelector('#nav-tree:not([data-pending])');
  if (oldTree) {
    var showPending = function () {
      oldTree.querySelectorAll('a.tree-link').forEach(function (link) {
        if (link.getAttribute('href') === 'null') link.removeAttribute('href');
        var count = link.querySelector('.count');
        if (count && count.textContent === '0') count.textContent = '준비 중';
      });
    };
    showPending();
    new MutationObserver(showPending).observe(oldTree, {childList: true});
  }

  // 좁은 화면 메뉴
  var menuBtn = document.querySelector('.menu-btn');
  var overlay = document.getElementById('overlay');
  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });
  if (overlay) overlay.addEventListener('click', function () { setMenu(false); });

  // 왼쪽 목차 접기(넓은 화면): 접은 상태를 이 브라우저에 기억해 다른 강의로 가도 남긴다(사용자 결정, 2026-10-19).
  // 그리기 전에 html.side-closed를 붙이는 일은 _layouts/default.html head의 짧은 스크립트가 한다. 저장이 막히면 이 페이지에서만 접힌다
  var root = document.documentElement;
  var sideClose = document.querySelector('.side-close'), sideOpen = document.querySelector('.side-open');
  function setSide(closed) {
    root.classList.toggle('side-closed', closed);
    if (sideClose) sideClose.setAttribute('aria-expanded', closed ? 'false' : 'true');
    if (sideOpen) sideOpen.setAttribute('aria-expanded', closed ? 'false' : 'true');
    try { if (closed) localStorage.setItem('site-side', 'closed'); else localStorage.removeItem('site-side'); } catch (e) {}
  }
  if (sideClose) sideClose.addEventListener('click', function () { setSide(true); if (sideOpen) sideOpen.focus(); });
  if (sideOpen) sideOpen.addEventListener('click', function () { setSide(false); if (sideClose) sideClose.focus(); });
  if (root.classList.contains('side-closed')) setSide(true);

  // 공지 목록의 구분 탭: 고른 탭의 구분만 보이고 주소 끝을 #unit-<구분>으로 바꾼다. 주소 끝이 그 꼴이면 그 탭을 연다(공지 설계 "공지 영역과 문서형 화면" (1))
  document.querySelectorAll('.nt-tablist').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('.nt-tab'));
    function pick(id) {
      tabs.forEach(function (t) {
        var on = t.getAttribute('aria-controls') === id, pn = document.getElementById(t.getAttribute('aria-controls'));
        t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
        if (pn) pn.hidden = !on;
        if (on && pn) openFrame(pn);
      });
    }
    // 참고 영상 탭: 탭을 처음 열 때 잠긴 영상 쪽(/notice-videos/)을 iframe에 불러오고, 높이를 그 쪽의 내용 높이에 맞춘다.
    // 같은 사이트의 쪽이라 내용 높이를 읽을 수 있고, 비밀번호 창에서 영상 줄로 바뀌어도 맞추도록 탭이 열린 동안 잰다(공지 설계 education-notice-page (7))
    function openFrame(pn) {
      var f = pn.querySelector('iframe.nt-video-frame');
      if (!f) return;
      if (!f.getAttribute('src')) f.setAttribute('src', f.getAttribute('data-src'));
      if (f._fit) return;
      f._fit = setInterval(function () {
        if (pn.hidden) return;
        try {
          var d = f.contentDocument, h = d && d.body ? d.body.scrollHeight : 0;
          if (h && Math.abs(h - f.offsetHeight) > 4) f.style.height = h + 'px';
        } catch (e) { clearInterval(f._fit); }
      }, 400);
    }
    list.addEventListener('click', function (e) {
      var b = e.target.closest('.nt-tab'); if (!b) return;
      pick(b.getAttribute('aria-controls'));
      if (history.replaceState) history.replaceState(null, '', '#' + b.getAttribute('aria-controls'));
    });
    var h = decodeURIComponent(location.hash.slice(1));
    if (h && list.querySelector('.nt-tab[aria-controls="' + h + '"]')) pick(h);
  });

  // 오른쪽 목차 접기(넓은 화면): 왼쪽 목차 접기와 같은 방식으로 접은 상태를 이 브라우저에 기억한다(사이트 설계 "오른쪽 목차 접기").
  // 그리기 전에 html.toc-closed를 붙이는 일은 _layouts/default.html head의 짧은 스크립트가 한다
  var tocClose = document.querySelector('.toc-close'), tocOpen = document.querySelector('.toc-open');
  function setToc(closed) {
    root.classList.toggle('toc-closed', closed);
    if (tocClose) tocClose.setAttribute('aria-expanded', closed ? 'false' : 'true');
    if (tocOpen) tocOpen.setAttribute('aria-expanded', closed ? 'false' : 'true');
    try { if (closed) localStorage.setItem('site-toc', 'closed'); else localStorage.removeItem('site-toc'); } catch (e) {}
  }
  if (tocClose) tocClose.addEventListener('click', function () { setToc(true); if (tocOpen) tocOpen.focus(); });
  if (tocOpen) tocOpen.addEventListener('click', function () { setToc(false); if (tocClose) tocClose.focus(); });
  if (root.classList.contains('toc-closed')) setToc(true);

  // 강의 목차 접기·펼치기: 지금 강의 대주제와 목차의 묶음은 화살표 버튼, 강의 소주제는 줄 전체가 버튼이다. 다른 강의 대주제의 화살표는 링크라 건드리지 않는다.
  // 목차의 묶음은 목차 데이터를 받은 뒤 다시 그려지므로, 단추마다 걸지 않고 문서 전체에서 클릭을 받는다
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('button.tree-toggle, .unit-btn');
    if (!btn) return;
    var item = btn.closest('.tree-item');
    var open = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var label = btn.getAttribute('aria-label');
    if (label) btn.setAttribute('aria-label', label.replace(/ (접기|펼치기)$/, open ? ' 접기' : ' 펼치기'));
  });
  // 강의 목차를 옆으로 펼치기(사이트 게시 설계의 요구 사항 23, 사용자가 2026-12-18에 정함).
  // 왼쪽 목차에는 강의 대주제만 보인다(course.css가 구워진 강의 소주제와 강의를 숨긴다). 강의 대주제를 누르면 그 오른쪽에 소주제 칸이,
  // 소주제를 누르면 다시 그 오른쪽에 강의 칸이 본문 위에 뜬다. 마우스를 올릴 때가 아니라 누를 때만 연다.
  // 좁은 화면(너비 1100 이하)에서는 이 칸을 쓰지 않고 예전처럼 메뉴 안에서 소주제와 강의를 접고 편다(사용자가 2026-12-18에 테스트 사이트를 휴대폰으로 보고 정함)
  // 소주제와 강의는 목차 데이터(nav.json)의 tree에서 읽으므로, 문서에 구워진 목차가 옛 모양인 이미 올린 화면에서도 같게 움직인다
  (function () {
    // 목차 데이터의 주소는 사이드바의 홈 링크(사이트의 바탕 주소. "테스트 사이트"에서는 /site-test/)에서 얻는다. 모든 화면의 사이드바에 있다
    var tree = document.getElementById('nav-tree'), brand = document.querySelector('.sidebar .brand');
    var home = brand && brand.getAttribute('href');
    if (!tree || !home || !window.fetch) return;
    var NAV_URL = home.replace(/[?#].*$/, '').replace(/\/?$/, '/') + 'nav.json';
    var CHEV = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var LOCK = '<svg class="lock-icon" viewBox="0 0 24 24" width="13" height="13" aria-label="비밀번호 필요" role="img"><rect x="5" y="11" width="14" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
    function narrow() { return window.matchMedia('(max-width: 1100px)').matches; }
    function pathOf(url) { try { return new URL(url, location.href).pathname; } catch (e) { return ''; } }

    // 목차 데이터: 사이드바가 저장해 둔 것을 먼저 쓰고, 받은 것으로 바꾼다. 저장해 둔 것에 tree가 없으면(옛 데이터) 받을 때까지 기다린다
    var data = null;
    try { data = JSON.parse(localStorage.getItem('site-nav-data')); } catch (e) {}
    var ready = fetch(NAV_URL).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && d.topics) data = d; return data; }).catch(function () { return data; });
    function topicFor(li) {
      var link = li.querySelector('.tree-row a.tree-link'), href = link && link.getAttribute('href');
      if (!href || !data || !data.topics) return null;
      for (var i = 0; i < data.topics.length; i++) if (!data.topics[i].external && pathOf(data.topics[i].url) === pathOf(href)) return data.topics[i];
      return null;
    }
    // 지금 보는 화면의 강의 대주제, 소주제, 강의를 주소로 찾는다
    function here() {
      var out = { topic: null, unit: null, lec: null }, path = location.pathname;
      if (!data || !data.topics) return out;
      data.topics.forEach(function (t) {
        var base = t.external ? '' : pathOf(t.url);
        if (!base || path.indexOf(base) !== 0) return;
        out.topic = t;
        (t.tree || []).forEach(function (u) { u.lecs.forEach(function (l) { if (l.u && pathOf(l.u) === path) { out.unit = u; out.lec = l; } }); });
      });
      return out;
    }
    function markHere() {
      var h = here();
      Array.prototype.forEach.call(tree.children, function (li) { li.classList.toggle('nav-here', !!h.topic && topicFor(li) === h.topic); });
    }
    markHere();
    ready.then(markHere);
    if (window.MutationObserver) new MutationObserver(markHere).observe(tree, { childList: true });

    var p1 = el('nav', 'nav-casc nav-casc1'), p2 = el('nav', 'nav-casc nav-casc2'), openLi = null;
    p1.setAttribute('aria-label', '강의 소주제');
    p2.setAttribute('aria-label', '강의');
    p1.hidden = p2.hidden = true;
    body.appendChild(p1);
    body.appendChild(p2);
    function place(panel, rect, left) {
      panel.style.left = left + 'px';
      panel.style.top = '0px';
      panel.hidden = false;
      panel.style.top = Math.max(12, Math.min(rect.top - 10, window.innerHeight - panel.offsetHeight - 12)) + 'px';
    }
    function closeAll() {
      if (p1.hidden && p2.hidden && !openLi) return;
      p1.hidden = p2.hidden = true;
      openLi = null;
      Array.prototype.forEach.call(tree.children, function (li) { li.classList.remove('nav-picked'); });
    }
    function openUnit(row, u, focus) {
      Array.prototype.forEach.call(p1.querySelectorAll('.nav-casc-row'), function (r) { r.classList.toggle('nav-picked', r === row); r.setAttribute('aria-expanded', r === row ? 'true' : 'false'); });
      var h = here();
      p2.textContent = '';
      var head = el('div', 'nav-casc-head');
      head.appendChild(el('span', 'unit-code', u.code));
      head.appendChild(el('span', '', u.name));
      p2.appendChild(head);
      var ul = el('ul', 'lec-list');
      u.lecs.forEach(function (l) {
        var item = el('li'), a = el(l.u ? 'a' : 'span', 'lec-link' + (l === h.lec ? ' current' : ''));
        if (l.u) { a.href = l.u; if (l === h.lec) a.setAttribute('aria-current', 'page'); }
        else { a.setAttribute('aria-disabled', 'true'); a.title = l.t + ' · 준비 중'; }
        a.appendChild(el('span', 'lec-code', l.n + '강'));
        a.appendChild(el('span', 'lec-name', l.t));
        if (l.l) a.insertAdjacentHTML('beforeend', LOCK);
        item.appendChild(a);
        ul.appendChild(item);
      });
      p2.appendChild(ul);
      place(p2, row.getBoundingClientRect(), p1.getBoundingClientRect().right + 6);
      if (focus) { var first = p2.querySelector('a, button'); if (first) first.focus(); }
    }
    function openTopic(li, t, focus) {
      var link = li.querySelector('.tree-row a.tree-link'), rect = li.querySelector('.tree-row').getBoundingClientRect(), h = here();
      var side = document.getElementById('sidebar');
      openLi = li;
      p2.hidden = true;
      Array.prototype.forEach.call(tree.children, function (x) { x.classList.toggle('nav-picked', x === li); });
      p1.style.setProperty('--c', t.color || '');
      p2.style.setProperty('--c', t.color || '');
      p1.textContent = '';
      var title = el('a', 'nav-casc-title');
      title.href = t.url;
      Array.prototype.forEach.call(link.querySelectorAll('img.tree-icon'), function (img) { title.appendChild(img.cloneNode(true)); });
      title.appendChild(el('span', '', t.label));
      title.appendChild(el('small', '', '첫 화면 열기'));
      p1.appendChild(title);
      t.tree.forEach(function (u) {
        var row = el('button', 'nav-casc-row' + (u === h.unit ? ' nav-here' : ''));
        row.type = 'button';
        row.appendChild(el('span', 'unit-code', u.code));
        row.appendChild(el('span', '', u.name));
        if (u.lecs.length) {
          row.appendChild(el('span', 'count', String(u.lecs.length)));
          row.insertAdjacentHTML('beforeend', CHEV);
          row.setAttribute('aria-expanded', 'false');
          row.addEventListener('click', function (e) { e.stopPropagation(); openUnit(row, u, e.detail === 0); });
        } else { row.appendChild(el('span', 'count', '준비 중')); row.disabled = true; }
        p1.appendChild(row);
      });
      place(p1, rect, (side ? side.getBoundingClientRect().right : 0) + 8);
      if (focus) { var first = p1.querySelector('.nav-casc-row:not(:disabled)') || title; first.focus(); }
    }
    // 문서 전체에서 누름을 받는다. 강의 대주제 목록은 목차 데이터를 받은 뒤 다시 그려지므로 줄마다 걸지 않는다.
    // 새 탭으로 여는 누름(Ctrl, ⌘, Shift, 가운데 단추)과 티스토리로 가는 강의 대주제는 건드리지 않는다
    document.addEventListener('click', function (e) {
      var target = e.target, row = target.closest && target.closest('#nav-tree > li > .tree-row');
      if (row && !narrow() && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
        var li = row.parentNode, link = row.querySelector('a.tree-link');
        if (link && !li.classList.contains('ext')) {
          e.preventDefault();
          e.stopPropagation();
          if (openLi === li) { closeAll(); return; }
          var keyboard = e.detail === 0;
          openLi = li;
          var t = topicFor(li);
          if (t && t.tree) { if (t.tree.length) openTopic(li, t, keyboard); else location.href = link.href; return; }
          ready.then(function () {
            if (openLi !== li) return;
            var t2 = topicFor(li);
            if (t2 && t2.tree && t2.tree.length) openTopic(li, t2, keyboard); else location.href = link.href;
          });
          return;
        }
      }
      if (!(target.closest && target.closest('.nav-casc'))) closeAll();
    }, true);
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || !openLi) return;
      var link = openLi.querySelector('.tree-row a.tree-link');
      closeAll();
      if (link) link.focus();
    });
    // 창의 너비가 바뀌면 칸의 자리가 맞지 않게 되므로 닫는다. 높이만 바뀔 때(휴대폰의 주소 막대가 접힐 때)는 그대로 둔다
    var lastWidth = window.innerWidth;
    window.addEventListener('resize', function () { if (window.innerWidth !== lastWidth) { lastWidth = window.innerWidth; closeAll(); } });
    var sideScroll = document.querySelector('.side-nav');
    if (sideScroll) sideScroll.addEventListener('scroll', closeAll);
  })();

  // 로그아웃: 잠긴 강의의 비밀번호를 이 기기에 기억해 둔 경우(StatiCrypt '기억하기')에만 버튼을 보이고, 누르면 지운다
  var logout = document.querySelector('.logout-btn');
  try {
    var keys = Object.keys(localStorage).filter(function (k) { return k.indexOf('staticrypt') === 0; });
    if (logout && keys.length) {
      logout.hidden = false;
      logout.addEventListener('click', function () {
        keys.forEach(function (k) { localStorage.removeItem(k); });
        location.reload();
      });
    }
  } catch (e) {}
  // 사이드바 목록을 내려 강의 글에서는 지금 강의를 위에서 1/3쯤에, 강의 대주제 화면에서는 지금 강의 대주제를 위쪽에 보인다
  var sideNav = document.querySelector('.side-nav');
  var curItem = sideNav && sideNav.querySelector('.lec-link.current, .tree-link.current');
  if (curItem && sideNav.scrollHeight > sideNav.clientHeight) {
    var itemTop = curItem.getBoundingClientRect().top - sideNav.getBoundingClientRect().top + sideNav.scrollTop;
    sideNav.scrollTop = itemTop - (curItem.classList.contains('lec-link') ? sideNav.clientHeight / 3 : 48);
  }

  // 검색 창: search.json을 처음 열 때 한 번 받아 강의 제목과 강의 대주제 이름에서 찾는다(본문은 검색 자료에 넣지 않는다)
  var search = document.getElementById('search');
  var closeSearch = function () {};
  if (search) {
    var input = document.getElementById('search-input');
    var list = document.getElementById('search-results');
    var label = document.getElementById('search-label');
    var hint = document.getElementById('search-hint');
    var data = null, loading = null, active = -1, lastFocus = null;

    var esc = function (s) {
      return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
    };
    var highlight = function (text, terms) {
      var lower = text.toLowerCase(), ranges = [];
      terms.forEach(function (t) {
        for (var i = lower.indexOf(t); i !== -1; i = lower.indexOf(t, i + t.length)) ranges.push([i, i + t.length]);
      });
      ranges.sort(function (a, b) { return a[0] - b[0]; });
      var out = '', pos = 0;
      ranges.forEach(function (r) {
        var start = Math.max(r[0], pos);
        if (r[1] <= start) return;
        out += esc(text.slice(pos, start)) + '<mark>' + esc(text.slice(start, r[1])) + '</mark>';
        pos = r[1];
      });
      return out + esc(text.slice(pos));
    };
    // 제목에 남은 &amp; 같은 HTML 문자 참조를 글자로 되돌린다
    var decoder = document.createElement('textarea');
    var decode = function (s) { decoder.innerHTML = s || ''; return decoder.value; };
    var load = function () {
      if (!loading) {
        loading = fetch(search.getAttribute('data-src'))
          .then(function (r) { return r.json(); })
          .then(function (d) {
            d.forEach(function (p) { p.title = decode(p.title); });
            data = d;
          }, function () { data = []; });
      }
      return loading;
    };
    var setActive = function (i) {
      var items = list.children;
      if (!items.length) return;
      if (items[active]) items[active].classList.remove('active');
      active = (i + items.length) % items.length;
      items[active].classList.add('active');
      items[active].scrollIntoView({ block: 'nearest' });
    };
    var item = function (p, terms) {
      return '<li><a href="' + esc(p.url) + '"><span class="sr-title">' + highlight(p.title, terms) + '</span>' +
        '<span class="sr-meta">' + esc([p.category, p.date].filter(Boolean).join(' · ')) + '</span></a></li>';
    };
    var render = function () {
      var q = input.value.trim();
      var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      active = -1;
      if (!data) { list.innerHTML = ''; label.textContent = ''; hint.textContent = '글 목록을 불러오는 중…'; return; }
      if (!terms.length) {
        list.innerHTML = data.slice(0, 6).map(function (p) { return item(p, []); }).join('');
        label.textContent = data.length ? '강의 목록' : '';
        hint.textContent = data.length ? '' : '아직 글이 없습니다.';
        return;
      }
      var found = [];
      data.forEach(function (p) {
        var title = p.title.toLowerCase(), cat = (p.category || '').toLowerCase(), score = 0;
        for (var i = 0; i < terms.length; i++) {
          var t = terms[i], a = title.indexOf(t) !== -1, b = cat.indexOf(t) !== -1;
          if (!a && !b) return;
          score += (a ? 10 : 0) + (b ? 3 : 0);
        }
        found.push({ p: p, score: score });
      });
      found.sort(function (x, y) { return y.score - x.score; });
      list.innerHTML = found.slice(0, 20).map(function (r) { return item(r.p, terms); }).join('');
      label.textContent = found.length ? '검색 결과 ' + found.length + '개' : '';
      hint.textContent = found.length ? '' : '“' + q + '”에 맞는 글이 없습니다.';
      if (found.length) setActive(0);
    };
    var openSearch = function () {
      lastFocus = document.activeElement;
      setMenu(false);
      search.hidden = false;
      body.classList.add('search-open');
      input.value = '';
      render();
      input.focus();
      load().then(render);
    };
    closeSearch = function () {
      if (search.hidden) return;
      search.hidden = true;
      body.classList.remove('search-open');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };
    document.querySelectorAll('.search-open').forEach(function (b) { b.addEventListener('click', openSearch); });
    search.querySelectorAll('[data-close]').forEach(function (el) { el.addEventListener('click', closeSearch); });
    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
      else if (e.key === 'Enter') {
        var a = list.children[active] && list.children[active].querySelector('a');
        if (a) { e.preventDefault(); location.href = a.href; }
      }
    });
    document.addEventListener('keydown', function (e) {
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.key === '/' && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        if (search.hidden) openSearch();
      }
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeSearch(); setMenu(false); }
  });

  var article = document.getElementById('article');
  // 강의 글 본문(_layouts/lecture.html의 .post 안). 강의 대주제 화면의 안내 글에는 강의 장과 접기를 만들지 않는다
  var lecture = article && article.closest('.post') ? article : null;
  // 공지 글(_layouts/notice.html의 .notice-post)은 문서형이라 강의 장 번호 카드와 접기를 만들지 않고, 오른쪽 목차만 만든다(공지 관리 설계 문서 "공지 영역과 문서형 화면")
  var plain = lecture && lecture.closest('.notice-post') ? true : false;

  // 본문의 링크는 모두 새 탭으로 연다. 같은 쪽 안으로 가는 링크(#)는 그대로 둔다(UR25)
  if (lecture) {
    lecture.querySelectorAll('a[href]').forEach(function (a) {
      if (a.getAttribute('href').charAt(0) === '#') return;
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }

  // 본문 첫 '# 제목'이 글 제목과 같으면 지워 제목이 두 번 보이지 않게 한다
  var postTitle = document.querySelector('.post-title');
  if (lecture && postTitle) {
    var first = lecture.firstElementChild;
    if (first && first.tagName === 'H1' && first.textContent.trim() === postTitle.textContent.trim()) first.remove();
  }

  // 강의 장: 본문에서 가장 큰 제목 단계의 제목마다, 그 제목부터 다음 같은 단계 제목 앞까지를 section.sx-sec으로 묶는다.
  // 제목은 머리(.sx-head)에 두고 나머지는 접는 상자(.sx-body)에 넣는다. 모두 펼친 상태로 시작하고, 머리 오른쪽 버튼이나 머리를 누르면 하나씩 접고 편다.
  // 글 front matter에 page_style이 있으면(.sx) `학습 목표` 밖의 강의 장 제목 앞에 1부터 번호를 붙이고, 캡처와 ①② 단계를 묶는다(모양은 assets/css/styles/<이름>.css).
  // 첫 강의 장 앞의 글(공지의 요약 칸)은 sx-intro로 묶는다(사이트 설계 "강의 장 번호와 강의 항 표시")
  var folds = [];
  var foldAll = document.querySelector('.fold-all');
  function setFold(sec, open) {
    sec.classList.toggle('sx-closed', !open);
    sec._body.style.height = '';
    sec._fold.setAttribute('aria-expanded', open ? 'true' : 'false');
    sec._fold.querySelector('.sx-fold-label').textContent = open ? '접기' : '펼치기';
  }
  function syncFoldAll() {
    if (!foldAll) return;
    var anyOpen = folds.some(function (s) { return !s.classList.contains('sx-closed'); });
    foldAll.textContent = anyOpen ? '모두 접기' : '모두 펼치기';
    foldAll.setAttribute('aria-pressed', anyOpen ? 'false' : 'true');
  }
  function toggleFold(sec) {
    var body = sec._body, opening = sec.classList.contains('sx-closed');
    var start = body.offsetHeight;
    setFold(sec, opening);
    var end = opening ? body.scrollHeight : 0;
    if (!opening) sec.classList.remove('sx-closed');
    body.style.height = start + 'px';
    requestAnimationFrame(function () { body.style.height = end + 'px'; });
    setTimeout(function () {
      if (!opening) sec.classList.add('sx-closed');
      body.style.height = '';
    }, 280);
    if (foldAll) setTimeout(syncFoldAll, 300);
  }
  if (lecture && !plain) {
    var isHead =function (el) { return /^H[1-4]$/.test(el.tagName); };
    var levels = Array.prototype.filter.call(lecture.children, isHead).map(function (h) { return +h.tagName.charAt(1); });
    var secLv = Math.min.apply(null, levels);
    var styled = lecture.classList.contains('sx');
    var sec = null, chapNo = 0, intro = null, tabSeq = 0;
    Array.prototype.slice.call(lecture.children).forEach(function (el) {
      if (isHead(el) && +el.tagName.charAt(1) === secLv) {
        sec = document.createElement('section'); sec.className = 'sx-sec';
        lecture.insertBefore(sec, el);
        el.classList.add('sx-h');
        sec._no = 0;
        if (styled && !/^\s*학습 목표\s*$/.test(el.textContent)) {
          chapNo += 1; sec._no = chapNo;
          var num = document.createElement('span'); num.className = 'sx-num'; num.textContent = chapNo + '.';
          el.insertBefore(document.createTextNode(' '), el.firstChild);
          el.insertBefore(num, el.firstChild);
        }
        var head = document.createElement('div'); head.className = 'sx-head';
        var text = document.createElement('div'); text.className = 'sx-head-text';
        text.appendChild(el); head.appendChild(text);
        var fold = document.createElement('button'); fold.type = 'button'; fold.className = 'sx-fold';
        fold.innerHTML = '<span class="sx-fold-label"></span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        head.appendChild(fold);
        var body = document.createElement('div'); body.className = 'sx-body';
        sec.appendChild(head); sec.appendChild(body);
        sec._body = body; sec._fold = fold;
        (function (s) {
          fold.addEventListener('click', function (e) { e.stopPropagation(); toggleFold(s); });
          head.addEventListener('click', function (e) { if (!e.target.closest('a, button')) toggleFold(s); });
        })(sec);
        setFold(sec, true);
        folds.push(sec);
        return;
      }
      if (sec) { sec._body.appendChild(el); return; }
      if (styled && el.tagName !== 'SCRIPT') {
        if (!intro) { intro = document.createElement('div'); intro.className = 'sx-intro'; lecture.insertBefore(intro, el); }
        intro.appendChild(el);
      }
    });

    if (styled) {
      // 캡처: 이미지 하나뿐인 문단(![캡션](그림))은 그림과 캡션(alt)으로, 아직 그림이 없는 자리 표시 문단
      // ([화면 캡처: 이름 — 설명], [삽화: 이름 — 설명. 프롬프트: 경로] 다음 줄 ▲ 캡션)은 그림 틀로 만든다. 삽화 자리의 프롬프트 경로는 제작용이라 보이지 않는다. 바로 뒤의 ①② 단계 문단은 같은 묶음(.sx-group)에 넣는다
      var stepMark = function (el) {
        var t = el && el.tagName === 'P' && el.firstChild && el.firstChild.nodeType === 3 ? el.firstChild.nodeValue.replace(/^\s+/, '') : '';
        return /^[①-⑳]/.test(t) ? t.charAt(0) : null;
      };
      var isCap = function (el) { return el && el.tagName === 'P' && el.textContent.trim().charAt(0) === '▲'; };
      var capText = function (h) { return h.replace(/^\s*(▲|&#9650;)\s*/, ''); };
      // 마크다운의 연속된 행은 한 문단으로 나온다. 인라인 코드와 링크 안의 글자는 그대로 둔다.
      lecture.querySelectorAll('.sx-body > p').forEach(function (p) {
        if (!stepMark(p)) return;
        var current = p, nodes = Array.from(p.childNodes);
        p.replaceChildren();
        nodes.forEach(function (node) {
          if (node.nodeType !== 3) { current.appendChild(node); return; }
          var lines = node.nodeValue.split(/\r?\n(?=[ \t]*[①-⑳])/);
          if (current.lastChild && current.lastChild.nodeName === 'BR' && /^[ \t]*[①-⑳]/.test(lines[0])) lines.unshift('');
          lines.forEach(function (line, index) {
            if (index) {
              if (current.lastChild && current.lastChild.nodeName === 'BR') current.lastChild.remove();
              var next = document.createElement('p');
              current.after(next); current = next;
            }
            if (line) current.appendChild(document.createTextNode(line));
          });
        });
      });
      var makeSteps = function (firstStep) {
        var ol = document.createElement('ol'); ol.className = 'sx-steps';
        var p = firstStep;
        while (p && stepMark(p)) {
          var next = p.nextElementSibling, mark = stepMark(p), li = document.createElement('li');
          var n = document.createElement('span'); n.className = 'sx-n'; n.textContent = mark; n.setAttribute('data-d', String(mark.charCodeAt(0) - 0x245F));
          p.firstChild.nodeValue = p.firstChild.nodeValue.replace(/^\s*[①-⑳]\s*/, '');
          var txt = document.createElement('div'); txt.className = 'sx-text'; txt.innerHTML = p.innerHTML;
          li.appendChild(n); li.appendChild(txt); ol.appendChild(li); p.remove(); p = next;
        }
        return ol;
      };
      var shot = function (p) {
        var img = p.children.length === 1 && p.firstElementChild.tagName === 'IMG' && p.textContent.trim() === '' ? p.firstElementChild : null;
        var m = !img && p.innerHTML.match(/^\s*\[(화면 캡처|인포그래픽|이미지|삽화): ([^\s—]+)\s*—\s*([\s\S]*?)\]\s*(?:<br\s*\/?>)?\s*((?:▲|&#9650;)[\s\S]*)?$/);
        if (!img && !m) return null;
        var fig = document.createElement('figure'); fig.className = 'sx-shot';
        var cap = document.createElement('figcaption');
        if (img) {
          fig.classList.add('sx-img'); fig.appendChild(img);
          cap.textContent = img.getAttribute('alt') || '';
        } else {
          var desc = m[3].replace(/\s*프롬프트:\s*[^\s<]+\s*$/, '');
          if (m[1] === '이미지') {
            // 이미지 자리: 프롬프트 글상자와 복사 버튼을 두고, 파일명은 글상자 위에 따로 크게 보인다. 글은 강의 소주제별 프롬프트 파일에 Claude가
            // 쓴 글 그대로다(아래 SX_PROMPTS). 사용자가 그림을 만들 때 프롬프트 파일을 열지 않고 사이트에서 바로 복사해 쓰기 위해서다
            // (education/02-design/site.md "강의 페이지 동작과 모양")
            fig._promptId = m[2];
            fig.innerHTML = '<div class="sx-frame sx-has-prompt"><span class="sx-kind">' + m[1] + '</span><span class="sx-id">' + m[2] + '</span><pre class="sx-prompt"></pre><button type="button" class="sx-copy">프롬프트 복사</button></div>';
            var copyBtn = fig.querySelector('.sx-copy');
            copyBtn.addEventListener('click', function () {
              var prompt = fig.querySelector('.sx-prompt').textContent;
              var done = function () {
                copyBtn.textContent = '복사했습니다';
                setTimeout(function () { copyBtn.textContent = '프롬프트 복사'; }, 1500);
              };
              // 클립보드 쓰기가 막힌 브라우저에서는 숨긴 글상자를 골라 복사한다
              var fallback = function () {
                var ta = document.createElement('textarea'); ta.value = prompt; ta.setAttribute('readonly', '');
                ta.style.position = 'absolute'; ta.style.left = '-9999px'; document.body.appendChild(ta); ta.select();
                var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
                ta.remove(); if (ok) done();
              };
              if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(prompt).then(done, fallback);
              else fallback();
            });
          } else {
            fig.innerHTML = '<div class="sx-frame"><span class="sx-kind">' + m[1] + '</span><span class="sx-id">' + m[2] + '</span><span class="sx-desc">' + desc + '</span></div>';
          }
          if (m[4]) cap.innerHTML = capText(m[4]);
        }
        var after = p.nextElementSibling;
        if (isCap(after)) { cap.innerHTML = capText(after.innerHTML); after.remove(); }
        if (cap.textContent.trim()) fig.appendChild(cap);
        return fig;
      };
      lecture.querySelectorAll('.sx-body > p').forEach(function (p) {
        if (!p.isConnected) return;
        var fig = shot(p);
        if (!fig) return;
        var group = document.createElement('div'); group.className = 'sx-group';
        p.parentNode.insertBefore(group, p);
        group.appendChild(fig);
        var after = p.nextElementSibling; p.remove();
        if (stepMark(after)) group.appendChild(makeSteps(after));
        else group.classList.add('sx-solo');
      });
      // 캡처 없이 이어지는 ①② 단계: makeSteps가 단계 문단을 지우므로, 자리 표시를 먼저 넣고 만든 목록으로 바꾼다.
      // 지운 문단 앞에 넣으려다 오류로 스크립트가 멈춰, 요약 줄과 강의 절 번호가 빠진 강의가 있었다(2026-10-19)
      lecture.querySelectorAll('.sx-body > p').forEach(function (p) {
        if (!p.isConnected || !stepMark(p)) return;
        var parent = p.parentNode, spot = document.createComment('steps');
        parent.insertBefore(spot, p);
        parent.replaceChild(makeSteps(p), spot);
      });

      // 강의 장 요약 줄과 강의 절 번호(골든 HTML의 구조만 참고했고, 모양은 사이트의 제목과 회색 글자 그대로다):
      // 강의 장의 첫 문단이 `→ `로 시작하면 강의 장 제목 아래(접어도 보이는 자리)로 옮기고,
      // 강의 장 안의 h3(강의 절)에 N.M 번호를 붙인다. N은 강의 장 번호(학습 목표 밖의 강의 장을 1부터)다. h4(강의 항)에는 번호를 붙이지 않는다
      folds.forEach(function (s, i) {
        var first = s._body.firstElementChild;
        if (first && first.tagName === 'P' && /^\s*→\s/.test(first.textContent)) {
          first.className = 'sx-lead';
          s.querySelector('.sx-head-text').appendChild(first);
        }
        // 단계 묶음: `#### 단계: <제목>`과 그 아래 글(다음 제목 앞까지)을 단계 하나(sx-step)로, 이어지는 단계들을 한 묶음(sx-stepper)으로 묶는다.
        // 번호는 묶음마다 1부터 사이트가 붙이고, 제목 앞의 "단계:"는 화면에서 뺀다. 강의 항과 더 알아보기보다 먼저 묶어 항으로 세지 않게 한다(사이트 설계 "단계 묶음")
        // 탭 묶음: `#### 탭: <이름>`과 그 아래 글(다음 `#### 탭:`, `###`, `##`, 탭이나 단계가 아닌 `####` 앞까지)을 탭 하나로, 이어지는 탭을 한 묶음(sx-tabs)으로 묶는다.
        // 탭 안의 `#### 단계:`는 아래 단계 묶음이 탭 안에서 묶는다. 처음에는 첫 탭이 열려 있다(사이트 설계 "탭 묶음")
        var tabsBox = null;
        Array.prototype.slice.call(s._body.children).forEach(function (el) {
          if (el.tagName !== 'H4' || !/^\s*탭\s*:/.test(el.textContent)) return;
          if (!tabsBox || tabsBox.nextElementSibling !== el) {
            tabsBox = document.createElement('div'); tabsBox.className = 'sx-tabs';
            var list = document.createElement('div'); list.className = 'sx-tablist'; list.setAttribute('role', 'tablist');
            tabsBox.appendChild(list); el.parentNode.insertBefore(tabsBox, el);
            list.addEventListener('click', function (e) {
              var b = e.target.closest('.sx-tab'); if (!b) return;
              var box = b.closest('.sx-tabs');
              box.querySelectorAll('.sx-tab').forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); x.tabIndex = x === b ? 0 : -1; });
              box.querySelectorAll(':scope > .sx-tab-panel').forEach(function (pn) { pn.hidden = pn.id !== b.getAttribute('aria-controls'); });
            });
          }
          tabSeq += 1;
          var id = 'sx-tab-' + tabSeq, first = !tabsBox.querySelector('.sx-tab');
          var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'sx-tab'; btn.id = id + '-t';
          btn.setAttribute('role', 'tab'); btn.setAttribute('aria-controls', id); btn.setAttribute('aria-selected', first ? 'true' : 'false'); btn.tabIndex = first ? 0 : -1;
          btn.textContent = el.textContent.replace(/^\s*탭\s*:\s*/, '').trim();
          var panel = document.createElement('div'); panel.className = 'sx-tab-panel'; panel.id = id; panel.hidden = !first;
          panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', btn.id);
          tabsBox.firstChild.appendChild(btn); tabsBox.appendChild(panel);
          var next = el.nextElementSibling; el.remove();
          while (next && !/^H[1-3]$/.test(next.tagName) && !(next.tagName === 'H4' && !/^\s*단계\s*:/.test(next.textContent))) {
            var after = next.nextElementSibling; panel.appendChild(next); next = after;
          }
        });
        var stepper = null;
        Array.prototype.slice.call(s._body.querySelectorAll(':scope > h4, :scope > .sx-tabs > .sx-tab-panel > h4')).forEach(function (el) {
          if (el.tagName !== 'H4' || !/^\s*단계\s*:/.test(el.textContent)) return;
          if (!stepper || stepper.nextElementSibling !== el) {
            stepper = document.createElement('div'); stepper.className = 'sx-stepper';
            el.parentNode.insertBefore(stepper, el);
          }
          var step = document.createElement('div'); step.className = 'sx-step';
          var n = document.createElement('span'); n.className = 'sx-step-n'; n.setAttribute('aria-hidden', 'true');
          n.textContent = String(stepper.children.length + 1);
          var main = document.createElement('div'); main.className = 'sx-step-main';
          step.appendChild(n); step.appendChild(main); stepper.appendChild(step);
          var t = el.firstChild;
          if (t && t.nodeType === 3) t.nodeValue = t.nodeValue.replace(/^\s*단계\s*:\s*/, '');
          el.classList.add('sx-step-h');
          var next = el;
          while (next && !(next !== el && /^H[1-4]$/.test(next.tagName))) {
            var after = next.nextElementSibling; main.appendChild(next); next = after;
          }
        });
        // 더 알아보기: `#### 더 알아보기: …` 제목과 그 아래 글(다음 제목 앞까지)을 번호 없는 작은 참고 글(more-note)로 묶는다.
        // 번호를 단 절으로 두면 본 흐름처럼 읽혀, 참고사항처럼 작게 보이게 해 달라고 사용자가 짚었다(사용자 결정, 2026-10-22)
        Array.prototype.slice.call(s._body.children).forEach(function (el) {
          if (el.tagName !== 'H4' || !/^\s*더 알아보기/.test(el.textContent)) return;
          var note = document.createElement('div'); note.className = 'more-note';
          el.parentNode.insertBefore(note, el);
          el.classList.add('more-h');
          var next = el;
          while (next && !(next !== el && /^H[1-4]$/.test(next.tagName))) {
            var after = next.nextElementSibling; note.appendChild(next); next = after;
          }
        });
        // 강의 항: `#### 제목`(더 알아보기 빼고)과 그 아래 글(다음 제목 앞까지)을 번호 없는 묶음(hang)으로 묶고 제목을 진한 사각 라벨로 그려 강의 절 안에 든 것으로 보이게 한다(사용자 결정, 2026-11-01)
        Array.prototype.slice.call(s._body.children).forEach(function (el) {
          if (el.tagName !== 'H4' || el.classList.contains('more-h')) return;
          var hang = document.createElement('div'); hang.className = 'hang';
          el.parentNode.insertBefore(hang, el);
          var next = el;
          while (next && !(next !== el && /^H[1-4]$/.test(next.tagName))) {
            var after = next.nextElementSibling; hang.appendChild(next); next = after;
          }
        });
        var m = 0;
        Array.prototype.forEach.call(s._body.children, function (el) {
          if (el.tagName !== 'H3') return;
          m += 1;
          var num = document.createElement('span'); num.className = 'sx-subnum';
          num.textContent = s._no + '.' + m;
          el.insertBefore(document.createTextNode(' '), el.firstChild);
          el.insertBefore(num, el.firstChild);
        });
      });

      // 저장 위치: 그림은 강의마다 그 강의 폴더 안에서 관리해(2026-11-18 사용자가 정함) 강의 대주제 폴더 기준 `<NN>/image-work/new/<위치>.png`로 적는다.
      // 이 PC의 경로를 쓰지 않아 공개 사이트에 경로가 나가지 않는다.
      // 프롬프트 파일의 글에 이 줄이 있으면 또 붙이지 않는다(작업 261029-69)
      var saveLine = function (id) {
        // 강의 번호는 레이아웃이 SX_LECTURE로 넣고, 없으면 주소(/<slug>/<강의 번호>/)에서 읽는다
        var no = window.SX_LECTURE || (location.pathname.split('/').filter(Boolean)[1] || '');
        return '저장 위치: ' + ('0' + no).slice(-2) + '/image-work/new/' + id + '.png';
      };
      // 이미지 자리의 프롬프트 글: 강의 폴더의 그림 요청 프롬프트(<NN>/image-work/request-prompts/<위치>.md)에 Claude가 쓴 글을 그대로 보인다(레이아웃이 SX_PROMPTS로 넣는다).
      // 글에 저장 위치 줄이 없으면 끝에 붙인다. 파일에 글이 없는 자리는 "프롬프트 파일에 없음"만 보이고 복사 버튼을 두지 않는다(작업 261029-78)
      lecture.querySelectorAll('.sx-shot').forEach(function (fig) {
        if (!fig._promptId) return;
        // 공개 사이트는 배포 도구가 SX_PROMPTS를 null로 지운다. 그때는 프롬프트 상자와 복사 버튼을 빼고 그림 이름만 둔다(2026-11-15)
        if (window.SX_PROMPTS === null) {
          fig.querySelector('.sx-frame').classList.remove('sx-has-prompt');
          fig.querySelector('.sx-prompt').remove();
          fig.querySelector('.sx-copy').remove();
          return;
        }
        var text = window.SX_PROMPTS && window.SX_PROMPTS[fig._promptId];
        fig.querySelector('.sx-prompt').textContent = text ? text.replace(/\s+$/, '') + (/^(\* )?저장 위치:/m.test(text) ? '' : '\n' + saveLine(fig._promptId)) : '프롬프트 파일에 없음';
        if (!text) fig.querySelector('.sx-copy').remove();
      });
    }

    // 질문: 원고의 `> **❓ 질문**` 인용은 상자로 두지 않고 말풍선 선 그림을 단 질문 줄(q-line)로 바꾼다(사용자 결정, 2026-10-19).
    // 칸 안의 Q 글자는 강의 장 번호 칸(채운 칸 안의 숫자)과 같아 보여 바탕 없는 선 그림으로 바꿨다
    lecture.querySelectorAll('blockquote').forEach(function (q) {
      var p = q.firstElementChild, st = p && p.tagName === 'P' ? p.firstElementChild : null;
      if (!st || st.tagName !== 'STRONG' || p.firstChild !== st || !/^❓/.test(st.textContent.trim())) return;
      q.classList.add('q-line');
      var mark = document.createElement('span');
      mark.className = 'q-mark'; mark.setAttribute('aria-hidden', 'true');
      mark.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M12 3.6c4.7 0 8.4 3.3 8.4 7.4s-3.7 7.4-8.4 7.4c-1 0-2-.15-2.9-.43L4.6 19.9l1.2-3.7C4.4 14.9 3.6 13 3.6 11c0-4.1 3.7-7.4 8.4-7.4z"/>' +
        '<path d="M9.9 9.1a2.2 2.2 0 0 1 4.3.6c0 1.5-2.2 1.8-2.2 3.2"/><path d="M12 15.6v.05"/></svg>';
      q.insertBefore(mark, p);
    });

    // 잇는 줄: 강의 장 끝의 `> **↓ 이어서**` 인용은 상자로 두지 않고 옅은 구분선 아래 흐린 글자의 잇는 줄(go-line)로 그린다.
    // 일반 문단은 본문과, 질문 줄은 할 일과 구분되지 않아 사용자가 전용 모양을 골랐다(사용자 결정, 2026-10-26).
    // 강의 끝의 `> **→ 다음 강의**`, `> **→ 다음 주제**`도 같은 잇는 줄로 그린다. 정리 상자와 같은 상자라 둘이 구분되지 않았다(사용자 결정, 2026-11-03, 작업 261103-22)
    lecture.querySelectorAll('blockquote').forEach(function (q) {
      var p = q.firstElementChild, st = p && p.tagName === 'P' ? p.firstElementChild : null;
      if (!st || st.tagName !== 'STRONG' || p.firstChild !== st || !/^[↓→]/.test(st.textContent.trim())) return;
      // 강의 장 끝의 `↓ 이어서` 줄은 그리지 않는다. 원고에 남은 줄도 화면에서 뺀다(사용자 직접, 2026-11-04, 작업 261104-12, "줄 전체 빼")
      if (/^↓/.test(st.textContent.trim())) { q.remove(); return; }
      q.classList.add('go-line');
    });

    // 안내 상자 종류: 라벨로 상자를 참고, 정보, 팁, 경고로 가르고(co-note, co-info, co-tip, co-warn), 라벨 앞 그림 글자를 co-emoji로 감싸고
    // 그 종류의 선 아이콘(co-icon)을 넣는다. 원고의 글은 바꾸지 않는다. 세 테마가 같은 모양으로 그린다(lecture.css, 사이트 설계 "세 테마 본문의 같은 구조")
    var CO_KIND = [[/^💡\s*(사용 환경|용어 정리)/, 'info'], [/^(💡\s*참고|🎬)/, 'note'], [/^(💡|📌|✔)/, 'tip'], [/^⚠/, 'warn']];
    var CO_ICON = {
      note: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',
      info: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 11v5M12 8v.01"/>',
      tip: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.9 10.6c.6.5.9 1.3.9 2.1V16h6v-.3c0-.8.3-1.6.9-2.1A6 6 0 0 0 12 3z"/>',
      warn: '<path d="M10.3 4.2L2.7 17.5A2 2 0 0 0 4.4 20.5h15.2a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 10v4M12 17v.01"/>'
    };
    lecture.querySelectorAll('blockquote').forEach(function (q) {
      if (q.classList.contains('q-line') || q.classList.contains('go-line')) return;
      var p = q.firstElementChild, st = p && p.tagName === 'P' ? p.firstElementChild : null;
      var label = st && st.tagName === 'STRONG' && p.firstChild === st ? st.textContent.trim() : '';
      var kind = 'info';
      for (var k = 0; k < CO_KIND.length; k++) if (CO_KIND[k][0].test(label)) { kind = CO_KIND[k][1]; break; }
      q.classList.add('co', 'co-' + kind);
      if (label) {
        var tn = st.firstChild, em = tn && tn.nodeType === 3 ? tn.nodeValue.match(/^\s*([^\s가-힣A-Za-z0-9]+)\s*/) : null;
        if (em) {
          var sp = document.createElement('span'); sp.className = 'co-emoji'; sp.textContent = em[0];
          tn.nodeValue = tn.nodeValue.slice(em[0].length);
          st.insertBefore(sp, tn);
        }
        st.classList.add('co-label');
      }
      var icon = document.createElement('span'); icon.className = 'co-icon'; icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + CO_ICON[kind] + '</svg>';
      // 아이콘은 끝에 붙이고 CSS가 왼쪽 위에 놓는다. 앞에 넣으면 라벨을 고르는 `blockquote > p:first-child` 규칙이 다른 테마에서 깨진다
      q.appendChild(icon);
    });

    // 대화 줄: 원고의 `- **이름:** "말"` 글머리표는 이름 칩과 다음 줄의 큰 글씨 말로 된 대화 줄(say-line)로 바꾼다.
    // 말이 본문 글씨와 같아 눈에 들어오지 않는다고 사용자가 짚었다(사용자 결정, 2026-10-22)
    lecture.querySelectorAll('li').forEach(function (li) {
      var st = li.firstElementChild;
      if (!st || st.tagName !== 'STRONG' || li.firstChild !== st || !/:$/.test(st.textContent.trim())) return;
      var rest = '';
      for (var n = st.nextSibling; n; n = n.nextSibling) rest += n.textContent;
      if (!/^\s*["“]/.test(rest)) return;
      var say = document.createElement('span');
      say.className = 'say-text';
      while (st.nextSibling) say.appendChild(st.nextSibling);
      if (say.firstChild && say.firstChild.nodeType === 3) say.firstChild.data = say.firstChild.data.replace(/^\s+/, '');
      st.textContent = st.textContent.trim().replace(/:$/, '');
      st.classList.add('say-who');
      li.classList.add('say-line');
      li.appendChild(say);
      li.parentElement.classList.add('say-list');
    });

    // 형광펜: 원고의 `==문장==`은 마크다운 변환이 글자 그대로 두므로, 코드 밖의 글자에서 찾아 형광펜(mark.hl)으로 바꾼다.
    // 굵은 글씨는 결론, 형광펜은 꼭 기억할 문장으로 쓰임을 나눈다(사용자 결정, 2026-10-22)
    // 여는 `==`와 닫는 `==`는 같은 문단 안에서 짝을 짓는다. 그 사이에 `코드`나 굵은 글씨가 끼어 글자가 여러 조각으로 나뉘어도
    // 한 형광펜으로 묶는다(2026-12-15. 그 전에는 글자 조각마다 따로 찾아서, 사이에 `코드`가 든 형광펜은 `==`가 그대로 보이고 다른 문장에 밑줄이 그어졌다).
    var HL_BLOCK = 'p, li, td, th, dd, dt, h4, h5, h6, summary';
    var hlBlockOf = function (t) { return t.parentElement.closest(HL_BLOCK) || t.parentElement; };
    var hlSkip = function (t) { return !!t.parentElement.closest('pre, code'); };
    var walker = document.createTreeWalker(lecture, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        return n.data.indexOf('==') < 0 || hlSkip(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var hlBlocks = [];
    while (walker.nextNode()) {
      var hlBlock = hlBlockOf(walker.currentNode);
      if (hlBlocks.indexOf(hlBlock) < 0) hlBlocks.push(hlBlock);
    }
    hlBlocks.forEach(function (block) {
      // 이 문단의 코드 밖 글자에서 `=`가 꼭 두 개인 자리를 문서 차례로 모은다
      var tw = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
        acceptNode: function (t) {
          return hlSkip(t) || hlBlockOf(t) !== block ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
      });
      var spots = [];
      while (tw.nextNode()) {
        var re = /(^|[^=])==(?!=)/g, m;
        while ((m = re.exec(tw.currentNode.data))) {
          spots.push({ node: tw.currentNode, at: m.index + m[1].length });
          re.lastIndex = m.index + m[1].length + 2;
        }
      }
      // 앞에서부터 여는 자리와 닫는 자리를 짝짓는다. 사이가 비었거나 줄이 바뀌면 여는 자리를 글자로 두고 다음 자리부터 다시 짝짓는다
      var pairs = [];
      for (var i = 0; i + 1 < spots.length;) {
        var r = document.createRange();
        r.setStart(spots[i].node, spots[i].at + 2);
        r.setEnd(spots[i + 1].node, spots[i + 1].at);
        var inner = r.toString();
        if (!inner || inner.indexOf('\n') >= 0) { i += 1; continue; }
        pairs.push([spots[i], spots[i + 1]]);
        i += 2;
      }
      // 뒤의 짝부터 바꿔야 앞의 짝이 적어 둔 자리가 그대로 남는다
      for (var k = pairs.length - 1; k >= 0; k--) {
        var open = pairs[k][0], close = pairs[k][1];
        var range = document.createRange();
        range.setStart(open.node, open.at + 2);
        range.setEnd(close.node, close.at);
        var mark = document.createElement('mark');
        mark.className = 'hl';
        mark.appendChild(range.extractContents());
        range.insertNode(mark);
        // 닫는 `==`는 형광펜 바로 뒤의 글자 조각 맨 앞에, 여는 `==`는 여는 조각의 끝에 남아 있다
        var tail = open.node === close.node ? mark.nextSibling : close.node;
        if (tail && tail.nodeType === 3 && tail.data.slice(0, 2) === '==') tail.deleteData(0, 2);
        if (open.node.data.slice(open.at, open.at + 2) === '==') open.node.deleteData(open.at, 2);
      }
    });
  }
  if (foldAll && folds.length) {
    foldAll.hidden = false;
    syncFoldAll();
    foldAll.addEventListener('click', function () {
      // 화면에 보이는 맨 위 강의 장 제목을 기억했다가, 접거나 편 뒤 그 제목이 같은 자리에 오게 한다.
      // 긴 강의 장 중간을 읽고 있어 화면에 강의 장 제목이 없으면, 읽던 강의 장의 제목을 화면 맨 위(24px)에 둔다
      var anchor = null, before = 0;
      folds.forEach(function (s) {
        var r = s.querySelector('.sx-h').getBoundingClientRect();
        if (!anchor && r.bottom > 0 && r.top < window.innerHeight) { anchor = s.querySelector('.sx-h'); before = r.top; }
      });
      if (!anchor) folds.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (!anchor && r.top <= 0 && r.bottom > 0) { anchor = s.querySelector('.sx-h'); before = 24; }
      });
      var open = foldAll.textContent !== '모두 접기';
      folds.forEach(function (s) { setFold(s, open); });
      syncFoldAll();
      if (anchor) window.scrollBy(0, anchor.getBoundingClientRect().top - before);
    });
  }

  // 표를 가로 스크롤 상자로 감싼다
  document.querySelectorAll('.article table').forEach(function (t) {
    if (t.parentElement.classList.contains('table-wrap')) return;
    var w = document.createElement('div');
    w.className = 'table-wrap';
    t.parentNode.insertBefore(w, t);
    w.appendChild(t);
  });

  // 표의 짧은 칸 맞추기: 칸의 한 줄 너비(가장 긴 글을 한 줄에 놓은 너비, 머리 칸 포함)가 표 너비의 SHORT_SHARE 이하이고
  // 표에서 가장 넓은 칸의 한 줄 너비의 절반 이하이면 짧은 칸으로 보고 그 너비만 쓴다(작업 261028-31, 261103-21).
  // 나머지 칸은 table-layout: fixed가 남은 너비를 같게 나눈다. 모든 칸이 짧거나 길면 모든 칸을 같게 둔다(작업 261028-09).
  // 글자 수로 가르면 "Anthropic" 9자와 "Claude 앱(claude.ai)" 19자가 경계를 넘어 칸 폭이 어긋났다
  var SHORT_SHARE = 1 / 3;
  var measure = document.createElement('canvas').getContext('2d');
  function fitTables() {
  document.querySelectorAll('.article table').forEach(function (t) {
    var tw = t.parentElement.clientWidth;
    if (!tw) return;
    var auto = t.querySelector('colgroup[data-auto]');
    if (auto) auto.parentNode.removeChild(auto);
    if (!t.rows.length || t.querySelector('colgroup')) return;
    var n = t.rows[0].cells.length, need = [], short = 0, pxs = [];
    for (var c = 0; c < n; c++) {
      var px = 0;
      for (var r = 0; r < t.rows.length; r++) {
        var cell = t.rows[r].cells[c];
        if (!cell) continue;
        var text = cell.textContent.trim(), cs = getComputedStyle(cell);
        measure.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
        px = Math.max(px, measure.measureText(text).width + parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight) + 12);
      }
      pxs.push(px);
    }
    var longest = Math.max.apply(null, pxs);
    pxs.forEach(function (px) {
      var isShort = px <= tw * SHORT_SHARE && px * 2 <= longest;
      need.push(isShort ? px : 0);
      if (isShort) short++;
    });
    if (short === 0 || short === n) return;
    var base = parseFloat(getComputedStyle(t).fontSize);
    var cg = document.createElement('colgroup');
    cg.setAttribute('data-auto', '1');
    need.forEach(function (px) {
      var col = document.createElement('col');
      if (px) col.style.width = (px / base).toFixed(2) + 'em';
      cg.appendChild(col);
    });
    t.insertBefore(cg, t.firstChild);
  });
  }
  // 칸 너비는 글꼴이 다 받아진 뒤와 테마를 바꿀 때 다시 정하고, 잰 너비에 여유 8px를 더한다. 문서 테마의 명조체가 헥사의 글꼴보다 넓어, 헥사로 정한 너비에서 문서 테마로 바꾸면 "하는 일"이 줄 꺾였다(2026-11-01)
  fitTables();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTables);
  document.addEventListener('site-theme-change', function () {
    fitTables();
    if (document.fonts && document.fonts.ready) requestAnimationFrame(function () { document.fonts.ready.then(fitTables); });
  });

  // 잠긴 강의 그림 풀기: 배포가 잠긴 강의의 그림을 <이름>.enc로 암호화하고, 그 열쇠를 페이지와 함께 암호화한 meta image-key에 넣는다.
  // 페이지가 풀린 뒤 그림 자리가 화면에 가까워지면 받아 풀고 blob 주소로 건다. 본문만 잠기고 그림은 평문으로 공개됐기 때문이다(작업 261028-43)
  var encImgs = document.querySelectorAll('img[data-enc-src]');
  if (encImgs.length) {
    var keyMeta = document.querySelector('meta[name="image-key"]');
    var keyHex = ((keyMeta && keyMeta.getAttribute('content')) || '').match(/../g) || [];
    var keyBytes = new Uint8Array(keyHex.map(function (h) { return parseInt(h, 16); }));
    var keyP = window.crypto && crypto.subtle && keyBytes.length === 32
      ? crypto.subtle.importKey('raw', keyBytes, 'AES-GCM', false, ['decrypt'])
      : Promise.reject(new Error('그림 열쇠가 없다'));
    keyP.catch(function () {});
    var encFail = function (img) {
      var note = document.createElement('p');
      note.className = 'enc-img-fail';
      note.textContent = '그림을 열지 못했습니다. 페이지를 새로 고쳐 비밀번호를 다시 넣어 주세요.';
      img.insertAdjacentElement('afterend', note);
    };
    var encLoad = function (img) {
      Promise.all([keyP, fetch(img.getAttribute('data-enc-src')).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })])
        .then(function (v) { var b = new Uint8Array(v[1]); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, v[0], b.slice(12)); })
        .then(function (plain) { img.src = URL.createObjectURL(new Blob([plain], { type: img.getAttribute('data-enc-type') || '' })); })
        .catch(function () { encFail(img); });
    };
    if ('IntersectionObserver' in window) {
      var encIo = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { encIo.unobserve(e.target); encLoad(e.target); } });
      }, { rootMargin: '800px 0px' });
      encImgs.forEach(function (img) { encIo.observe(img); });
    } else {
      encImgs.forEach(encLoad);
    }
  }

  // 그림 크게 보기: 본문 그림(.sx-img)을 누르면 어두운 바탕 위에 크게 띄우고, 오른쪽 위 닫기 버튼, 바깥 누르기, Esc로 닫는다.
  // 그림 아래에는 캡션을 둔다. 가로로 긴 그림과 화면 캡처의 작은 글자를 휴대폰에서도 읽게 하기 위해서다(작업 261028-34)
  var zoomImgs = document.querySelectorAll('.article .sx-img img');
  if (zoomImgs.length) {
    var zoom = document.createElement('div');
    zoom.className = 'img-zoom';
    zoom.hidden = true;
    zoom.setAttribute('role', 'dialog');
    zoom.setAttribute('aria-modal', 'true');
    zoom.setAttribute('aria-label', '그림 크게 보기');
    zoom.innerHTML = '<button type="button" class="img-zoom-close" aria-label="닫기">&times;</button><img alt=""><p class="img-zoom-cap"></p>';
    document.body.appendChild(zoom);
    var zImg = zoom.querySelector('img'), zCap = zoom.querySelector('.img-zoom-cap'), zClose = zoom.querySelector('.img-zoom-close'), zFrom = null;
    var closeZoom = function () {
      if (zoom.hidden) return;
      zoom.hidden = true;
      document.documentElement.classList.remove('img-zoom-open');
      if (zFrom) zFrom.focus();
    };
    zoomImgs.forEach(function (img) {
      img.setAttribute('tabindex', '0');
      var open = function () {
        var fig = img.closest('figure');
        var cap = fig && fig.querySelector('figcaption');
        zImg.src = img.currentSrc || img.src;
        zImg.alt = img.alt || '';
        zCap.textContent = cap ? cap.textContent.trim() : (img.alt || '');
        zCap.hidden = !zCap.textContent;
        zFrom = img;
        zoom.hidden = false;
        document.documentElement.classList.add('img-zoom-open');
        zClose.focus();
      };
      img.addEventListener('click', open);
      img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    zoom.addEventListener('click', closeZoom);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeZoom(); });
  }

  // 코드 색: 코드 블록의 language-<이름> class를 highlight.js 언어 이름으로 바꾼 뒤 칠하고 복사 버튼을 단다
  var langMap = { shell: 'bash', bash: 'bash', powershell: 'powershell', sql: 'sql', text: 'plaintext', claude: 'plaintext', chatgpt: 'plaintext', python: 'python', javascript: 'javascript', html: 'xml', css: 'css', json: 'json', yaml: 'yaml', csharp: 'csharp' };
  document.querySelectorAll('.article pre').forEach(function (pre) {
    var code = pre.querySelector('code');
    if (!code) return;
    var m = (code.className || '').match(/language-([\w-]+)/);
    var lang = m ? m[1] : 'text';
    code.className = 'language-' + (langMap[lang] || lang);
    if (window.hljs) { try { window.hljs.highlightElement(code); } catch (err) {} }

    var copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'copy-btn';
    copy.textContent = '복사';
    copy.addEventListener('click', function () {
      var text = code.innerText.replace(/\n$/, '');
      var done = function () {
        copy.textContent = '복사됨';
        copy.classList.add('done');
        setTimeout(function () { copy.textContent = '복사'; copy.classList.remove('done'); }, 1500);
      };
      var fallback = function () {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (err) {}
        ta.remove();
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
      else fallback();
    });
    pre.appendChild(copy);
  });

  // 오른쪽 목차: 강의 장 제목(.sx-h)과 그 아래 한 단계 제목으로 만든다(강의 장이 없으면 본문 제목 가운데 가장 큰 단계와 그 아래 한 단계).
  // 누른 제목이 접힌 강의 장 안에 있으면 그 강의 장을 먼저 펼친 뒤 이동한다.
  var toc = document.querySelector('.toc');
  var heads = [], tocLinks = [];
  if (lecture && toc) {
    heads = Array.prototype.filter.call(lecture.querySelectorAll('h1, h2, h3, h4'), function (h) {
      return h.textContent.trim();
    });
    var outer = heads.filter(function (h) { return !h.closest('.sx-body'); });
    var topLv = Math.min.apply(null, (outer.length ? outer : heads).map(function (h) { return +h.tagName.charAt(1); }));
    heads = heads.filter(function (h) { var lv = +h.tagName.charAt(1); return lv >= topLv && lv <= topLv + 1; });
    if (heads.length < 2) {
      heads = [];
      toc.closest('.post-wrap').classList.add('no-toc');
    } else {
      var ol = toc.querySelector('.toc-list');
      var group = -1;
      heads.forEach(function (h, i) {
        if (!h.id) h.id = 'section-' + (i + 1);
        var li = document.createElement('li');
        if (+h.tagName.charAt(1) > topLv) li.className = 'lv2'; else group++;
        li.setAttribute('data-group', group);
        var a = document.createElement('a');
        a.href = '#' + encodeURIComponent(h.id);
        a.textContent = h.textContent.trim();
        a.title = a.textContent;  // 한 줄에서 잘린 항목도 마우스를 올리면 전체 이름을 보인다(UR06)
        a.addEventListener('click', function (e) {
          e.preventDefault();
          var sec = h.closest('.sx-sec');
          if (sec && sec.classList.contains('sx-closed')) { setFold(sec, true); syncFoldAll(); }
          h.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (history.replaceState) history.replaceState(null, '', '#' + encodeURIComponent(h.id));
          setMenu(false);
        });
        li.appendChild(a);
        ol.appendChild(li);
        tocLinks.push(a);
      });
    }
  }

  // 스크롤: 읽은 정도 막대, 맨 위로 버튼, 목차의 지금 위치
  var bar = document.querySelector('.progress span');
  var toTop = document.querySelector('.to-top');
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
    if (toTop) toTop.classList.toggle('show', y > 600);
    if (tocLinks.length) {
      var cur = 0;
      heads.forEach(function (h, i) { if (h.offsetParent !== null && h.getBoundingClientRect().top < 140) cur = i; });
      tocLinks.forEach(function (a, i) { a.classList.toggle('active', i === cur); });
      // 강의 절은 지금 읽는 강의 장 것만 펼친다. 강의 장마다 강의 절을 두면 목차가 화면보다 길어져 지금 위치가 칸 밖으로 숨기 때문이다(UR6)
      var g = tocLinks[cur].parentNode.getAttribute('data-group');
      tocLinks.forEach(function (a) {
        var li = a.parentNode;
        if (li.classList.contains('lv2')) li.classList.toggle('open', li.getAttribute('data-group') === g);
      });
      // 강의 절이 많아 목차가 칸보다 길면 칸을 움직여 지금 위치 항목이 칸 안에 보이게 한다(UR6)
      var box = tocLinks[cur].closest('.toc-inner');
      if (box && box.scrollHeight > box.clientHeight) {
        var br = box.getBoundingClientRect(), ar = tocLinks[cur].getBoundingClientRect();
        if (ar.top < br.top + 56 || ar.bottom > br.bottom - 32) box.scrollTop += ar.top - br.top - box.clientHeight / 3;
      }
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
})();
