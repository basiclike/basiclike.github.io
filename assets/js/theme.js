/* 화면 테마: 클로드(기본), 문서, 헥사. 사이드바 아래의 버튼(.theme-opt)으로 고르고, 고른 값은 이 브라우저에 저장해 유지한다.
   기본(클로드)을 고르면 저장한 값을 지운다. 로그아웃 버튼을 누르면 저장한 테마와 시작 화면을 보지 않기로 한 설정(site-intro)도 지운다. 그리기 전에 테마를 붙이는 일은 _layouts/default.html head의 짧은 스크립트가 한다. */
(function () {
  var KEY = 'site-theme', DEFAULT = 'claude', THEMES = ['claude', 'paper', 'hex'], root = document.documentElement;

  function current() { return root.getAttribute('data-theme') || DEFAULT; }
  function mark() {
    document.querySelectorAll('.theme-opt').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-value') === current()));
    });
  }
  function apply(t) {
    if (THEMES.indexOf(t) < 0) t = DEFAULT;
    root.setAttribute('data-theme', t);
    try { document.dispatchEvent(new Event('site-theme-change')); } catch (e) {}
    try { if (t === DEFAULT) localStorage.removeItem(KEY); else localStorage.setItem(KEY, t); } catch (e) {}
    mark();
  }

  // 이미 올린 화면에는 올릴 때의 단추 차례가 들어 있다. 화면을 다시 올리지 않아도 같도록 THEMES의 차례로 다시 놓는다
  document.querySelectorAll('.theme-pick').forEach(function (pick) {
    var now = Array.prototype.slice.call(pick.querySelectorAll('.theme-opt'));
    var next = now.slice().sort(function (a, b) {
      return THEMES.indexOf(a.getAttribute('data-theme-value')) - THEMES.indexOf(b.getAttribute('data-theme-value'));
    });
    if (next.some(function (b, i) { return b !== now[i]; })) next.forEach(function (b) { pick.appendChild(b); });
  });

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.theme-opt');
    if (b) apply(b.getAttribute('data-theme-value'));
  });
  // site.js의 로그아웃(비밀번호를 지우고 다시 연다)보다 먼저 테마와 시작 화면의 설정을 지운다
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.logout-btn')) {
      try { localStorage.removeItem(KEY); localStorage.removeItem('site-intro'); } catch (err) {}
    }
  }, true);
  // 기본이 헥사이던 때에 만든 화면은 head가 헥사로 시작한다. 고른 값이 없으면 여기서 기본 테마로 맞춘다
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (THEMES.indexOf(saved) < 0 && current() !== DEFAULT) root.setAttribute('data-theme', DEFAULT);
  mark();
})();
