# Flujo: mapa de descubrimientos alimentado desde los gameplays

Página: https://chechulykaon.github.io/codigos.html
Datos: `datos.js` (array `window.DESCUBRIMIENTOS`). La página se renderiza desde
ese fichero: añadir un descubrimiento = añadir una entrada, sin reescribir HTML.

## Flujo por VOD
1. **VOD analizado** con la rutina habitual (audio, picos, hojas de contacto).
2. **Descubrimiento candidato**: secreto/código/coleccionable/arma-vehículo que
   aparezca en el gameplay de ChechuLykaon YT.
3. **Verificación en frames**: zona, código/pasos y recompensa deben constar en
   el material propio. Lo que no conste va «por probar» y no se afirma; si la
   zona no consta, `zona: null, x: null, y: null` y sale en «por ubicar» sin
   inventar posición. Nada de datos de terceros: si un
   descubrimiento viene de la comunidad, se prueba en la partida y se acredita.
4. **Pin + tarjeta**: entrada en `datos.js` con sección propia según apartados de escaneo del juego
   (`cajas-codigos`/`coleccionables`/`vehiculos` por clase/`armas`/`tiendas-servicios`/
   `actividades-negocios`/`secretos-guinos`/`botin-dinero`) y `subcategoria`, título, zona,
   posición x/y en % sobre el mapa oficial de Leonida `media/mapa-leonida.jpg` (solo con zona verificada),
   dónde, código, recompensa, cómo y fecha de verificación. **Sin enlaces
   directos a VOD de Twitch** (desaparecen con el tiempo): cada tarjeta lleva
   `imagen: "media/<id>.jpg"` y `clip: "media/<id>.mp4"` propios, clip corto
   de 5-10 s a 640px descargado del tramo del VOD y fotograma representativo,
   guardados en `media/` del repo. Enlaces a vídeos públicos propios de
   Instagram/YouTube sí se mantienen.
5. **Publicación solo con el vídeo ya público**: nunca antes del estreno
   (sin enlaces anticipados). Subir `datos.js` con el flujo GitHub habitual
   (verificar rama main y head, push-files, actualizar registro de
   sincronización) y verificar en vivo HTTP 200 con la entrada nueva.

## Mapa
Base: mapa oficial de Leonida aportado por ChechuLykaon YT el 16/12/2026
(`media/mapa-leonida.jpg`, optimizado para web; original de trabajo en
`~/workspace/instagram/chechulykaonyt/assets/mapa-leonida-oficial.jpg`).
Crédito visible en la página: «Mapa oficial de Leonida», sin logos añadidos
ni deformar la imagen. Los pines van por zona verificada con coordenadas %
sobre la imagen; sin zona verificada, «por ubicar» sin inventar posición.
Referencias de coordenadas % (x,y): Little Cuba ≈ (66, 51.6),
Port Gellhorn ≈ (29-30.5, 38-39.2), Key Lento/Cayo Lento ≈ (57-57.5, 83.8-85.4),
Watson Bay ≈ (42, 70). Hoja de comprobación visual de pines en
`~/workspace/proactivity/mapa-oficial/comprobacion-pines.jpg`.

## Correcciones
Si un parche cambia un código, se corrige la entrada con fecha.

## Consolidación de marcas ✋
1. ChechuLykaon YT marca «✋ Ya lo tengo hecho» en el verificador/fichas (miembro desbloqueado).
2. Pulsa «Copiar marcas para Chechu» o «Exportar mis marcas» y pasa el texto/archivo en el chat.
3. Al consolidar: las claves `marcasJesus` del JSON se vuelcan tal cual a la web en cian ✋
   (campo `jesus` del ítem del verificador o marca de descubrimiento), sin inventar ni completar ninguna.
   Las claves `desc-<id>` son descubrimientos del mapa; el resto, ítems del verificador.
4. Importar en la web fusiona sin borrar marcas existentes. Nunca se consolidan marcas de terceros
   como si fueran de ChechuLykaon YT.
