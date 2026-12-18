/* Botón de directo (2026-12-18): barra superior en las 4 webs.
   Twitch: detección automática en el navegador (decapi, sin claves).
   TikTok: sin API pública con CORS; se lee estado-directo.json (mismo origen),
   que el sistema de avisos actualiza al detectar directo. */
(function () {
  var css = document.createElement('style');
  css.textContent =
    '#directo-barra{position:sticky;top:0;z-index:9999;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:8px 10px;background:rgba(31,21,26,.92);border-bottom:1px solid rgba(206,132,158,.42);font-family:Poppins,system-ui,sans-serif}' +
    '#directo-barra a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:8px 16px;border-radius:999px;text-decoration:none;font-weight:800;font-size:14.5px;border:1px solid rgba(206,132,158,.5);color:#E9CDB4;background:rgba(66,54,67,.72);transition:all .3s}' +
    '#directo-barra a .punto{width:11px;height:11px;border-radius:50%;background:#8a7a82;flex:none}' +
    '#directo-barra a.en-directo{color:#fff;background:linear-gradient(135deg,#D83B4C,#B92A3B);border-color:#F7ACB2;box-shadow:0 0 18px rgba(216,59,76,.65)}' +
    '#directo-barra a.en-directo .punto{background:#fff;animation:directo-pulso 1.1s infinite}' +
    '@keyframes directo-pulso{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.75)}}' +
    '@media (prefers-reduced-motion:reduce){#directo-barra a.en-directo .punto{animation:none}}';
  document.head.appendChild(css);

  var barra = document.createElement('div');
  barra.id = 'directo-barra';
  barra.setAttribute('role', 'status');
  barra.innerHTML =
    '<a id="directo-twitch" href="https://www.twitch.tv/chechulykaonyt" target="_blank" rel="noopener"><span class="punto"></span><span class="texto">Plataforma morada · sin directo</span></a>' +
    '<a id="directo-tiktok" href="https://www.tiktok.com/@chechulykaonyt/live" target="_blank" rel="noopener"><span class="punto"></span><span class="texto">TikTok · sin directo</span></a>';
  document.body.insertBefore(barra, document.body.firstChild);

  function pintar(id, enDirecto, nombre) {
    var a = document.getElementById(id);
    if (!a) return;
    a.classList.toggle('en-directo', !!enDirecto);
    a.querySelector('.texto').textContent = enDirecto
      ? '🔴 ¡EN DIRECTO en ' + nombre + '! Entrar'
      : nombre + ' · sin directo';
    a.setAttribute('aria-label', enDirecto ? 'En directo ahora en ' + nombre + ', entrar' : nombre + ', ahora sin directo');
  }

  function comprobarTwitch() {
    fetch('https://decapi.me/twitch/uptime/chechulykaonyt', { cache: 'no-store' })
      .then(function (r) { return r.text(); })
      .then(function (t) { pintar('directo-twitch', !/offline/i.test(t), 'la plataforma morada'); })
      .catch(function () { /* sin red: se queda como estaba */ });
  }

  function comprobarEstado() {
    fetch('estado-directo.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (e) {
        if (!e) return;
        if (typeof e.tiktok === 'boolean') pintar('directo-tiktok', e.tiktok, 'TikTok');
        if (typeof e.twitch === 'boolean' && e.twitch) pintar('directo-twitch', true, 'la plataforma morada');
      })
      .catch(function () {});
  }

  comprobarTwitch();
  comprobarEstado();
  setInterval(function () { comprobarTwitch(); comprobarEstado(); }, 60000);
})();
