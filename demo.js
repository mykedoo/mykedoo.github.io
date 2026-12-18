// Kedo masaüstü demosu: uygulamanın kendi kedi çiziminden üretilen sprite ile.
(function () {
  var el = document.getElementById('demo'); if (!el) return;
  var lang = document.documentElement.lang === 'en' ? 'en' : 'tr';
  var T = {tr: ['Ben suyumu içtim. Sıra sende.', 'Hıh. İyi. Bugün 1/8 bardak'],
           en: ['Glass. Water. Go.', 'Hmph. Fine. Today 1/8 glasses']}[lang];
  var C = 48, S = 3, ROW = {walk: 0, sit: 1, happy: 2, sleep: 3};
  var cat = el.querySelector('.d-cat'), bub = el.querySelector('.d-bub');
  var steps = [];
  for (var i = 0; i < 26; i++) steps.push(['walk', i % 8, 110, 14]);
  for (i = 0; i < 4; i++) steps.push(['sit', i, 220, 0]);
  for (i = 0; i < 12; i++) steps.push(['sit', i % 8, 300, 0, 0]);
  for (i = 0; i < 8; i++) steps.push(['happy', i, 250, 0, 1]);
  for (i = 0; i < 10; i++) steps.push(['sleep', i % 8, 300, 0]);
  var k = 0, x = -C * S;
  function tick() {
    var s = steps[k];
    if (k === 0) x = -C * S;
    cat.style.backgroundPosition = (-s[1] * C * S) + 'px ' + (-ROW[s[0]] * C * S) + 'px';
    cat.style.left = x + 'px';
    x += s[3];
    if (s.length > 4) { bub.textContent = T[s[4]]; bub.style.left = (x + C * S / 2) + 'px'; bub.style.display = 'block'; }
    else bub.style.display = 'none';
    k = (k + 1) % steps.length;
    setTimeout(tick, s[2]);
  }
  tick();
})();
