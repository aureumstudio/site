// Consentement aux cookies de mesure d'audience (Google Analytics / Tag Manager).
// Rien n'est chargé tant que le visiteur n'a pas accepté. Choix conservé 6 mois.
(function () {
  var KEY = 'aureumConsent', SIX_MOIS = 1000 * 60 * 60 * 24 * 182;
  var GA = 'G-SDJQT3QS0H', GTM = 'GTM-KHX2KH7W', charge = false;

  function lire() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      return c && Date.now() - c.date < SIX_MOIS ? c.choix : null;
    } catch (e) { return null; }
  }
  function ecrire(choix) {
    try { localStorage.setItem(KEY, JSON.stringify({ choix: choix, date: Date.now() })); } catch (e) {}
  }
  function script(src) {
    var s = document.createElement('script');
    s.async = true; s.src = src; document.head.appendChild(s);
  }
  function charger() {
    // Les statistiques ne sont mesurées que sur la page d'accueil, comme avant.
    if (charge || !/^\/(index\.html)?$/.test(location.pathname)) return;
    charge = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA);
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    script('https://www.googletagmanager.com/gtag/js?id=' + GA);
    script('https://www.googletagmanager.com/gtm.js?id=' + GTM);
  }
  function effacer() {
    var h = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (!/^(_ga|_gid|_gat|_gcl|_clck|_clsk)/.test(n)) return;
      ['', ';domain=' + h, ';domain=.' + h].forEach(function (d) {
        document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d;
      });
    });
  }
  function choisir(choix) {
    var avant = lire();
    ecrire(choix);
    var b = document.getElementById('cookieBanner');
    if (b) b.remove();
    if (choix === 'oui') charger();
    else { effacer(); if (avant === 'oui' && charge) location.reload(); }
    document.dispatchEvent(new Event('consentement'));
  }
  function ouvrir() {
    if (document.getElementById('cookieBanner')) return;
    var d = document.createElement('div');
    d.id = 'cookieBanner';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Gestion des cookies');
    d.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;max-width:460px;margin:0 auto;z-index:100000;background:#fff;color:#111;border:1px solid #e5e7eb;border-radius:12px;padding:20px;box-shadow:0 8px 30px rgba(0,0,0,.15);font:14px/1.5 Inter,Arial,sans-serif;text-align:left';
    var btn = 'flex:1;padding:12px;border-radius:8px;border:1px solid #000;background:#000;color:#fff;font:500 14px Inter,Arial,sans-serif;cursor:pointer';
    d.innerHTML = '<p style="margin:0 0 14px">Avec votre accord, nous utilisons Google Analytics pour mesurer la fréquentation du site. Vous pouvez changer d\u2019avis à tout moment. <a href="confidentialite.html#cookies" style="text-decoration:underline">En savoir plus</a></p>' +
      '<div style="display:flex;gap:10px"><button type="button" data-c="non" style="' + btn + '">Refuser</button><button type="button" data-c="oui" style="' + btn + '">Accepter</button></div>';
    d.addEventListener('click', function (e) {
      var c = e.target.getAttribute('data-c');
      if (c) choisir(c);
    });
    document.body.appendChild(d);
  }
  window.gererCookies = ouvrir;
  window.etatCookies = lire;
  var choix = lire();
  if (choix === 'oui') charger();
  else if (choix === null) ouvrir();
})();
