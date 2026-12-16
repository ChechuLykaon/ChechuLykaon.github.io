# Flujo: mapa de descubrimientos alimentado desde los gameplays

Página: https://chechulykaon.github.io/codigos.html
Datos: `datos.js` (array `window.DESCUBRIMIENTOS`). La página se renderiza desde
ese fichero: añadir un descubrimiento = añadir una entrada, sin reescribir HTML.

## Flujo por VOD
1. **VOD analizado** con la rutina habitual (audio, picos, hojas de contacto).
2. **Descubrimiento candidato**: secreto/código/coleccionable/arma-vehículo que
   aparezca en el gameplay de Jesus.
3. **Verificación en frames**: zona, código/pasos y recompensa deben constar en
   el material propio. Lo que no conste va «por probar» y no se afirma; si la
   zona no consta, `zona: null, x: null, y: null` y sale en «por ubicar» sin
   inventar posición. Nada de datos de Neonida City ni de terceros: si un
   descubrimiento viene de la comunidad, se prueba en la partida y se acredita.
4. **Pin + tarjeta**: entrada en `datos.js` con categoría
   (`codigos`/`secretos`/`coleccionables`/`armas-vehiculos`), título, zona,
   posición x/y 0-100 sobre el esquema propio (solo con zona verificada),
   dónde, código, recompensa, cómo, enlaces al vídeo y fecha de verificación.
5. **Publicación solo con el vídeo ya público**: nunca antes del estreno
   (sin enlaces anticipados). Subir `datos.js` con el flujo GitHub habitual
   (verificar rama main y head, push-files, actualizar registro de
   sincronización) y verificar en vivo HTTP 200 con la entrada nueva.

## Esquema
El mapa es un esquema propio dibujado por nosotros, etiquetado
«ESQUEMA PROPIO · NO ES EL MAPA DEL JUEGO». No se copia el mapa de ningún
tercero. Las zonas nombradas son las regiones oficiales de Leonida.

## Correcciones
Si un parche cambia un código, se corrige la entrada con fecha.
