/* Botón «Instalar la app» de ChechuLykaon YT.
   - El <head> de cada página captura beforeinstallprompt en
     window.__instalarPrompt nada más cargar: Chrome puede dispararlo
     antes de que este script (al final del body) se ejecute, y sin esa
     captura temprana el evento se perdía y el botón no instalaba.
   - Registra el service worker cuanto antes (requisito de Chrome).
   - Un clic abre el diálogo nativo de instalación (la confirmación
     del sistema no se puede saltar).
   - Si Chrome aún no lo ofrece, el clic reintenta solo: actualiza el
     service worker y recarga una vez para que Chrome reevalúe; si tras
     eso sigue sin ofrecerlo, instrucciones como último recurso.
   - Si la app ya está instalada (también la versión antigua), Chrome
     no ofrece instalar ni lo muestra en su menú: se detecta con
     getInstalledRelatedApps y se explica desinstalar la antigua. */
(function () {
  'use strict';
  var deferredPrompt = window.__instalarPrompt || null;
  var yaInstalada = false;
  var CLAVE_REINTENTO = 'chechulykaon-instalar-reintento';

  function esStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }
  function esIOS() {
    var ua = window.navigator.userAgent || '';
    return /iphone|ipad|ipod/i.test(ua) ||
      (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
  }

  function boton() { return document.getElementById('instalar-app'); }
  function ocultar() { var b = boton(); if (b) b.hidden = true; cerrarAyuda(); }
  function cerrarAyuda() {
    var a = document.getElementById('instalar-app-ayuda');
    if (a) a.hidden = true;
  }
  function mostrarAyuda() {
    var a = document.getElementById('instalar-app-ayuda');
    if (!a) return;
    var texto = a.querySelector('[data-ayuda-texto]');
    if (texto) {
      if (esIOS()) {
        texto.textContent = 'En iPhone/iPad: toca Compartir (el cuadrado con la flecha ↑) y luego «Añadir a pantalla de inicio».';
      } else if (yaInstalada) {
        texto.textContent = 'Ya tienes la app instalada, por eso Chrome no ofrece instalarla ni sale en su menú. Ábrela desde tu pantalla de inicio. Si es la versión antigua (icono viejo), desinstálala primero (mantén pulsado su icono → Desinstalar) y vuelve aquí: entonces sí saldrá el aviso.';
      } else {
        texto.textContent = 'Chrome aún no ofrece la instalación en este navegador. Prueba así: 1) abre esta página en Chrome (no dentro de Instagram ni de otra app); 2) si ya tienes un acceso «ChechuLykaon YT» en tu pantalla de inicio, bórralo/desinstálalo primero, porque con la antigua instalada Chrome no ofrece la nueva; 3) toca ⋮ → «Instalar app» o «Añadir a pantalla de inicio».';
      }
    }
    a.hidden = false;
    var cerrar = a.querySelector('[data-ayuda-cerrar]');
    if (cerrar) cerrar.focus();
  }

  function lanzarPrompt() {
    var promptEvent = deferredPrompt || window.__instalarPrompt;
    deferredPrompt = null;
    window.__instalarPrompt = null;
    try { window.sessionStorage.removeItem(CLAVE_REINTENTO); } catch (e) {}
    promptEvent.prompt();
    if (promptEvent.userChoice && promptEvent.userChoice.then) {
      promptEvent.userChoice.then(function (choice) {
        if (choice && choice.outcome === 'accepted') ocultar();
      }).catch(function () {});
    }
  }

  function reintentar() {
    var b = boton();
    if (b) { b.disabled = true; b.textContent = '📱 Preparando la instalación…'; }
    try { window.sessionStorage.setItem(CLAVE_REINTENTO, '1'); } catch (e) {}
    var hecho = false;
    var recargar = function () { if (!hecho) { hecho = true; window.location.reload(); } };
    if ('serviceWorker' in window.navigator) {
      window.navigator.serviceWorker.ready.then(function (reg) {
        return reg.update ? reg.update().catch(function () {}) : null;
      }).then(recargar).catch(recargar);
      setTimeout(recargar, 2500);
    } else {
      recargar();
    }
  }

  function iniciar() {
    var b = boton();
    if (!b) return;
    if (esStandalone()) { ocultar(); return; }
    b.hidden = false;
    if (window.navigator.getInstalledRelatedApps) {
      window.navigator.getInstalledRelatedApps().then(function (apps) {
        if (apps && apps.length) {
          yaInstalada = true;
          if (!deferredPrompt && !window.__instalarPrompt) {
            b.textContent = '📱 App ya instalada';
          }
        }
      }).catch(function () {});
    }
    b.addEventListener('click', function () {
      if (deferredPrompt || window.__instalarPrompt) { lanzarPrompt(); return; }
      if (esIOS() || yaInstalada) { mostrarAyuda(); return; }
      var yaReintentado = false;
      try { yaReintentado = window.sessionStorage.getItem(CLAVE_REINTENTO) === '1'; } catch (e) {}
      if (!yaReintentado) { reintentar(); return; }
      mostrarAyuda();
    });
    var a = document.getElementById('instalar-app-ayuda');
    if (a) {
      var cerrar = a.querySelector('[data-ayuda-cerrar]');
      if (cerrar) cerrar.addEventListener('click', cerrarAyuda);
    }
    var reintentado = false;
    try { reintentado = window.sessionStorage.getItem(CLAVE_REINTENTO) === '1'; } catch (e) {}
    if (reintentado && !esIOS()) {
      setTimeout(function () {
        if (!deferredPrompt && !window.__instalarPrompt && !esStandalone()) mostrarAyuda();
      }, 4000);
    }
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    window.__instalarPrompt = e;
    cerrarAyuda();
    if (!esStandalone()) {
      var b = boton();
      if (b) { b.hidden = false; b.disabled = false; b.textContent = '📱 Instalar la app'; }
    }
  });
  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    window.__instalarPrompt = null;
    try { window.sessionStorage.removeItem(CLAVE_REINTENTO); } catch (e) {}
    ocultar();
  });

  if ('serviceWorker' in window.navigator) {
    window.navigator.serviceWorker.register('sw.js').then(function (reg) {
      if (reg && reg.update) reg.update().catch(function () {});
    }).catch(function () {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
