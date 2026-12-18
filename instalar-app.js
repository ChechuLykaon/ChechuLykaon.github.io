/* Botón «Instalar la app» de ChechuLykaon YT.
   - Registra el service worker cuanto antes (requisito de Chrome).
   - Captura beforeinstallprompt: un clic abre el diálogo nativo de
     instalación (la confirmación del sistema no se puede saltar).
   - Si Chrome aún no lo ofrece, el clic reintenta solo: actualiza el
     service worker y recarga una vez para que Chrome reevalúe; si tras
     eso sigue sin ofrecerlo, instrucciones como último recurso. */
(function () {
  'use strict';
  var deferredPrompt = null;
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
      texto.textContent = esIOS()
        ? 'En iPhone/iPad: toca Compartir (el cuadrado con la flecha ↑) y luego «Añadir a pantalla de inicio».'
        : 'Si no salta el aviso: puede que ya la tengas instalada (busca «ChechuLykaon YT» en tu pantalla de inicio) o que estés dentro de otra app; ábrela en Chrome y toca ⋮ → «Instalar app».';
    }
    a.hidden = false;
    var cerrar = a.querySelector('[data-ayuda-cerrar]');
    if (cerrar) cerrar.focus();
  }

  function lanzarPrompt() {
    var promptEvent = deferredPrompt;
    deferredPrompt = null;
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
    b.addEventListener('click', function () {
      if (deferredPrompt) { lanzarPrompt(); return; }
      if (esIOS()) { mostrarAyuda(); return; }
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
        if (!deferredPrompt && !esStandalone()) mostrarAyuda();
      }, 4000);
    }
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    cerrarAyuda();
    if (!esStandalone()) {
      var b = boton();
      if (b) { b.hidden = false; b.disabled = false; b.textContent = '📱 Instalar la app'; }
    }
  });
  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    try { window.sessionStorage.removeItem(CLAVE_REINTENTO); } catch (e) {}
    ocultar();
  });

  if ('serviceWorker' in window.navigator) {
    window.navigator.serviceWorker.register('sw.js').catch(function () {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
