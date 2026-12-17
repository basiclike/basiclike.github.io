/* 홈 화면의 시작 움직임. _layouts/default.html이 홈 화면에만 싣는다.
   <head>의 짧은 스크립트가 처음 들어온 사람(저장소 키 site-intro가 off가 아님)이나 주소에 ?intro=again이 있을 때 <html>에 intro-on을 붙이고,
   이 파일은 intro-on이 있을 때만 움직인다. 덮개와 움직임의 모양은 assets/css/intro.css에 있다.
   1) 로고, 제목, 설명이 가운데에 떴다가 제자리로 간다. 2) 강의 대주제 칸 하나(첫 칸)에서 강의 제목 몇 개를 훑으며 말풍선으로 설명한다.
   3) 강의 검색, 홈, 강의 목차, 테마 고르는 칸을 하나씩 짚으며 말풍선으로 설명한다(왼쪽 목차가 접힌 좁은 화면에서는 머리의 검색 단추와 메뉴 단추를 짚는다).
   한 번 뜨면 site-intro에 off를 적어 다음부터는 뜨지 않는다(로그아웃하면 theme.js가 이 키를 지워 다시 뜬다). 화면을 누르거나 키를 누르면 바로 끝난다. */
(function () {
  var root = document.documentElement, made = [], marked = [], lessons = null, settled = false, done = false;
  var SETTLE = 2100;   // 1)의 길이(밀리초). intro.css의 intro-settle, intro-cover와 같다
  // 2)의 강의 대주제 칸 하나, 3)의 짚을 것 하나의 길이와 그 사이(밀리초). 사용자가 2026-12-15에 4.5초씩이던 것을 `지금보다 50% 빠르게` 하라고 해서 모든 길이를 2/3로 줄였다
  var SKIM = 3000, POINT = 3000, GAP = 330;
  if (!root.classList.contains('intro-on')) return;
  try { localStorage.setItem('site-intro', 'off'); } catch (e) {}

  function make(tag, cls, parent) {
    var e = document.createElement(tag);
    e.className = cls;
    e.setAttribute('aria-hidden', 'true');
    (parent || document.body).appendChild(e);
    made.push(e);
    return e;
  }
  function mark(e, cls) { e.classList.add(cls); marked.push([e, cls]); }
  function clear(cls) { made = made.filter(function (e) { if (e.classList.contains(cls)) { e.remove(); return false; } return true; }); }
  function visible(e) {
    var r = e.getBoundingClientRect();
    return r.width > 0 && r.right > 0 && r.left < innerWidth && getComputedStyle(e).visibility !== 'hidden';
  }
  function first(list) { for (var i = 0; i < list.length; i++) if (visible(list[i])) return list[i]; return null; }

  // 1)이 끝나면 사본을 지우고 진짜 로고, 제목, 설명을 보인다. 2)와 3)은 그대로 이어진다
  function settle() {
    if (settled || done) return;
    settled = true;
    clear('intro-clone');
    root.classList.remove('intro-on', 'intro-go');
  }
  function finish() {
    if (done) return;
    done = true;
    made.forEach(function (e) { e.remove(); });
    marked.forEach(function (m) { m[0].classList.remove(m[1]); m[0].style.removeProperty('--d'); m[0].style.removeProperty('--i'); });
    root.classList.remove('intro-on', 'intro-go', 'intro-tour');
    // 다시 보기(?intro=again)로 왔으면 주소에서 그 값을 지워, 새로 고칠 때 다시 뜨지 않게 한다
    try {
      if (/[?&]intro=again/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
    } catch (e) {}
  }

  // 진짜와 같은 클래스의 사본을 진짜의 제자리에 놓고, 화면 가운데에서 세로로 offset만큼 떨어진 곳까지의 거리를 적는다
  function clone(src, offset) {
    var r = src.getBoundingClientRect(), img = src.tagName === 'IMG', c = make(img ? 'img' : 'div', src.className + ' intro-clone');
    if (img) {
      var m = new DOMMatrix(getComputedStyle(src).transform);
      c.src = src.currentSrc || src.src;
      c.alt = '';
      c.style.setProperty('--rot', (Math.atan2(m.b, m.a) * 180 / Math.PI) + 'deg');
      c.style.left = (r.left + r.width / 2 - src.offsetWidth / 2) + 'px';
      c.style.top = (r.top + r.height / 2 - src.offsetHeight / 2) + 'px';
    } else {
      // 너비를 진짜와 같게 두어야 줄바꿈과 너비에 걸친 글자색(헥사 테마의 제목)이 진짜와 같다. 가운데는 칸이 아니라 글자의 자리로 잰다
      c.textContent = src.textContent;
      c.style.left = r.left + 'px';
      c.style.top = r.top + 'px';
      c.style.width = r.width + 'px';
    }
    var w = c.getBoundingClientRect();
    if (!img) {
      var range = document.createRange();
      range.selectNodeContents(c);
      w = range.getBoundingClientRect();
    }
    c.style.setProperty('--dx', 'calc(50vw - ' + (w.left + w.width / 2) + 'px)');
    c.style.setProperty('--dy', 'calc(50vh + ' + (offset - (w.top + w.height / 2)) + 'px)');
    return c;
  }

  // 2) 강의 대주제 칸의 강의 소주제 줄 자리에 그 강의 대주제의 강의 제목 다섯을 놓는다. 제목은 검색 색인에서 그 강의 대주제의 주소로 시작하는 강의를 번호 차례로 고른다
  function skim(card, delay) {
    var subs = card.querySelector('.cat-card-subs'), path = new URL(card.href, location.href).pathname;
    var list = (lessons || []).filter(function (x) { return x.url && x.url.indexOf(path) === 0 && x.url.length > path.length; });
    if (!subs || !list.length) return false;
    list.sort(function (a, b) { return (parseInt(a.url.slice(path.length), 10) || 0) - (parseInt(b.url.slice(path.length), 10) || 0); });
    list = list.slice(0, 5);
    var box = make('div', 'intro-skim', card), ol = document.createElement('ol'), h = Math.max(subs.offsetHeight, 22);
    list.forEach(function (x) { var li = document.createElement('li'); li.textContent = x.title; ol.appendChild(li); });
    box.appendChild(ol);
    box.style.left = subs.offsetLeft + 'px';
    box.style.top = subs.offsetTop + 'px';
    box.style.width = subs.offsetWidth + 'px';
    box.style.height = h + 'px';
    box.style.setProperty('--from', h + 'px');
    box.style.setProperty('--to', Math.min(0, h - list.length * 22) + 'px');
    mark(card, 'intro-peek');
    card.style.setProperty('--d', delay + 'ms');
    card.style.setProperty('--t', SKIM + 'ms');
    return true;
  }

  // 말풍선: anchor의 오른쪽(right), 위(above), 아래(below)에 놓고, 꼬리를 anchor 쪽으로 둔다. 화면 밖으로 나가지 않게 자리를 줄인다
  function tip(anchor, text, delay, time, place) {
    var r = anchor.getBoundingClientRect(), t = make('div', 'intro-tip intro-tip-' + place);
    t.textContent = text;
    t.style.setProperty('--d', delay + 'ms');
    t.style.setProperty('--t', time + 'ms');
    var w = t.offsetWidth, h = t.offsetHeight, x, y;
    if (place === 'right') { x = r.right + 14; y = r.top + r.height / 2 - h / 2; }
    else { x = r.left; y = place === 'above' ? r.top - h - 12 : r.bottom + 12; }
    x = Math.max(12, Math.min(x, innerWidth - w - 12));
    y = Math.max(12, Math.min(y, innerHeight - h - 12));
    t.style.left = x + 'px';
    t.style.top = y + 'px';
    // 꼬리의 자리: 위아래 말풍선은 anchor의 가운데 쪽에, 오른쪽 말풍선은 세로 가운데에 둔다
    t.style.setProperty('--ax', Math.max(14, Math.min(w - 24, r.left + Math.min(r.width / 2, 28) - x - 5)) + 'px');
    return t;
  }

  // 3) anchor에 강조색 테두리를 두르고 말풍선을 띄운다. 테마 고르는 칸에서는 세 단추가 차례로 눌린 모양이 된다
  function point(anchor, text, delay, place) {
    mark(anchor, 'intro-ring');
    anchor.style.setProperty('--d', delay + 'ms');
    anchor.style.setProperty('--t', POINT + 'ms');
    if (anchor.classList.contains('theme-pick')) {
      anchor.querySelectorAll('.theme-opt').forEach(function (b, i) { mark(b, 'intro-opt'); b.style.setProperty('--i', i); });
    }
    return tip(anchor, text, delay, POINT, place);
  }

  // 3)에서 짚을 것과 말. 왼쪽 목차가 보이면 목차의 칸을, 접힌 좁은 화면이면 머리의 검색 단추와 메뉴 단추를 짚는다.
  // 홈, 전체, 공지의 말풍선은 아래에 둔다. 오른쪽에 두면 같은 줄의 다른 칸을 가린다
  function stops() {
    var side = first(document.querySelectorAll('.side-search'));
    if (side) {
      var cells = document.querySelectorAll('.nav-grid .nav-cell'), list = [[side, '강의 검색: 낱말로 강의를 찾아요. / 키를 눌러도 열려요', 'right']];
      // 위쪽 메뉴에서는 홈만 짚는다(사용자가 2026-12-15에 `전체와 공지는 필요 없어`라고 말했다)
      var words = { '홈': '홈: 언제든 이 첫 화면으로 돌아와요' };
      cells.forEach(function (c) { var n = c.querySelector('span'), k = n && n.textContent.trim(); if (words[k] && visible(c)) list.push([c, words[k], 'below']); });
      var tree = document.getElementById('nav-tree');
      if (tree && visible(tree)) list.push([tree, '강의 목차: 주제를 누르면 그 주제의 강의 목록이 펼쳐지고, 강의를 바로 열 수 있어요', 'right']);
      var pick = first(document.querySelectorAll('.theme-pick'));
      if (pick) list.push([pick, '테마 세 가지(헥사, 문서, 클로드)를 바꿔 볼 수 있어요', 'above']);
      return list;
    }
    var out = [], search = first(document.querySelectorAll('.topbar .search-open')), menu = first(document.querySelectorAll('.menu-btn'));
    if (search) out.push([search, '강의 검색: 낱말로 강의를 찾아요', 'below']);
    if (menu) out.push([menu, '메뉴에서 강의 목차, 홈과 테마 세 가지를 고를 수 있어요', 'below']);
    return out;
  }

  function start() {
    if (done) return;
    var title = document.querySelector('.hero .hero-title'), desc = document.querySelector('.hero .hero-desc'), logo = first(document.querySelectorAll('.hero .hero-avatar'));
    if (!title) return finish();
    window.scrollTo(0, 0);
    if (logo) clone(logo, -92);   // 좁은 화면의 홈에는 로고가 없다
    var moved = clone(title, 14);
    if (desc) clone(desc, 62);
    // 2)와 3)은 1)이 끝나는 때(SETTLE)부터 하나씩 차례로 한다. 앞의 것이 끝난 뒤에 다음 것을 시작해, 한 번에 하나만 움직인다
    var cards = Array.prototype.slice.call(document.querySelectorAll('.cat-cards a.cat-card'), 0, 1), next = SETTLE + 200, from = next, shown = [];
    cards.forEach(function (card) { if (skim(card, next)) { shown.push(card); next += SKIM + GAP; } });
    if (shown.length) tip(shown[0], '주제 칸을 누르면 그 주제의 강의를 볼 수 있어요', from, next - GAP - from, 'above');
    stops().forEach(function (s) { point(s[0], s[1], next, s[2]); next += POINT + GAP; });
    moved.addEventListener('animationend', settle);
    setTimeout(settle, SETTLE + 1000);   // 움직임이 끝났다는 신호가 오지 않아도 1)을 끝낸다
    // 마지막 움직임이 끝나면 끝낸다. 2)와 3)이 없으면 1)이 끝날 때 끝낸다
    setTimeout(finish, next > SETTLE + 200 ? next + 300 : SETTLE + 1100);
    root.classList.add('intro-go', 'intro-tour');
  }

  // 화면을 굴려도 끝낸다. 말풍선은 화면에 붙어 있어 굴리면 짚은 것과 떨어지기 때문이다
  ['pointerdown', 'keydown', 'wheel', 'touchmove'].forEach(function (n) { addEventListener(n, finish, { once: true }); });
  // 강의 제목은 검색 색인(#search의 data-src)에서 읽는다. 받지 못하면 2)를 건너뛴다
  var search = document.getElementById('search'), src = search && search.getAttribute('data-src');
  var data = src && window.fetch ? fetch(src).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { lessons = d; }).catch(function () {}) : Promise.resolve();
  // 글꼴이 바뀌면 글자의 자리가 달라지므로 글꼴이 준비되고 강의 제목을 받은 뒤에 시작한다. 늦어도 1.2초 뒤에는 시작한다
  var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([Promise.all([fonts, data]), new Promise(function (ok) { setTimeout(ok, 1200); })]).then(start, start);
})();
