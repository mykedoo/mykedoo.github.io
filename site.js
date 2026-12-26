// mykedoo sitesi: kahraman sahnesi, kişilik sekmeleri, tembel videolar.
// Balon cümleleri uygulamanın kedo/i18n.py dosyasındaki gerçek cümlelerdir.
(function () {
  'use strict';
  var azHareket = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  // 1) Kahraman sahnesi (sprite: 48 px kare, 8 sütun x 4 satır: yürü, otur, mutlu, uyu)
  var sahne = document.getElementById('sahne');
  if (sahne) {
    var cat = sahne.querySelector('.kedi'), bub = sahne.querySelector('.balon');
    var T = JSON.parse(sahne.getAttribute('data-balonlar') || '[]');
    var sayac = sahne.querySelector('.sayac');
    var C = 48, ROW = { walk: 0, sit: 1, happy: 2, sleep: 3 };
    var oran = function () { return cat.offsetWidth / C; };
    if (azHareket) {
      // Hareket istemeyenlere: oturan kedi ve sabit balon
      cat.style.left = '40%';
      var w0 = cat.offsetWidth;
      cat.style.backgroundPosition = '0 ' + (-ROW.sit * w0) + 'px';
      bub.textContent = T[0];
      bub.style.left = (cat.offsetLeft + w0 / 2) + 'px';
      bub.style.display = 'block';
    } else {
      var st = [], i;
      for (i = 0; i < 30; i++) st.push(['walk', i % 8, 110, 1]);
      for (i = 0; i < 4; i++) st.push(['sit', i, 220, 0]);
      for (i = 0; i < 12; i++) st.push(['sit', i % 8, 300, 0, 0]);
      for (i = 0; i < 8; i++) st.push(['happy', i, 250, 0, 1]);
      for (i = 0; i < 4; i++) st.push(['sit', i % 8, 300, 0]);
      for (i = 0; i < 12; i++) st.push(['sleep', i % 8, 300, 0, 2]);
      var k = 0, x = 0, gorunur = true;
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (e) { gorunur = e[0].isIntersecting; }).observe(sahne);
      }
      var tick = function () {
        if (gorunur && !document.hidden) {
          var s = st[k], sc = oran(), w = C * sc;
          if (k === 0) x = -w;
          cat.style.backgroundPosition = (-s[1] * w) + 'px ' + (-ROW[s[0]] * w) + 'px';
          cat.style.left = x + 'px';
          x += s[3] * sc * 3.6;
          if (s.length > 4) { bub.textContent = T[s[4]]; bub.style.left = (x + w / 2) + 'px'; bub.style.display = 'block'; }
          else bub.style.display = 'none';
          k = (k + 1) % st.length;
          setTimeout(tick, s[2]);
        } else setTimeout(tick, 400);
      };
      tick();
      if (sayac) {
        var kalan = 25 * 60;
        setInterval(function () {
          if (document.hidden) return;
          kalan = kalan > 0 ? kalan - 1 : 25 * 60;
          var m = Math.floor(kalan / 60), sn = kalan % 60;
          sayac.textContent = (m < 10 ? '0' : '') + m + ':' + (sn < 10 ? '0' : '') + sn;
        }, 1000);
      }
    }
  }

  // 2) Kişilik sekmeleri (WAI-ARIA tabs: ok tuşları, Home/End)
  var veri = document.getElementById('kisilik-veri');
  var L = veri ? JSON.parse(veri.textContent) : {};
  var box = document.getElementById('balonlar');
  if (!box) return;
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.sekme'));
  function goster(tab, odak) {
    var key = tab.getAttribute('data-k');
    box.textContent = '';
    L[key].forEach(function (r) {
      var d = document.createElement('div'); d.className = 'b';
      var s = document.createElement('small'); s.textContent = r[0];
      d.appendChild(s); d.appendChild(document.createTextNode(r[1])); box.appendChild(d);
    });
    box.setAttribute('aria-labelledby', tab.id);
    tabs.forEach(function (t) {
      var sec = t === tab;
      t.setAttribute('aria-selected', sec ? 'true' : 'false');
      t.tabIndex = sec ? 0 : -1;
    });
    if (odak) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { goster(t); });
    t.addEventListener('keydown', function (e) {
      var j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') j = 0;
      else if (e.key === 'End') j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); goster(tabs[j], true); }
    });
  });

  // 3) Videolar: yalnız ekrandayken oynar; hareket istemeyene poster kalır.
  var vids = document.querySelectorAll('video.tembel-video');
  if (!azHareket && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { if (v.preload === 'none') { v.preload = 'auto'; } var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { rootMargin: '200px' });
    Array.prototype.forEach.call(vids, function (v) { io.observe(v); });
  } else if (azHareket) {
    Array.prototype.forEach.call(vids, function (v) { v.setAttribute('controls', ''); });
  }

  // 4) "Nasıl açılır?" bağlantısı ilgili soruyu açık getirir
  function soruyuAc() {
    var d = location.hash === '#mac' && document.getElementById('mac');
    if (d) { d.open = true; d.scrollIntoView(); }
  }
  window.addEventListener('hashchange', soruyuAc);
  soruyuAc();
})();
