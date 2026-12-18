/* Identidad única Discord para todas las webs de progreso (2026-12-18).
   - Una sola sesión (localStorage, mismo dominio): entrar en el mapa vale
     en guía, estadísticas e inicio sin volver a logarse.
   - Sin tokens ni contraseñas guardados: solo nombre, usuario, id de
     Discord, si es miembro y caducidad de la comprobación.
   - Chechu (usuario Discord «chechulykaon», dueño de LA CUEVA DE
     CHECHULYKAON) es la identidad principal: su progreso verificado y sus
     marcas locales previas se consolidan en su identidad, sin segundo
     usuario. Cada miembro guarda su progreso separado por su id.
   - Web estática sin backend: el progreso vive en este navegador,
     vinculado a la identidad Discord; exportar/importar lo mueve de
     dispositivo. No hay sincronización en la nube. */
(function(){
  "use strict";
  var CLAVE_SESION="chechulykaon-discord-sesion-v1";
  var CLAVE="chechulykaon-verificador-v1";
  var CLAVE_JESUS="chechulykaon-jesus-v1";
  var PREFIJO_USUARIO="chechulykaon-progreso-usuario-v1:";
  var USUARIO_CHECHU="chechulykaon";
  function leer(clave,def){ try{ var v=JSON.parse(localStorage.getItem(clave)||"null"); return v==null?def:v; }catch(e){ return def; } }
  function escribir(clave,valor){ try{ localStorage.setItem(clave,JSON.stringify(valor)); }catch(e){} }
  function sesion(){
    var s=leer(CLAVE_SESION,null);
    return (s&&s.miembro&&s.expira>Date.now())?s:null;
  }
  function esChechu(s){ s=s||sesion(); return !!(s&&String(s.usuario||"").toLowerCase()===USUARIO_CHECHU); }
  function idDe(s){ s=s||sesion(); if(!s) return null; return s.id||("usuario-"+String(s.usuario||s.nombre||"miembro").toLowerCase()); }
  function claveUsuario(s){ var id=idDe(s); return id?PREFIJO_USUARIO+id:null; }
  /* Al reconocer la sesión: carga el progreso de ESA identidad en las
     claves compartidas guía↔mapa. Primera vez de Chechu: consolida las
     marcas locales previas en su identidad. Primera vez de otro miembro:
     empieza con su progreso vacío, sin heredar el de Chechu. */
  function aplicar(){
    var s=sesion(); if(!s) return null;
    var clave=claveUsuario(s);
    var guardado=leer(clave,null);
    if(guardado&&guardado.marcas){
      escribir(CLAVE,guardado.marcas||{});
      escribir(CLAVE_JESUS,guardado.marcasJesus||{});
      return {marcas:guardado.marcas||{},marcasJesus:guardado.marcasJesus||{},esChechu:esChechu(s),sesion:s};
    }
    if(esChechu(s)){
      var marcas=leer(CLAVE,{}), marcasJesus=leer(CLAVE_JESUS,{});
      escribir(clave,{marcas:marcas,marcasJesus:marcasJesus,consolidado:new Date().toISOString()});
      return {marcas:marcas,marcasJesus:marcasJesus,esChechu:true,sesion:s};
    }
    escribir(CLAVE,{}); escribir(CLAVE_JESUS,{});
    escribir(clave,{marcas:{},marcasJesus:{},consolidado:new Date().toISOString()});
    return {marcas:{},marcasJesus:{},esChechu:false,sesion:s};
  }
  function guardar(marcas,marcasJesus){
    var clave=claveUsuario(); if(!clave) return;
    escribir(clave,{marcas:marcas||{},marcasJesus:marcasJesus||{},actualizado:new Date().toISOString()});
  }
  function guardarDesdeLocal(){
    guardar(leer(CLAVE,{}),leer(CLAVE_JESUS,{}));
  }
  /* Chip de sesión reconocida en páginas sin verificador (inicio,
     estadísticas, guía): misma sesión, sin pedir otro login. */
  function pintarChip(){
    var s=sesion(); if(!s) return;
    if(document.getElementById("sesion-discord-chip")) return;
    var chip=document.createElement("p");
    chip.id="sesion-discord-chip";
    chip.setAttribute("role","status");
    chip.style.cssText="text-align:center;margin:10px auto;padding:9px 14px;max-width:560px;border-radius:999px;border:1px solid rgba(46,255,170,.55);background:rgba(31,21,26,.8);color:#d1fae5;font-size:13.5px;font-weight:700";
    chip.textContent=esChechu(s)
      ? "✅ Sesión reconocida: ChechuLykaon YT · tu progreso ya está vinculado a tu Discord"
      : "✅ Sesión reconocida: "+(s.nombre||"miembro")+" · tu progreso va vinculado a tu Discord";
    var main=document.querySelector("main")||document.body;
    main.insertBefore(chip,main.firstChild);
  }
  window.ChechuIdentidad={sesion:sesion,esChechu:esChechu,aplicar:aplicar,guardar:guardar,
    guardarDesdeLocal:guardarDesdeLocal,pintarChip:pintarChip,USUARIO_CHECHU:USUARIO_CHECHU};
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",pintarChip);
  else pintarChip();
  window.addEventListener("storage",function(ev){
    if(ev.key===CLAVE_SESION) pintarChip();
  });
})();
