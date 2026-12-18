/* Botón «Instalar la app» de ChechuLykaon YT.
   - Captura beforeinstallprompt y lanza el aviso nativo al tocar.
   - Sin aviso nativo (iPhone, navegador sin soporte): instrucciones por plataforma.
   - Oculto si ya se abre como app instalada (standalone) o tras instalar. */
(function () {
  'use strict';
  var deferredPrompt = null;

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
        : 'En Android: abre el menú ⋮ del navegador y toca «Instalar app» o «Añadir a pantalla de inicio».';
    }
    a.hidden = false;
    var cerrar = a.querySelector('[data-ayuda-cerrar]');
    if (cerrar) cerrar.focus();
  }

  function iniciar() {
    var b = boton();
    if (!b) return;
    if (esStandalone()) { ocultar(); return; }
    b.hidden = false;
    b.addEventListener('click', function () {
      if (deferredPrompt) {
        var promptEvent = deferredPrompt;
        deferredPrompt = null;
        promptEvent.prompt();
        if (promptEvent.userChoice && promptEvent.userChoice.then) {
          promptEvent.userChoice.then(function (choice) {
            if (choice && choice.outcome === 'accepted') ocultar();
          }).catch(function () {});
        }
      } else {
        mostrarAyuda();
      }
    });
    var a = document.getElementById('instalar-app-ayuda');
    if (a) {
      var cerrar = a.querySelector('[data-ayuda-cerrar]');
      if (cerrar) cerrar.addEventListener('click', cerrarAyuda);
    }
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    if (!esStandalone()) { var b = boton(); if (b) b.hidden = false; }
  });
  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    ocultar();
  });

  if ('serviceWorker' in window.navigator) {
    window.addEventListener('load', function () {
      window.navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
