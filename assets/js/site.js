// CROWNY 기업 홈페이지 — 스크롤 나타남 · 폰 메뉴 (외부 라이브러리 없음)
(function () {
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }
  var t = document.querySelector('.menu-toggle'), nav = document.querySelector('.nav');
  if (t && nav) t.addEventListener('click', function () {
    var open = nav.classList.toggle('open'); t.setAttribute('aria-expanded', String(open));
  });
})();
