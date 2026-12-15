/* 홈 화면의 시작 움직임. _layouts/default.html이 홈 화면에만 싣는다.
   <head>의 짧은 스크립트가 처음 들어온 사람(저장소 키 site-intro가 off가 아님)이나 주소에 ?intro=again이 있을 때 <html>에 intro-on을 붙이고,
   이 파일은 intro-on이 있을 때만 움직인다. 덮개와 움직임의 모양과 차례는 assets/css/intro.css에 있다.
   1) 로고, 제목, 설명이 가운데에 떴다가 제자리로 간다. 2) 강의 대주제 칸 둘에서 강의 제목 몇 개를 훑는다. 3) 테마 고르는 칸을 짚는다.
   한 번 뜨면 site-intro에 off를 적어 다음부터는 뜨지 않는다(로그아웃하면 theme.js가 이 키를 지워 다시 뜬다). 화면을 누르거나 키를 누르면 바로 끝난다. */
(function () {
  var root = document.documentElement, made = [], marked = [], lessons = null, settled = false, done = false;
  var SETTLE = 2400;   // 1)의 길이(밀리초). intro.css의 intro-settle, intro-cover와 같다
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
    return true;
  }

  // 3) 테마 고르는 칸 위에 말풍선을 놓는다. 왼쪽 목차가 접힌 좁은 화면에서는 메뉴 단추 아래에 놓는다
  function hint(delay) {
    var pick = first(document.querySelectorAll('.theme-pick')), menu = pick ? null : first(document.querySelectorAll('.menu-btn'));
    var anchor = pick || menu;
    if (!anchor) return null;
    var r = anchor.getBoundingClientRect(), tip = make('div', 'intro-tip' + (pick ? '' : ' intro-tip-below'));
    tip.textContent = pick ? '테마 세 가지를 바꿔 볼 수 있어요' : '메뉴에서 테마 세 가지를 바꿔 볼 수 있어요';
    tip.style.setProperty('--d', delay + 'ms');
    tip.style.left = Math.max(12, r.left) + 'px';
    tip.style.top = (pick ? r.top - tip.offsetHeight - 12 : r.bottom + 12) + 'px';
    if (pick) {
      mark(pick, 'intro-ring');
      pick.style.setProperty('--d', delay + 'ms');
      pick.querySelectorAll('.theme-opt').forEach(function (b, i) { mark(b, 'intro-opt'); b.style.setProperty('--i', i); });
    }
    return tip;
  }

  function start() {
    if (done) return;
    var title = document.querySelector('.hero .hero-title'), desc = document.querySelector('.hero .hero-desc'), logo = first(document.querySelectorAll('.hero .hero-avatar'));
    if (!title) return finish();
    window.scrollTo(0, 0);
    if (logo) clone(logo, -92);   // 좁은 화면의 홈에는 로고가 없다
    var moved = clone(title, 14);
    if (desc) clone(desc, 62);
    // 2)와 3)은 1)이 끝나는 때(SETTLE)부터 차례로 시작한다. 강의 대주제 칸은 0.7초 간격으로, 테마 안내는 강의 대주제 칸이 끝나기 조금 전에 시작한다
    var cards = Array.prototype.slice.call(document.querySelectorAll('.cat-cards .cat-card'), 0, 2), next = SETTLE + 100, last = null;
    cards.forEach(function (card) { if (skim(card, next)) { last = card; next += 700; } });
    next = last ? next + 700 : SETTLE + 300;
    last = hint(next) || last;
    moved.addEventListener('animationend', settle);
    setTimeout(settle, SETTLE + 1000);   // 움직임이 끝났다는 신호가 오지 않아도 1)을 끝낸다
    if (last) {
      last.addEventListener('animationend', function (e) { if (e.target === last) finish(); });
      setTimeout(finish, next + 1600 + 1500);   // 2)와 3)도 신호가 오지 않으면 끝낸다
    } else {
      moved.addEventListener('animationend', finish);
      setTimeout(finish, SETTLE + 1100);
    }
    root.classList.add('intro-go', 'intro-tour');
  }

  ['pointerdown', 'keydown'].forEach(function (n) { addEventListener(n, finish, { once: true }); });
  // 강의 제목은 검색 색인(#search의 data-src)에서 읽는다. 받지 못하면 2)를 건너뛴다
  var search = document.getElementById('search'), src = search && search.getAttribute('data-src');
  var data = src && window.fetch ? fetch(src).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { lessons = d; }).catch(function () {}) : Promise.resolve();
  // 글꼴이 바뀌면 글자의 자리가 달라지므로 글꼴이 준비되고 강의 제목을 받은 뒤에 시작한다. 늦어도 1.2초 뒤에는 시작한다
  var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([Promise.all([fonts, data]), new Promise(function (ok) { setTimeout(ok, 1200); })]).then(start, start);
})();
