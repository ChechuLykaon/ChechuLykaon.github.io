/* Botón de directo (2026-12-18): pastilla superior en las 4 webs.
   Twitch: detección automática en el navegador (ivr.fi, decapi de respaldo);
   estado-directo.json NUNCA enciende Twitch (un estado viejo no mantiene el rojo).
   TikTok: sin API pública con CORS; se lee estado-directo.json (mismo origen),
   que el sistema de avisos actualiza al empezar/terminar, con caducidad de
   seguridad: un "tiktok":true sin "actualizado" reciente se pinta apagado. */
(function () {
  var css = document.createElement('style');
  css.textContent =
    /* En flujo, arriba y sutil (corrección 2026-12-19): reserva su propio
       hueco y se va con el scroll, así nunca tapa la navegación pegajosa
       ni el contenido en ninguna de las 6 webs, tampoco en móvil. */
    '#directo-barra{position:static;width:fit-content;max-width:calc(100vw - 20px);margin:6px auto 2px;display:flex;gap:4px;justify-content:center;padding:3px;border-radius:999px;background:rgba(31,21,26,.72);border:1px solid rgba(255,255,255,.14);box-shadow:0 4px 18px rgba(0,0,0,.28);font-family:Poppins,system-ui,sans-serif}' +
    '#directo-barra a{display:inline-flex;align-items:center;gap:6px;min-height:28px;padding:4px 9px;border-radius:999px;text-decoration:none;font-weight:700;font-size:11.5px;line-height:1.3;color:rgba(255,255,255,.68);background:transparent;transition:all .3s;white-space:nowrap}' +
    '#directo-barra a .punto{width:7px;height:7px;border-radius:50%;background:#776a71;flex:none}' +
    '#directo-barra a.en-directo{color:#fff;background:rgba(216,59,76,.92);box-shadow:0 0 12px rgba(216,59,76,.45)}' +
    '#directo-barra a.en-directo .punto{background:#fff;animation:directo-pulso 1.1s infinite}' +
    '@keyframes directo-pulso{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.75)}}' +
    '@media (prefers-reduced-motion:reduce){#directo-barra a.en-directo .punto{animation:none}}' +
    /* Ya no hace falta bajar «Instalar la app» en el mapa: la pastilla
       ocupa su hueco en flujo y no se superpone a nada. */
    '#mapa .instalar-app-zona{margin-top:10px}';
  document.head.appendChild(css);

  var barra = document.createElement('div');
  barra.id = 'directo-barra';
  barra.setAttribute('role', 'status');
  barra.innerHTML =
    '<a id="directo-twitch" href="https://www.twitch.tv/chechulykaonyt" target="_blank" rel="noopener"><span class="punto"></span><span class="texto">Morada</span></a>' +
    '<a id="directo-tiktok" href="https://www.tiktok.com/@chechulykaonyt/live" target="_blank" rel="noopener"><span class="punto"></span><span class="texto">TikTok</span></a>';
  var menu = document.querySelector('.webs-nav');
  if (menu && menu.parentNode) menu.parentNode.insertBefore(barra, menu.nextSibling);
  else document.body.insertBefore(barra, document.body.firstChild);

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
          .then(function (t) {
            /* Solo enciende con un uptime real (lleva dígitos); "offline",
               vacío o error apagan: nada de rojo heredado. */
            pintar('directo-twitch', /\d/.test(t) && !/offline/i.test(t), 'Morada');
          })
          .catch(function () { pintar('directo-twitch', false, 'Morada'); });
      });
  }

  function comprobarEstado() {
    /* Solo TikTok depende de este archivo. Twitch se detecta en vivo arriba;
       el campo "twitch" del JSON ya no pinta nada, así un estado viejo no
       puede mantener la pastilla en rojo tras cerrar. */
    fetch('estado-directo.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (e) {
        var enDirecto = false;
        if (e && e.tiktok === true && e.actualizado) {
          var edadMs = Date.now() - Date.parse(e.actualizado);
          /* Caducidad de seguridad 3 h: el sistema de avisos refresca
             "actualizado" al empezar, en el recordatorio y al terminar;
             si algo falla al apagar, el rojo no se queda para siempre. */
          enDirecto = edadMs >= -5 * 60000 && edadMs <= 3 * 60 * 60000;
        }
        pintar('directo-tiktok', enDirecto, 'TikTok');
      })
      .catch(function () { pintar('directo-tiktok', false, 'TikTok'); });
  }

  comprobarTwitch();
  comprobarEstado();
  setInterval(function () { comprobarTwitch(); comprobarEstado(); }, 60000);
})();
