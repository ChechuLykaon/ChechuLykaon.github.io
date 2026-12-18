/* Botón de directo (2026-12-18): barra superior en las 4 webs.
   Twitch: detección automática en el navegador (decapi, sin claves).
   TikTok: sin API pública con CORS; se lee estado-directo.json (mismo origen),
   que el sistema de avisos actualiza al detectar directo. */
(function () {
  var css = document.createElement('style');
  css.textContent =
    '#directo-barra{position:fixed;top:calc(8px + env(safe-area-inset-top));left:50%;transform:translateX(-50%);z-index:9999;display:flex;gap:6px;justify-content:center;padding:4px;border-radius:999px;background:rgba(31,21,26,.72);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 4px 18px rgba(0,0,0,.28);font-family:Poppins,system-ui,sans-serif}' +
    '#directo-barra a{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:5px 10px;border-radius:999px;text-decoration:none;font-weight:700;font-size:12px;line-height:1;color:rgba(255,255,255,.68);background:transparent;transition:all .3s;white-space:nowrap}' +
    '#directo-barra a .punto{width:7px;height:7px;border-radius:50%;background:#776a71;flex:none}' +
    '#directo-barra a.en-directo{color:#fff;background:rgba(216,59,76,.92);box-shadow:0 0 12px rgba(216,59,76,.45)}' +
    '#directo-barra a.en-directo .punto{background:#fff;animation:directo-pulso 1.1s infinite}' +
    '@keyframes directo-pulso{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.75)}}' +
    '@media (prefers-reduced-motion:reduce){#directo-barra a.en-directo .punto{animation:none}}';
  document.head.appendChild(css);

  var barra = document.createElement('div');
  barra.id = 'directo-barra';
  barra.setAttribute('role', 'status');
  barra.innerHTML =
    '<a id="directo-twitch" href="https://www.twitch.tv/chechulykaonyt" target="_blank" rel="noopener"><span class="punto"></span><span class="texto">Morada</span></a>' +
    '<a id="directo-tiktok" href="https://www.tiktok.com/@chechulykaonyt/live" target="_blank" rel="noopener"><span class="punto"></span><span class="texto">TikTok</span></a>';
  document.body.insertBefore(barra, document.body.firstChild);

  function pintar(id, enDirecto, nombre) {
    var a = document.getElementById(id);
    if (!a) return;
    a.classList.toggle('en-directo', !!enDirecto);
    a.querySelector('.texto').textContent = enDirecto
      ? 'EN DIRECTO · ' + nombre
      : nombre;
    a.setAttribute('aria-label', enDirecto ? 'En directo ahora en ' + nombre + ', entrar' : nombre + ', ahora sin directo');
  }

  function comprobarTwitch() {
    /* ivr.fi detecta el directo al momento; decapi puede ir con retardo
       (comprobado 2026-12-18: marcaba offline ya en directo). */
    fetch('https://api.ivr.fi/v2/twitch/user?login=chechulykaonyt', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (u) {
        var enDirecto = !!(u && u[0] && u[0].stream);
        pintar('directo-twitch', enDirecto, 'Morada');
      })
      .catch(function () {
        fetch('https://decapi.me/twitch/uptime/chechulykaonyt', { cache: 'no-store' })
          .then(function (r) { return r.text(); })
          .then(function (t) { pintar('directo-twitch', !/offline/i.test(t), 'Morada'); })
          .catch(function () { /* sin red: se queda como estaba */ });
      });
  }

  function comprobarEstado() {
    fetch('estado-directo.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (e) {
        if (!e) return;
        if (typeof e.tiktok === 'boolean') pintar('directo-tiktok', e.tiktok, 'TikTok');
        if (typeof e.twitch === 'boolean' && e.twitch) pintar('directo-twitch', true, 'Morada');
      })
      .catch(function () {});
  }

  comprobarTwitch();
  comprobarEstado();
  setInterval(function () { comprobarTwitch(); comprobarEstado(); }, 60000);
})();
