/* Tavares Bressan · consentimento LGPD (Google Consent Mode v2) e mapa sob demanda.
   Alpine.js cuida apenas do menu mobile e dos acordeões de FAQ. */
(function () {
  var KEY = 'tb_consent';
  var bar = document.getElementById('consent-bar');

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function saveChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function pad() { if (bar && !bar.hidden) document.body.style.paddingBottom = bar.offsetHeight + 'px'; }
  function showBar() { if (!bar) return; bar.hidden = false; pad(); }
  function hideBar() { if (!bar) return; bar.hidden = true; document.body.style.paddingBottom = ''; }

  function loadMap(box) {
    if (!box || box.dataset.loaded) return;
    var f = document.createElement('iframe');
    f.src = box.dataset.src;
    f.title = box.dataset.title || 'Mapa';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.setAttribute('allowfullscreen', '');
    f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;';
    box.innerHTML = '';
    box.appendChild(f);
    box.dataset.loaded = '1';
  }
  function loadAllMaps() { document.querySelectorAll('[data-map]').forEach(loadMap); }

  var choice = getChoice();
  if (choice !== 'granted' && choice !== 'denied') showBar();
  if (choice === 'granted') loadAllMaps();

  document.addEventListener('click', function (ev) {
    var c = ev.target.closest('[data-consent]');
    if (c) {
      var v = c.getAttribute('data-consent');
      if (v === 'granted' && typeof gtag === 'function') {
        gtag('consent', 'update', { 'analytics_storage': 'granted' });
      }
      saveChoice(v);
      hideBar();
      if (v === 'granted') loadAllMaps();
      return;
    }
    var m = ev.target.closest('[data-map-load]');
    if (m) loadMap(m.closest('[data-map]'));
  });
  window.addEventListener('resize', pad);
})();
