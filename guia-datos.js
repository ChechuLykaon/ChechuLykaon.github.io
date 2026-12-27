// Guía de GTA VI de ChechuLykaonYT: datos reescritos con nuestras palabras a
// partir de guías que circulan por la comunidad. Nada de esto se da por
// probado hasta jugarlo en directo: cada entrada lleva su estado y solo pasa
// a "probado" cuando consta verificado en la partida de Chechu.
// Para actualizar la guía basta editar este fichero; guia.html lo pinta solo.
// estado: "probado" | "por-probar" · spoiler: true si toca historia.
// loc: localización en el mapa (📍) de cada entrada; mapa: id de descubrimiento
// en codigos.html para el enlace «Ver en el mapa» (solo si existe en datos.js).
// Sin punto fijo / por ubicar = no hay zona concreta verificada; nunca inventada.
window.GUIA = [
 {
  "id": "dinero-cap1",
  "icono": "💸",
  "titulo": "Dinero del capítulo 1: no lo pierdas",
  "spoiler": true,
  "intro": "⚠️ SPOILERS del capítulo 1. Antes de cerrar el capítulo hay un punto de no retorno con tu dinero: esto es lo que conviene hacer antes.",
  "items": [
   {
    "t": "Guarda hasta 5.000 $ en Family Savings",
    "d": "Al terminar el capítulo 1 el efectivo y el saldo de BuckMe se reinician. Lo que metas en Family Savings (hasta 5.000 $) es lo que sobrevive al cambio.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · Family Savings (banco)"
   },
   {
    "t": "Gasta el resto en armas y accesorios",
    "d": "El dinero que no puedas guardar, inviértelo antes del cierre: armas, accesorios y mejoras que se queden en tu inventario.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · armerías de Leonida"
   },
   {
    "t": "No mejores el coche de Jason",
    "d": "Ese coche se pierde al cambiar de capítulo, así que cada dólar en su taller es dólar tirado.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · cualquier taller"
   },
   {
    "t": "Vacía el buzón de Brian",
    "d": "Recoge todo lo que haya en el buzón antes del punto de no retorno, que después ya no estará.",
    "estado": "por-probar",
    "loc": "📍 Casa de Brian · Leonida Keys (Cayo Lento)",
    "mapa": "escondite-brian"
   },
   {
    "t": "4 paquetes en Cottonmouth Lake",
    "d": "Hay cuatro paquetes escondidos por la zona del lago que conviene recoger antes de cerrar el capítulo.",
    "estado": "por-probar",
    "loc": "📍 Cottonmouth Lake · zona del lago"
   }
  ]
 },
 {
  "id": "perdibles",
  "icono": "⏳",
  "titulo": "Perdibles y cadenas por capítulo",
  "spoiler": true,
  "intro": "⚠️ SPOILERS de historia. Cosas que solo se pueden hacer en su momento. Según las guías, ningún perdible bloquea el 100%, pero varios dan recompensas únicas.",
  "items": [
   {
    "t": "Cap. 1 · Shirley",
    "d": "Cadena perdible del primer capítulo: mejora la concentración (Focus) y deja un coche gratis en ese tramo.",
    "estado": "por-probar",
    "loc": "📍 Casa de Shirley y Three Sheets Liquor · Key Lento"
   },
   {
    "t": "Cap. 1 · Revólver H&L .38 de Donnie",
    "d": "Tras la misión Don Gone, revisa el maletero: ahí espera este revólver único. Si avanzas sin cogerlo, se pierde. De paso, gafas de aviador en el baño de la caravana.",
    "estado": "por-probar",
    "loc": "📍 Maletero del coche de Donnie · su caravana en Key Lento"
   },
   {
    "t": "Cap. 1 · Caja de puros Macizo",
    "d": "Durante Pipework (cap. 1, Jason): desatasca el fregadero de Mandy y, al salir, recoge la caja de puros Macizo que tira frente a su casa en Peach Palm Drive antes de irte; si te vas sin ella no reaparece. Recompensa: puros consumibles en tu inventario. Guarda manual antes, por probar cuántos puros trae.",
    "estado": "por-probar",
    "loc": "📍 Calle frente a casa de Mandy · Peach Palm Drive, Key Lento"
   },
   {
    "t": "Cap. 1 · Meditación de Lucia",
    "d": "Meditación matinal disponible tras Down to Earth; suma para el total de puntos de meditación.",
    "estado": "por-probar",
    "loc": "📍 Casa de Jason · Cayo Lento"
   },
   {
    "t": "Cap. 1-2 · Kirk y los críptidos",
    "d": "Cadena de 3 misiones: lee un cartel de Kirk (bar Skeeter's en Hamlet y más por Key Lento) y llámale. Búsqueda nocturna en Pelican Valley, 3 efigies al suroeste de Hamlet y final solo con Lucia de noche desde el cap. 2 en Cottonmouth Lake. Recompensa: 1.000 $ en la primera y, al final, el rifle tranquilizante Mister Mangrove; hay 10.000 $ extra según tu decisión final, guarda manual antes. Por probar.",
    "estado": "por-probar",
    "loc": "📍 Por toda Leonida, de noche · sin punto fijo"
   },
   {
    "t": "Cap. 1-2 · Kyle McKittrick",
    "d": "Ojo con esta cadena: si Kyle muere o la avioneta explota, reinicia el checkpoint en vez de seguir, o la pierdes.",
    "estado": "por-probar",
    "loc": "📍 Granja de Kyle · por ubicar",
    "mapa": "granja-kyle-pilot-wanted"
   },
   {
    "t": "Cap. 1-3 · Kenton, el buceo",
    "d": "7 pecios con tesoros y 99 doblones. Vende los doblones a Kenton: paga mejor que la casa de empeños.",
    "estado": "por-probar",
    "loc": "📍 Pecios de Key Lento, Belpoint y Bobcat Key",
    "mapa": "kenton-caza-tesoros"
   },
   {
    "t": "Cap. 2 · Moses y los coches robados",
    "d": "Venta continua de coches robados desde su granja. La mejor fuente de dinero temprano (ver sección Dinero).",
    "estado": "por-probar",
    "loc": "📍 Taller/granja de Moses · Port Gellhorn",
    "mapa": "taller-moses"
   },
   {
    "t": "Cap. 2 · Bret Vogel (solo Jason)",
    "d": "Cadena de caza solo con Jason tras Coffee Break (cap. 2): Bret te escribe y te marca su sitio cerca del Monte Kalaga. Tutorial de rastreo y luego 15 listas de presas que te manda por mensaje; entrega cada animal en buen estado o te lo rechaza. Recompensa: 500 $ y el rifle SM-69 en el tutorial y pagos crecientes por lista, con animales únicos al final. Por probar.",
    "estado": "por-probar",
    "loc": "📍 Cabaña de Bret · norte de Lummox, cerca del Monte Kalaga",
    "mapa": "killtelligence-bret"
   },
   {
    "t": "Cap. 2 · Billy y el Mud Club",
    "d": "Cadena del Thrillbilly Mud Club (Kelly County), capítulos 2-3: carrera en barro, persecución de furgón blindado, golpe en solitario en Ocean Beach, robo del patrulla Impaler en Ambrosia y final con Jason y Lucia juntos contra un tren. Recompensa: pagos por misión de hasta 12.000 $ y trofeo al cerrar. Por probar.",
    "estado": "por-probar",
    "loc": "📍 Club del barro Thrillbilly · Kelly County",
    "mapa": "club-barro-thrillbilly"
   },
   {
    "t": "Cap. 2 · Alvan West, desaparecidos",
    "d": "Ojo: no es caza de animales, es la cadena oculta del asesino Alvan West (cap. 2). Lee los carteles de desaparecidos en Port Gellhorn, entra gateando al almacén abandonado frente al taller de Moses, fotografía las 3 fotos de las taquillas y reporta cada cuerpo a la línea de denuncias. Al volver al almacén, ir solo abre la ruta completa con rescate en una mina de Lummox County; ir acompañado la acorta. Sin recompensa en dinero. Guarda manual antes de volver. Por probar.",
    "estado": "por-probar",
    "loc": "📍 Por toda Leonida · sin punto fijo"
   },
   {
    "t": "Fin Cap. 2 · Collar de Tomas (475 $)",
    "d": "Encargo del cap. 1 con Jason tras Feng Shui, antes de que salga Lucia: encarga en The Siren's Chest (sur de Key Lento) una cadena de oro grabada para Lucia y págalo en efectivo en el acto; te lo envían a casa. Recompensa: sube la relación con Lucia y puede servirte de garantía en el cap. 2. Perdible si avanzas sin hacerlo. Precio 475 $ por probar.",
    "estado": "por-probar",
    "loc": "📍 The Siren's Chest · sur de Key Lento, junto a la peluquería"
   },
   {
    "t": "Fin Cap. 2 · Carta de Vicki en Delights",
    "d": "Durante Afternoon Delight, sobre las 18:00, hay una carta coleccionable esperándote en el local.",
    "estado": "por-probar",
    "loc": "📍 Delights · Port Gellhorn"
   },
   {
    "t": "Fin Cap. 2 · Casa y Andrea",
    "d": "Haz las reparaciones de la casa antes de Coming Home y responde a Andrea sobre Felipe antes de Power Play.",
    "estado": "por-probar",
    "loc": "📍 Casa de Jason y Lucia · Key Lento"
   },
   {
    "t": "Cap. 2-3 · Yago, carreras (solo Jason)",
    "d": "Carreras con Jason; en el capítulo 3 hay una contrarreloj perdible, no la dejes para luego.",
    "estado": "por-probar",
    "loc": "📍 Carreras por Leonida · sin punto fijo"
   },
   {
    "t": "Cap. 2-3 · Andy Cellerica (solo Lucia)",
    "d": "Cadena solo con Lucia desde la casa de Andy en Belville: 3 entregas, pagar 5.000 $ por BuckMe para avanzar, iniciación en el campus, recuperar una furgoneta robada y final en la mansión de Cecilia. Recompensa: gorra y objeto de la marca, 1.800 $ en una misión y 10.000 $ más la devolución de la cuota al final. Por probar.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · cadena de Lucia"
   },
   {
    "t": "Cap. 3 · Randy, coches de lujo",
    "d": "18 encargos + 3 extra robando coches de alta gama, con clonador de llaves incluido. Dinero serio.",
    "estado": "por-probar",
    "loc": "📍 Coches de lujo por Leonida · sin punto fijo"
   },
   {
    "t": "Cap. 3 · Tyrone / Dodos Rising",
    "d": "Dos cadenas del cap. 3. Tyrone (solo Jason, tras Here, Kitty Kitty): laboratorios con humo rosa por Vice City que destrozar, pagados por BuckMe, y final en Lummox County con 10.000 $. Dodos Rising: da tus datos a los manifestantes junto al aeropuerto VCIA o el Oceanarium y sigue sus mensajes; incursiones nocturnas y 5.000 $ al final. Guarda manual antes de las decisiones. Por probar. En mi partida (27/12/2026): la cadena de Tyrone quedó abierta tras «Ven, gatito, gatito» — visita a su apartamento y primer buck de 150 $ recibido por BuckMe; los laboratorios, por probar.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · cadena del capítulo 3"
   },
   {
    "t": "Cap. 3-4 · Yasmani, golpes",
    "d": "Joyerías, cajeros, empeños, bancos y furgón blindado: la puerta a los atracos grandes.",
    "estado": "por-probar",
    "loc": "📍 Joyerías, bancos y empeños de Leonida · sin punto fijo"
   },
   {
    "t": "Cap. 3-4 · Papa Audacity",
    "d": "Cadena de 6 misiones de acrobacias: cartel en Bayside Apartments, pruebas de moto en La Perle, salto desde azotea con Jason y Lucia juntos, 7 saltos AudaCity, avión en Sundown Airfield y fiesta final en Tequesta. Clave de dinero: en la final vende tus DacityCoin en la app antes del salto final o se desploman a 0. Recompensa: unos 25.000 $ si vendes en el pico, por probar. Probado en mi partida (27/12/2026): Lucía superó el circuito de pruebas de AudaCity dentro de un aparcamiento en obras, con multiplicador x54 sobre el objetivo x50 y el salto final al agua; el ingeniero la fichó para el equipo («Papa Audacity te llamará pronto»). La cadena completa y la clave de dinero, por probar.",
    "estado": "por-probar",
    "loc": "📍 Cielo de Leonida · sin punto fijo"
   },
   {
    "t": "✅ Cap. 3 · Oceanario con Rosebud: la orca, libre",
    "d": "Probado en mi partida (27/12/2026): infiltración nocturna en el oceanario con Rosebud, buceo en el tanque principal, robo del camión y liberación de la orca al amanecer, ya en los cayos. En el mismo tramo, el campamento de Noah y su protesta animalista (diálogo de historia).",
    "estado": "probado",
    "imagen": "media/orca-oceanario-cap3-recorte.svg",
    "loc": "📍 Oceanario de Leonida y los cayos · zona exacta por ubicar"
   },
   {
    "t": "Cap. 4 · Pilot Pete (Jason) y Shayna (Lucia)",
    "d": "Entregas aéreas con Pete. Con Lucia, ojo: la llamada de Shayna es perdible y tiene tiempo límite.",
    "estado": "por-probar",
    "loc": "📍 Aeródromos de Leonida · sin punto fijo"
   },
   {
    "t": "Cap. 3-4 · Detalles que se escapan",
    "d": "Entrega la estatua en Capri antes del gran golpe y haz la misión de gimnasio con Lucia al día siguiente de entrenar juntos.",
    "estado": "por-probar",
    "loc": "📍 Capri (estatua) y gimnasios de Leonida",
    "mapa": "mercado-capri"
   }
  ]
 },
 {
  "id": "coleccionables",
  "icono": "🃏",
  "titulo": "Coleccionables y secretos",
  "spoiler": false,
  "intro": "Las 13 categorías que cuentan para el 100%, con totales, dónde buscar y qué dan. Sin spoilers de historia.",
  "items": [
   {
    "t": "✅ Perros y gatos · 20/34 en mi partida",
    "d": "Probado en mi partida: en el paseo marítimo frente al puerto, Jason elogió a un Border Collie junto a su dueña y el contador subió a 20/34. Zona exacta por ubicar en directo.",
    "estado": "probado",
    "imagen": "media/perro-border-collie-paseo.jpg",
    "loc": "📍 Paseo marítimo frente al puerto · zona exacta por ubicar",
    "mapa": "perro-border-collie-paseo"
   },
   {
       "t": "🦩 Fauna completa · 255 especies por clase y zona",
       "d": "255 entradas en 8 clases; para el 100% basta estudiar 100 con prismáticos o mira, sin matar. Todo 🧪 por probar salvo perros y gatos (20/34 en mi partida ✅). CAZA 61 (bosques del norte, pantanos, campo y cayos): caimán americano y albino (Grassrivers/Hamlet), caimán de anteojos y albino (Mariana/Kelly), cocodrilo americano (cayos y costa tropical), oso negro, ciervo de cola blanca, pantera de Leonida, jabalí, zorro rojo y lince (Monte Kalaga y norte), coyote y mapache boreales, nutria de río (río Saputka), armadillo de nueve bandas, ardilla gris, mofeta moteada, zarigüeya Gloriana, conejo de cola de algodón y de pantano, iguana verde y súper roja, varano del Nilo, nutria/coipú, rata almizclera, tortugas mordedora y de caparazón blando, pato moteado, pavo silvestre de Leonida, ganso de Canadá, serpientes (maíz, coral, cascabel diamantina, mocasín de Leonida y rey de Leonida), sapo de caña, tortuga de caja, zorro gris (Bobcat Key), lince de Leonida y los 16 raros + 9 únicos de Bret. RAROS 🧪 (variantes poco comunes, se mueven por su zona y el cadáver en buen estado vale más; precio de venta orientativo y zonas donde aparece cada uno): caimán americano albino 2.100–3.650 $ (3 zonas), caimán de anteojos albino 1.300–2.250 $ (3), zorro negro 1.350–2.300 $ (4), iguana azul axántica 665–1.200 $ (2), zorro dorado 1.350–2.300 $ (3), tortuga de caja de la costa del golfo 1.050–1.850 $ (3), lince negro de Leonida 1.150–2.050 $ (1), pantera negra de Leonida 1.950–3.400 $ (1), pavo silvestre albino 910–1.600 $ (3), mapache boreal albino 910–1.600 $ (3), coyote boreal negro 1.450–2.500 $ (3), coyote boreal plateado 1.650–2.850 $ (3), ciervo de cola blanca picazo 1.300–2.250 $ (2), conejo de cola de algodón moteado 1.050–1.800 $ (1), jabalí moteado 1.450–2.500 $ (1) y nutria de río albina 1.050–1.800 $ (3); cada uno con su ficha en «Animales y peces punto por punto», zona exacta por ubicar en directo. ÚNICOS: 8 de la lista de caza de Bret para el desafío de leyenda de la caza más el caimán de campo de golf, fuera de esa lista; los 9 con pin ámbar de zona en el mapa y ficha propia, caza limpia porque en mal estado Bret no los compra. AVES 60 (por todo Leonida; muchas en Mariana y Kelly, las de norte en Lummox): anhinga, ibis blanco y brillante, pelícano blanco y pardo, águila calva y real, buitre pavo y negro, águila pescadora, garza azul, garceta grande, espátula rosada, cigüeña de madera, grulla trompetera y blanca, flamenco americano (Grassrivers), gallineta púrpura, cormorán, fragata, charrán caspio, gaviotas arenque y reidora, correlimos, chorlitejo, andarríos, cuervo, pájaro carpintero de vientre rojo y de cresta roja, búho cornudo y lechuza, jilguero, pinzón doméstico, gorrión, petirrojo, carbonero, arrendajo azul y matorralero, cardenal, oropéndolas, cotorra monje, loros de corona roja, guacamayos azul-amarillo y escarlata, cacatúa de cresta amarilla, pavo real, gallinas Cubalaya y Leghorn, pato Pekín, colimbo, alcatraz, halcón peregrino, gavilanes de hombros rojos y cola roja, caracara y paloma bravía. PECES 35 (mar, ríos y lagos; detalle en Pesca): anguila americana y morena verde, paguala, caballa española, sábalo, sardina de hilo, tambor negro, mero negro y tigre, mojarra, ronco, pez caramelo y salado (lago Leonida), bagre de canal, cobia, róbalo, barracuda, jurel, pez cerdo, pez chupador de lago, lubina de boca grande y rayada, pez lagarto de Leonida, porgy, mahi-mahi, pargo rojo del norte y cola amarilla, palometa, pez león, perca americana, lucio de aleta roja, lubina de roca, pez loro y atún de aleta amarilla. PERROS Y GATOS 34 (pueblos y ciudades; 20/34 en mi partida ✅): razas de perro (foxhound, pit bull, pastor australiano y alemán, malinois, border collie, bóxer, catahoula, chihuahua, dóberman, bulldog francés, labrador, caniche estándar, rottweiler, yorkshire, maltés, Bullworth y Gloriana) y de gato (americano de pelo corto, balinés, bengalí, bombay, calicó, persa, ragdoll, azul ruso, atigrado, negro, naranja y carey), más 4 razas por confirmar SIN DESCUBRIR; cada raza con su ficha propia en «Animales y peces punto por punto». MAMÍFEROS 18 (granjas, zoos y mar): cabra alpina, caballo cuarto de milla, cerdo Yorkshire, oveja de la costa del golfo, ganado bovino Holstein, ratón doméstico, rata parda, murciélago, tigre de Bengala, chimpancé, macaco rhesus y capuchino (zoos de Vice City), delfines mular y común, manatí de Leonida (Grassrivers y cayos), orca, ballena jorobada y cachalote. ACUÁTICOS 18 (sobre todo mar; bucea o nada): atún rojo, mero goliat, pez vela, rayas atlántica, moteada y mantarraya gigante, tiburones toro, punta negra, martillo, nodriza y tigre, cangrejos terrestre azul y de piedra de Leonida, koi, pez espada, medusa luna, carabela portuguesa y damisela cola amarilla. REPTILES Y ANFIBIOS 6 (cerca del agua): rana toro americana, rana arborícola verde, rana leopardo del sur, sapo del sur, tortuga de tierra gopher y tortuga verde (cayos). OTROS 23 (variantes especiales, varias por ubicar): mutados de Grassrivers (cocodrilo, gaviota, pelícano y pato), pitón birmana, Karkinos (isla al norte de Key Lento), Dodo, oso polar, mapaches especiales y mascotas con disfraz. Marca tu avance por clase en el verificador del mapa (5.3 Animales).",
       "estado": "por-probar",
       "loc": "📍 Por toda Leonida · sin punto fijo (zonas por clase en el texto)",
       "enlace": "codigos.html#cat-animales",
       "busca": "fauna animales especies 255 caza aves peces mamiferos acuaticos reptiles anfibios perros gatos otros estudiar prismaticos compendio"
   },
   {
    "t": "Cartas coleccionables · 480 (18 sets)",
    "d": "En estanterías, neveras, cabinas amarillas y cajas de herramientas. Para el 100% bastan 15 sets; trofeo con 3 sets y truco del chicle con las 24 Vice City Flamingos. Se pueden vender sin perder el progreso. En mi partida: cromo Lucha libre clandestina 3/12 y 1 de 18 series descubierta en Empeños Avery. Sublista por set 🧪: Vice City Flamingos 24 · Vice City Narcos 24 · Vice City Manatees 24 · Vice City Club de Fútbol 30 · Liberty City Swingers 24 · Liberty City Penetrators 24 · Liberty City Wrath 24 · Los Santos Corkers 24 · Los Santos Panic 24 · Los Santos Pounders 24 · Lucha libre clandestina 12 (3/12 en mi partida ✅) · America's Next Top Hooker 24 · Bailarines del Delights 18 · Bailarinas del Jack of Hearts 36 · Bailarinas del NINE1NINE 36 · Leyendas de Ratface 36 · Right Wing: el héroe de América 36 · Universo ED Comics 36. Marca cada set en el verificador del mapa (2.2 Cartas coleccionables), sin duplicar detalle aquí.",
    "estado": "por-probar",
    "loc": "📍 Por toda Leonida · sin punto fijo",
    "mapa": "cromo-lucha-libre-3-12",
    "enlace": "codigos.html#cat-cartas",
    "busca": "cartas cromos sets flamingos narcos manatees lucha libre delights jack of hearts nine1nine ratface right wing ed comics swingers penetrators wrath corkers panic pounders top hooker"
   },
   {
    "t": "WAiNK · 108",
    "d": "Monumentos, curiosidades, esculturas, vallas Peewee y tags NoFlusher: se escanean con el móvil. 100 para el 100%; trofeo, atuendo Peewees y el código del garaje No Flushers (8554013).",
    "estado": "por-probar",
    "loc": "📍 Monumentos y tags por Leonida · sin punto fijo"
   },
   {
    "t": "Flamencos · 125",
    "d": "Jardines, playas y azoteas. Solo cuentan los de pico negro y blanco que llevan paquete. A los 50 se desbloquea el truco del flamenco inflable; 100 para el 100%.",
    "estado": "por-probar",
    "loc": "📍 Jardines, playas y azoteas de Leonida · sin punto fijo",
    "mapa": "flamencos-casa-halloween"
   },
   {
    "t": "Tesoros de Kenton · 7 pecios",
    "d": "Fondos de Key Lento, Belpoint y Bobcat Key, con 99 doblones. 5 sets para el 100% y trofeo al cerrar la cadena de Kenton. En mi partida: Urca de Santa Sierra completada, Cinco Torres 1/6, Nuestra Señora de la Noche 3/7 y 6 objetos de la Lujuriosa.",
    "estado": "por-probar",
    "loc": "📍 Fondos de Key Lento, Belpoint y Bobcat Key",
    "mapa": "kenton-caza-tesoros"
   },
   {
    "t": "Descubrimientos submarinos · 33",
    "d": "29 en Mariana y el resto repartidos por Kelly, Vice-Dale y Leonard. Hacen falta los 33 para el 100%: basta nadar cerca para registrarlos.",
    "estado": "por-probar",
    "loc": "📍 Mariana (29) y Kelly, Vice-Dale y Leonard",
    "mapa": "santo-marfil-submarino"
   },
   {
    "t": "Murales 1010 · 5",
    "d": "Rockridge, dos en Downtown, Ocean Beach (Barlow St) y el tren de Crosstown. Tras publicarlos en Snapmatic en el Cap. 3, el código 1010 abre Southside Storage… y dentro espera un Cheetah muy especial.",
    "estado": "por-probar",
    "loc": "📍 Rockridge, Downtown, Ocean Beach y Crosstown",
    "mapa": "mural-little-cuba"
   },
   {
    "t": "Arte AHOL · 112",
    "d": "Arte callejero por Vice City y Vice Beach para la colección Geographies of Trash; se escanea con la cámara.",
    "estado": "por-probar",
    "loc": "📍 Vice City y Vice Beach · sin punto fijo"
   },
   {
    "t": "Relojes de lujo · 34",
    "d": "En mansiones, apartamentos y Operaciones Ilegales. Con 10 puedes adelantar la hora y con 20 pausarla; se guardan en el armario.",
    "estado": "por-probar",
    "loc": "📍 Mansiones y apartamentos de Leonida · sin punto fijo"
   },
   {
    "t": "Revistas, libros y listas",
    "d": "45 estilos, 34 lecturas y 7 listas en quioscos, bares y carteles de clubs. Desbloquean pelo, tatuajes, pistas de caza/pesca y emisoras como Sniper of La Perle y The Vault Radio.",
    "estado": "por-probar",
    "loc": "📍 Quioscos, bares y clubs de Leonida · sin punto fijo"
   },
   {
    "t": "Meditación · 18 puntos",
    "d": "Miradores y enclaves naturales; 15 para el 100%. Trofeo y mejora de concentración.",
    "estado": "por-probar",
    "loc": "📍 Miradores y enclaves naturales de Leonida",
    "mapa": "ruinas-molino-meditacion"
   },
   {
    "t": "Misterios de Leonida",
    "d": "Skunk Ape en Grassrivers solo de noche, QR ocultos por Vice City, búnker de Sharktooth Island (puerta 010317) y base IAA al norte de Mariana (escotilla 085355).",
    "estado": "por-probar",
    "loc": "📍 Grassrivers, Vice City, Sharktooth Island y norte de Mariana"
   }
  ]
 },
 {
  "id": "dinero",
  "icono": "💰",
  "titulo": "Dinero: cómo forrarse en Leonida",
  "spoiler": false,
  "intro": "Métodos ordenados de menor a mayor botín, con lo que se gana y si se pueden repetir. Cifras por confirmar en mi partida.",
  "items": [
   {
    "t": "Coches para Moses · 4.000 $+ por coche",
    "d": "Desde el capítulo 2, entrega coches robados intactos en su granja. El mejor dinero temprano; con clonador de llaves, aún más rápido. En mi partida: el Karin Futo se valoró en 1.500 $ y el Stallion Apocalipsis en 1.075 $, así que la cifra de 4.000 $+ queda por probar.",
    "estado": "por-probar",
    "loc": "📍 Taller de Moses · Port Gellhorn",
    "mapa": "taller-moses"
   },
   {
    "t": "Tiendas y trastiendas · 6.000-15.000 $",
    "d": "Registradora y caja de la trastienda. En modo libre el código de la caja es aleatorio: la pista está en una nota del local o te la da el personal.",
    "estado": "por-probar",
    "loc": "📍 Tiendas de Leonida · sin punto fijo"
   },
   {
    "t": "Joyerías · 10.000-25.000 $",
    "d": "Controla a los guardias sin disparar, vacía vitrinas y caja de la trastienda, y vende el botín a Yasmani. En mi partida: trofeo «De guante blanco» ganado el 19/12/2026 a las 05:08 (bronce, muy raro 9,5 %): robar en una joyería sin que te pillen ✅.",
    "estado": "por-probar",
    "loc": "📍 Joyerías de Leonida · sin punto fijo",
    "mapa": "joyeria-atraco-alarma"
   },
   {
    "t": "Operaciones Ilegales · 15.000-40.000 $",
    "d": "39 operaciones con iconos amarillos: cajas, mercancía, relojes y armas únicas. Entra por detrás, sabotea cámaras y usa a los dos personajes.",
    "estado": "por-probar",
    "loc": "📍 39 operaciones repartidas por Leonida · sin punto fijo"
   },
   {
    "t": "Lista de Randy · 30.000 $+ por coche",
    "d": "Coches de lujo por encargo; entregar sin un rasguño suma 10.000 $ extra. Truco conocido: cambiar de personaje para despistar.",
    "estado": "por-probar",
    "loc": "📍 Coches de lujo por Leonida · sin punto fijo"
   },
   {
    "t": "Bóvedas de bancos · 100.000 $+",
    "d": "Endgame tras la cadena de Yasmani: consigue la pista del furgón (10.000 $) o vigila el banco, sigue al furgón y huye en moto.",
    "estado": "por-probar",
    "loc": "📍 Bancos de Leonida · sin punto fijo"
   },
   {
    "t": "Billetes marcados",
    "d": "Bancos, Payday Loans, cajeros remolcables y furgones pagan en billetes marcados. El inhibidor Dye Pack Jammer (Credit Check, Cap. 3) evita que exploten; entrégalos a Yasmani. Hay trofeo por blanquear 250.000 $ acumulados.",
    "estado": "por-probar",
    "loc": "📍 Bancos, cajeros y furgones de Leonida · sin punto fijo"
   },
   {
    "t": "🏠 Propiedades disponibles en el móvil",
    "d": "Dato observado en mi partida (27/12/2026): el móvil mostraba «2 propiedades disponibles» (una de ellas, Motel Auto Center). Precios, ingresos y si compensan, por probar antes de comprar.",
    "estado": "por-probar",
    "loc": "📍 Se consulta en el móvil · sin punto fijo"
   }
  ]
 },
 {
  "id": "vehiculos-armas",
  "icono": "🚗",
  "titulo": "Vehículos especiales y armas únicas",
  "spoiler": false,
  "intro": "Coches con ubicación garantizada y armas que solo existen una vez. Todo por probar en directo antes de darlo por bueno.",
  "items": [
   {
    "t": "✅ Mi progreso · Furgonetas 13/14",
    "d": "En curso en mi partida: colección de furgonetas en 13 de 14. Capturas del 16/12/2026: Brute Boxville, furgoneta comercial de reparto moderna de los años 2000; Willard Trotter (1995), autocaravana de lujo clásica de los años 90; y Bravado Youga (1974), furgoneta comercial retro de los años 70. Solo falta 1 para completar la colección.",
    "estado": "probado",
    "imagen": "media/vehiculos-furgonetas-progreso-recorte.svg",
    "loc": "📍 Sin punto fijo en el mapa · colección por Leonida",
    "mapa": "vehiculos-furgonetas-progreso"
   },
   {
    "t": "✅ Mi progreso · Camionetas 13/17",
    "d": "En curso en mi partida: colección de camionetas en 13 de 17. En la captura del 16/12/2026, la Vapid Riata, camioneta compacta moderna de la década de 2010, con taller especializado todoterrenos. Faltan 4 para completar la colección.",
    "estado": "probado",
    "imagen": "media/vehiculos-camionetas-progreso.jpg",
    "loc": "📍 Sin punto fijo en el mapa · colección por Leonida",
    "mapa": "vehiculos-camionetas-progreso"
   },
   {
    "t": "✅ Mi progreso · Industriales 3/6",
    "d": "En curso en mi partida: colección de vehículos industriales en 3 de 6. En la captura, el Dump, enorme camión volquete de minería y excavación pesada, moderno de los años 2000; aún sin conducir en mi partida (0 km/h, 0 m, 00:00:00). Captura de mi partida del 16/12/2026.",
    "estado": "probado",
    "imagen": "media/vehiculos-industriales-progreso.jpg",
    "loc": "📍 Sin punto fijo en el mapa · colección por Leonida",
    "mapa": "vehiculos-industriales-progreso"
   },
   {
    "t": "Granforma Zorrusso · Ocean Beach",
    "d": "Garaje Hathaway, planta 1. Es el primero de la lista de Randy y desbloquea el clonador de llaves.",
    "estado": "por-probar",
    "loc": "📍 Garaje Hathaway, planta 1 · Ocean Beach"
   },
   {
    "t": "Pegassi Infernus '96 · Crosstown",
    "d": "Depósito policial, planta 7; puerta lateral con código 5270 y huida por la rampa de la azotea.",
    "estado": "por-probar",
    "loc": "📍 Depósito policial, planta 7 · Crosstown"
   },
   {
    "t": "Pegassi Vitello y Tempesta",
    "d": "Vitello en el garaje sur de la mansión al sureste de Waning Sands/Vinewood; Tempesta en casa de Vespucci Island o cabaña del Lake Tallaloko.",
    "estado": "por-probar",
    "loc": "📍 Waning Sands/Vinewood, Vespucci Island y Lake Tallaloko"
   },
   {
    "t": "Piccia Furia · Peacock Estates",
    "d": "Coche de la lista de Randy (cap. 3, necesitas el clonador de llaves): garaje de mansión en Palladia Lane, Peacock Estates. Entra por el lateral saltando el seto, evita la seguridad privada, clona la llave en la puerta del conductor, abre la persiana desde dentro y sal directo a entregar a Randy en Balsero, reparando antes para el bonus por impecable. Recompensa: pago de Randy con bonus o registrarlo pagando el registro. Por probar.",
    "estado": "por-probar",
    "loc": "📍 Peacock Estates · última mansión de la isla sur"
   },
   {
    "t": "Concesionario Bayside",
    "d": "Status Auto Imports, concesionario de lujo en Bayside: ojo, en historia no se compran coches en concesionarios; los propios se roban y se registran. En el cap. 4, la misión Company Cars te deja elegir un coche gratis de los expuestos para Jason y otro para Lucia y desbloquea un garaje. Fuera de misión puedes robar un expuesto con el clonador y salir por la salida sur. Por probar.",
    "estado": "por-probar",
    "loc": "📍 Concesionario Bayside · al oeste de Dynamix Fitness"
   },
   {
    "t": "Toros, Growler, Banshee azul y Cypher",
    "d": "Toros y Growler en los edificios hexagonales del noreste de Southside; Banshee azul en Sunrise Premium Autos.",
    "estado": "por-probar",
    "loc": "📍 Noreste de Southside y Sunrise Premium Autos"
   },
   {
    "t": "Gauntlet Hellfire, Jugular, Coquette, Mamba y Thrax",
    "d": "Hellfire en el desguace All Grade Scrap de Hamlet o parking de Hair by Clair en Capri; Jugular en garaje norte de Belville; Coquette D10 en muelles al oeste de Waxman; Mamba GT al sur de Leaf Links; Thrax en Dalton Island Country Club.",
    "estado": "por-probar",
    "loc": "📍 Hamlet, Capri, Belville, Waxman, Leaf Links y Dalton Island"
   },
   {
    "t": "Armas únicas · hasta 130 variantes",
    "d": "Repartidas por Operaciones Ilegales, maleteros, cajas fuertes y enclaves remotos. Se consultan en Progreso > Armas > Variantes.",
    "estado": "por-probar",
    "loc": "📍 Operaciones Ilegales y enclaves remotos de Leonida · sin punto fijo"
   },
   {
    "t": "Armas con nombre propio",
    "d": "Revólver de Donnie (perdible, Cap. 1), pistola Monty 1992 (Cap. 3), Kingfishers W-22 y Mustang .357 Couch Potato explorando y en cajas de Operaciones.",
    "estado": "por-probar",
    "loc": "📍 Por Leonida · sin punto fijo"
   },
   {
    "t": "Mejoras permanentes",
    "d": "18 meditaciones suben la concentración; carreras, vuelos de Pete y buceo mejoran conducción, vuelo y pulmón; tiro y gimnasios, puntería y resistencia.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · se entrena jugando"
   }
  ]
 },
 {
  "id": "codigos",
  "icono": "🔑",
  "titulo": "Códigos de cajas fuertes por regiones",
  "spoiler": false,
  "intro": "Combinaciones reescritas aquí, por probar en mi partida. Regla general: misiones y operaciones mantienen código fijo entre partidas (teclea todos los dígitos, ceros iniciales incluidos); bancos, joyerías y tiendas en modo libre generan código aleatorio por atraco, que sale de una nota del local o del personal. Salvo el 0135, todo está por probar en mi partida.",
  "items": [
   {
    "t": "✅ Royal Bay Marina, Watson Bay · 0135",
    "d": "Probado en mi partida: dentro había dinero y la carta coleccionable de Leroy Rook. La pista serían los últimos 4 dígitos del teléfono del cartel de la marina; ubicación exacta por confirmar en directo.",
    "estado": "probado",
    "loc": "📍 Royal Bay Marina · Watson Bay",
    "mapa": "caja-fuerte-leroy-rook"
   },
   {
    "t": "Vice City · Little Cuba",
    "d": "Casa Guardia 1965 · Saber Shipping Yard 8046. Las pistas están en mapas de oficinas de Saber Shipping.",
    "estado": "por-probar",
    "loc": "📍 Little Cuba · Vice City"
   },
   {
    "t": "Vice City · Balsero / Salton",
    "d": "Saber Shipping Facility 1122 (alternativa 1965) · Leonida Carrier 9256 (acceso por techo) · Black Eagle caja 031462 y puerta de oficina 789987 · Kitty Litter Lab 1999 · Southside Storage 1010 tras los murales.",
    "estado": "por-probar",
    "loc": "📍 Balsero / Salton · Vice City"
   },
   {
    "t": "Vice City · La Perle / San4San",
    "d": "Janjak's Garage 4444 · Illegal Sneaker Trade 4124 · Slum House 9790 (alternativo 6291) · Garaje de Vanessa 92665, perdible en el Cap. 3.",
    "estado": "por-probar",
    "loc": "📍 La Perle / San4San · Vice City"
   },
   {
    "t": "Vice City · Ocean Beach",
    "d": "Marbelle Hotel 955214 · casa de empeño 1680 · Legendary Custom Jewelry 4207 en encargo · laboratorio 24/7 1379 · garaje No Flushers 8554013 tras escanear grafitis.",
    "estado": "por-probar",
    "loc": "📍 Ocean Beach · Vice City"
   },
   {
    "t": "Vice City · Downtown y Decor District",
    "d": "Richardson Jewelry 6815 · Icegem Diamonds 2532 · Olympian Rental 3101 · Blanc & Giroux 1632 · Roval 7256 · Covgari 0502.",
    "estado": "por-probar",
    "loc": "📍 Downtown y Decor District · Vice City"
   },
   {
    "t": "Vice City · Bayside, Peacock Bay, Waxman",
    "d": "Uncle Jack's Liquor 7869 · Donovan Banks 0104 · Chatfield Storage 5800 · garaje Raul 2404 · comisaría Crosstown puerta 5270.",
    "estado": "por-probar",
    "loc": "📍 Bayside, Peacock Bay y Waxman · Vice City"
   },
   {
    "t": "Port Gellhorn y Kelly County",
    "d": "Brooks Boatworks 6823 · La Cascara Motel 6969 · Kingpin Bowling 0300 (con cero inicial) · Delights oficina trasera 2008 · Deserted Home 23554 escrito en la letrina exterior. En mi partida: la caja de la oficina del puerto de Port Gellhorn se abrió sin código y dio +537 $; Kingpin 0300 sigue por probar.",
    "estado": "por-probar",
    "loc": "📍 Port Gellhorn y Kelly County",
    "mapa": "caja-fuerte-puerto-537"
   },
   {
    "t": "Watson Bay, Grassrivers y Mariana",
    "d": "Safe House La Polilla Negra 1819 · pecio Gabriella 0521 · Palmer Fishing 1886 · Sunrise RV Park 6769 · caravana Cottonmouth Lake 44017 · Pelican Valley: generador + PC CLEAVES + caja 0072 y puerta 0212.",
    "estado": "por-probar",
    "loc": "📍 Watson Bay, Grassrivers y Mariana",
    "mapa": "caja-caravana-cayos-pampano"
   },
   {
    "t": "Keys y norte de Mariana",
    "d": "BURG Outpost submarina 80085 bajo boya amarilla · pecio 4242 y yate volcado 731997 en Belpoint · base IAA escotilla 085355.",
    "estado": "por-probar",
    "loc": "📍 Keys y norte de Mariana"
   },
   {
    "t": "Extrarradio, Leonard y Lummox",
    "d": "Nova Auto Junkyard 7777 · hangar de Pete 3718 · Farm Fix 2121 · Biker Hideout 1982 · lavandería abandonada 62412 · Mount Hailes 1818 · Big Day Motel hab. 115 puerta 4242 · búnker del Presidente 2975 (puerta 010317) · Firewatch 69185 · sala ritual Evergreen 7304.",
    "estado": "por-probar",
    "loc": "📍 Extrarradio, Leonard y Lummox",
    "mapa": "farmfix-complejo"
   },
   {
    "t": "Garajes especiales de Lummox",
    "d": "Grayson 2727 · Moreau 6156 · búnker Frampton 3612 · Red Apple 360782 · Frogswater 120113.",
    "estado": "por-probar",
    "loc": "📍 Garajes de Lummox County"
   },
   {
    "t": "Key Lento · Moonstone y Brian",
    "d": "Trastienda de Moonstone Boutique 0420 · trastero de Brian 7700. Por probar en directo.",
    "estado": "por-probar",
    "loc": "📍 Key Lento · Moonstone y escondite de Brian",
    "mapa": "escondite-brian"
   },
   {
    "t": "Cómo sacar un código aleatorio",
    "d": "Busca la nota en la oficina, registra a un guardia caído o apunta a un empleado hasta que salga la opción de pedirle el código. El modo enfoque (los dos sticks) resalta las pistas cercanas y el juego recuerda la combinación descubierta en el panel. Por probar.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · cualquier caja con código aleatorio"
   },
   {
    "t": "Sin código: explosivos y cajas pequeñas",
    "d": "Las bombas lapa abren cajas sin combinación desde el Cap. 3, pero destruyen parte del botín y activan búsqueda policial. Hay más de 300 cajas en Leonida; las pequeñas se fuerzan sin código y guardan poco. Por probar.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · cajas por toda Leonida"
   }
  ]
 },
 {
  "id": "cien",
  "icono": "🏆",
  "titulo": "Checklist del 100%",
  "spoiler": true,
  "intro": "⚠️ Menciona capítulos de la historia, sin revelar la trama. Lo que pide el juego para el 100% según las guías; ningún perdible lo bloquea.",
  "items": [
   {
    "t": "Historia completa",
    "d": "Prólogo, capítulos 1 a 4 y epílogo. En mi partida (27/12/2026): historia al 47 %, en pleno capítulo 3; la pantalla de guardado marcaba la misión «Ven, gatito, gatito».",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · historia por Leonida"
   },
   {
    "t": "100 tareas opcionales",
    "d": "Hay más de 200 en el juego; con completar 100 basta.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · tareas por Leonida"
   },
   {
    "t": "39/39 Operaciones Ilegales",
    "d": "Todas saqueadas, sin excepción.",
    "estado": "por-probar",
    "loc": "📍 39 operaciones repartidas por Leonida · sin punto fijo"
   },
   {
    "t": "8 cadenas Extraños y Locos",
    "d": "Recomendadas: Kenton, Kirk, Alvan, Moses, Bret, Papa Audacity, Pete y Dodos Rising.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · cadenas por Leonida"
   },
   {
    "t": "Coleccionables al umbral",
    "d": "15/18 sets de cartas · 100/108 WAiNK · 100/125 flamencos · 5/7 tesoros Kenton · 33/33 submarinos · 15/18 meditaciones.",
    "estado": "por-probar",
    "loc": "📍 Coleccionables por toda Leonida · sin punto fijo"
   },
   {
    "t": "Estilos y lecturas",
    "d": "70/79 estilos y 30/34 libros.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · estilos y lecturas por Leonida"
   },
   {
    "t": "Minijuegos y deportes",
    "d": "Al menos una victoria o uso en carreras, drones, pesca con Cal, caza, tiro, deportes y clubs.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · minijuegos por Leonida"
   }
  ]
 },
 {
  "id": "curiosidades",
  "icono": "🎬",
  "titulo": "Curiosidades y referencias de la saga",
  "spoiler": true,
  "intro": "⚠️ Algunas entradas mencionan finales de entregas clásicas (avisado en cada una). Guiños al cine, hechos reales, marcas satíricas y easter eggs de toda la saga, reescritos con mis palabras. Lo que se pueda cazar en Leonida lo iré verificando en directo; hasta entonces va marcado por probar.",
  "items": [
   {
    "t": "Vice City 2002 · El apartamento 3C",
    "d": "En Ocean Beach había un apartamento sin señalizar con el baño cubierto de sangre y una motosierra dentro: guiño a Scarface (1983). A cazar si Leonida esconde su versión en GTA VI.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · referencia de Vice City 2002 (Ocean Beach)"
   },
   {
    "t": "Vice City 2002 · La mansión de la doble escalinata ⚠️ spoiler del clásico",
    "d": "La mansión de Starfish Island copiaba la casa de Tony Montana en Scarface (1983): escalinata curva, despacho con monitores y tiroteo final. ¿Qué mansión de Leonida esconde el guiño?",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · referencia de Vice City 2002 (Starfish Island)"
   },
   {
    "t": "Vice City 2002 · Detectives de traje claro",
    "d": "Con tres estrellas aparecían dos detectives encubiertos de traje claro y camiseta pastel en un deportivo, guiño a Corrupción en Miami (1984). Por comprobar qué manda Leonida con tres estrellas.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · referencia de Vice City 2002"
   },
   {
    "t": "Vice City 2002 · El huevo de Pascua literal",
    "d": "Saltando desde una azotea cerca del helipuerto de las noticias atravesabas una ventana sin colisión y llegabas a una sala con un huevo gigante y cartel de Happy Easter. A probar paredes sospechosas en Leonida.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · referencia de Vice City 2002"
   },
   {
    "t": "San Andreas · Pie Grande, de mito a oficial",
    "d": "En 2004 medio internet lo buscaba en los bosques y Rockstar confirmó que no existía; en GTA V acabó siendo misión y transformación con peyotes dorados. En mi partida aún no lo he visto: queda por seguir en directo por Grassrivers.",
    "estado": "por-probar",
    "loc": "📍 Grassrivers, de noche"
   },
   {
    "t": "San Andreas · «Aquí arriba no hay easter eggs. Vete»",
    "d": "Cartel meta en lo alto del puente Gant, solo accesible volando, y placa abajo con los megas y polígonos del puente. En Leonida ya pillé carteles de cine con doble sentido en directo.",
    "estado": "por-probar",
    "loc": "📍 Carteles de cine de Little Cuba · Vice City",
    "mapa": "spire-theatre-little-cuba"
   },
   {
    "t": "GTA IV · El corazón de la estatua",
    "d": "La Estatua de la Felicidad cambia la antorcha por un café para llevar y dentro, tras la puerta que avisa de que no hay contenido oculto, late un corazón gigante sujeto con cadenas.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · referencia de GTA IV"
   },
   {
    "t": "GTA V · Mural del Chiliad y ovni de las 03:00",
    "d": "Mural con ojo, ovni, huevo roto y mochila propulsora en el teleférico; con el 100%, de madrugada y con tormenta, un platillo aparece sobre la cima. El listón de misterio para Leonida.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · referencia de GTA V"
   },
   {
    "t": "GTA V · Fantasma del Monte Gordo",
    "d": "Entre las 23:00 y las 00:00 se manifiesta un espectro sobre una roca, conectado con un misterio de asesinato inspirado en un caso real de Los Ángeles de 1947.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · referencia de GTA V"
   },
   {
    "t": "GTA V · Guiños que se activan solos",
    "d": "Evento al atardecer en un acantilado estilo Thelma & Louise (1991), maletín en el desierto estilo No es país para viejos (2007) y chaqueta blanca con escorpión dorado estilo Drive (2011) en tiendas de ropa.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · referencias de GTA V por Leonida"
   },
   {
    "t": "Marcas satíricas de la saga",
    "d": "Lifeinvader (red social que vende datos), iFruit (móvil con logo mordido), Bleeter (microblog narcisista), FIB/IAA, Maze Bank y Weazel News. Inventario en directo de cuáles vuelven en Leonida y cuáles son nuevas.",
    "estado": "por-probar",
    "loc": "📍 Marcas y locales por Leonida · sin punto fijo"
   },
   {
    "t": "Tres universos, una ciudad que vuelve",
    "d": "La saga vive en universos 2D, 3D y HD: los protagonistas no se cruzan, pero ciudades, marcas y leyendas viajan entre eras. Vice City (2002) renace en Leonida: cada rincón puede esconder un guiño a 1986.",
    "estado": "por-probar",
    "loc": "📍 Sin punto fijo en el mapa · toda Leonida"
   }
  ]
 },
 {
  "id": "tiendas-servicios",
  "icono": "🛠️",
  "titulo": "Tiendas y servicios de Leonida",
  "intro": "Dónde comprar, curarte, cambiar el look y arreglar el coche. El detalle punto a punto vive en el verificador del mapa; aquí, el resumen útil para jugar.",
  "items": [
   {
    "t": "Armerías Ammu-Nation · 24 tiendas",
    "d": "Armas, munición y accesorios repartidos por Vice City y los pueblos. En mi partida ya entré en armerías como Zenon's y la del pueblo de la torre de Kelly. Dato observado en mi partida (27/12/2026): la personalización de pistola en tienda enseña silenciador, cargador y brocal; precios y efecto real de cada pieza, por probar.",
    "estado": "por-probar",
    "loc": "📍 Vice City y pueblos de Leonida · sin punto fijo",
    "mapa": "armeria-zenons"
   },
   {
    "t": "Ropa y calzado · 67 tiendas",
    "d": "Tiendas de ropa por toda Leonida; parte de los estilos del 100% se desbloquea comprando y probando conjuntos.",
    "estado": "por-probar",
    "loc": "📍 Vice City, Vice Beach y centros comerciales · sin punto fijo",
    "mapa": "ropa-little-cuba"
   },
   {
    "t": "Peluquerías, belleza y tatuajes",
    "d": "Cortes, barba, piercings y tatuajes; algunos estilos cuentan para el 100%. En mi partida: Pearl House en Port Gellhorn y Sara's Unisex en Grassrivers/Watson Bay.",
    "estado": "por-probar",
    "loc": "📍 Port Gellhorn y Grassrivers/Watson Bay en mi partida",
    "mapa": "pearl-house-port-gellhorn"
   },
   {
    "t": "🚗 Maletero del Annis Elegy: arsenal y almacén",
    "d": "Probado en mi partida (27/12/2026): el maletero del Annis Elegy (1990) de Lucía guarda el arsenal y sirve de almacén; ábrelo para gestionar las armas sin pasar por casa. La capacidad exacta que admite, por probar.",
    "estado": "probado",
    "loc": "📍 El Elegy de Lucía · sin punto fijo"
   },
   {
    "t": "Talleres de modificación y Pay 'n' Spray",
    "d": "Tuning completo en talleres especializados y repintado/reparación rápida en Pay 'n' Spray: en mi partida, el de Hamlet. Ojo con mejorar coches que la historia te quita.",
    "estado": "por-probar",
    "loc": "📍 Hamlet en mi partida · resto por Leonida",
    "mapa": "pay-n-spray-hamlet"
   },
   {
    "t": "Gasolineras y cargadores",
    "d": "Repostar y reparar en el surtidor: en mi partida, 45 $ / 50 $ según el servicio. Hay decenas de gasolineras y cargadores eléctricos por las carreteras.",
    "estado": "por-probar",
    "loc": "📍 Carreteras de Leonida · sin punto fijo",
    "mapa": "gasolinera-xero"
   },
   {
    "t": "Garajes y pisos francos",
    "d": "Garajes para guardar vehículos y refugios para dormir y guardar partida repartidos por los condados; el detalle está en el verificador del mapa.",
    "estado": "por-probar",
    "loc": "📍 Por los condados de Leonida · sin punto fijo",
    "enlace": "codigos.html#verificador"
   },
   {
    "t": "Bancos, préstamos y cajeros",
    "d": "Bancos para ingresar y bóvedas de endgame, préstamos rápidos y cajeros remolcables que pagan en billetes marcados.",
    "estado": "por-probar",
    "loc": "📍 Vice City y pueblos · sin punto fijo",
    "mapa": "cajero-banco-tienda-rural"
   },
   {
    "t": "Hospitales, policía y servicios públicos",
    "d": "Hospitales para curarte, comisarías y edificios públicos repartidos por la ciudad y los condados.",
    "estado": "por-probar",
    "loc": "📍 Vice City y capitales de condado · sin punto fijo",
    "mapa": "parque-bomberos"
   },
   {
    "t": "Opium Nights Hotel",
    "d": "Hotel de cuatro estrellas con terraza y piscina explorables, probado en mi partida el 18/12/2026.",
    "estado": "probado",
    "loc": "📍 Vice City en mi partida · zona exacta por ubicar",
    "mapa": "opium-nights-hotel"
   },
   {
    "t": "Tienda de zapatillas y cajero callejero",
    "d": "Calzado retro, de baloncesto y de entrenamiento probable en tienda, y cajero rojo en pared de ladrillo para ingresar y retirar sin ir al banco. Probado en mi partida el 18/12/2026.",
    "estado": "probado",
    "loc": "📍 Calles de Vice City en mi partida · zona exacta por ubicar",
    "mapa": "tienda-zapatillas-baloncesto"
   }
  ]
 },
 {
  "id": "acrobacias-eventos",
  "icono": "🤸",
  "titulo": "Acrobacias, eventos y deportes",
  "intro": "Saltos, puentes, eventos que salen solos y deportes para completar desafíos. El conteo fino está en el verificador del mapa.",
  "items": [
   {
    "t": "Saltos acrobáticos · 130",
    "d": "Rampas y saltos con vehículo por toda Leonida; parte de las 397 acrobacias totales.",
    "estado": "por-probar",
    "loc": "📍 Por toda Leonida · sin punto fijo",
    "enlace": "codigos.html#verificador"
   },
   {
    "t": "Bajo los puentes · 202",
    "d": "Pasar volando o navegando bajo los puentes señalados; la categoría de acrobacias más grande.",
    "estado": "por-probar",
    "loc": "📍 Puentes de Vice City y los condados · sin punto fijo",
    "enlace": "codigos.html#verificador"
   },
   {
    "t": "Vuelos a filo de cuchillo y saltos BASE",
    "d": "Acrobacias aéreas entre edificios y saltos BASE desde puntos altos como torres y azoteas.",
    "estado": "por-probar",
    "loc": "📍 Vice City y puntos altos de Leonida · sin punto fijo",
    "mapa": "torre-agua-kelly"
   },
   {
    "t": "Eventos aleatorios",
    "d": "Encuentros que aparecen solos por carretera y ciudad: ayuda, robos, persecuciones y escenas con recompensa si te paras.",
    "estado": "por-probar",
    "loc": "📍 Carreteras y calles de Leonida · sin punto fijo"
   },
   {
    "t": "Baloncesto · 100 canastas",
    "d": "100 aros por Leonida, cada uno con su balón cerca: cógelo, apunta y suelta el tiro cuando los anillos del tablero se solapan en verde. Una canasta por aro lo registra; repetir en el mismo no suma. El primero está bajo la casa de Jason en Peach Palm Drive. Recompensa: para el 100% bastan 90 y cada canasta sube tu concentración. Por probar.",
    "estado": "por-probar",
    "loc": "📍 Barrios de Vice City y pueblos · sin punto fijo"
   },
   {
    "t": "Arcade, billar y bolera",
    "d": "Recreativas, billar y bolera para minijuegos: en mi partida probé el billar de una terraza de apartamento, vi la bolera Kingpin de Port Gellhorn y el arcade de caza Bang! For Your Buck.",
    "estado": "probado",
    "loc": "📍 Terraza de apartamento en mi partida · zona por ubicar",
    "mapa": "billar-terraza-apartamento"
   },
   {
    "t": "Deportes y clubs",
    "d": "Golf, tenis, clubs y actividades sociales que cuentan para desafíos y minijuegos del 100%.",
    "estado": "por-probar",
    "loc": "📍 Vice City, Vice Beach y resorts · sin punto fijo"
   }
  ]
 },
 {
  "id": "secretos-botin",
  "icono": "☄️",
  "titulo": "Secretos y botín escondido",
  "intro": "Meteoritos, botellas, cajas y guiños que no salen en el mapa del juego. Todo por probar hasta verlo en mi partida.",
  "items": [
   {
    "t": "Fragmentos de meteorito",
    "d": "Restos brillantes repartidos por Leonida, muchos en zonas remotas; colección larga para quien quiera el 100% de secretos.",
    "estado": "por-probar",
    "loc": "📍 Zonas remotas de Leonida · sin punto fijo",
    "enlace": "codigos.html#verificador"
   },
   {
    "t": "Mensajes en botella · 6",
    "d": "Botellas en las playas y cayos del sur, alrededor de Key Lento y los Leonida Keys.",
    "estado": "por-probar",
    "loc": "📍 Playas de Key Lento y los Keys"
   },
   {
    "t": "Cajas amarillas de botín",
    "d": "Cajas de botín escondidas en tejados, callejones y enclaves; dinero y objetos si exploras fuera de ruta.",
    "estado": "por-probar",
    "loc": "📍 Tejados y enclaves de Leonida · sin punto fijo"
   },
   {
    "t": "Contenedores Scoop",
    "d": "Contenedores amarillos con candado por toda Leonida: no se abren hasta conseguir la radial en la misión Meet the Heders (cap. 3); la herramienta se conserva para Jason y Lucia. Despeja las puertas, corta el candado manteniendo el marcador en la zona rosa y ojo, cortar hace ruido y puede darte estrellas. Recompensa: dinero, armas y botín variado, y algunos esconden vehículos únicos para registrar. Por probar.",
    "estado": "por-probar",
    "loc": "📍 Vice City y pueblos · sin punto fijo"
   },
   {
    "t": "Doblones de oro de Kenton",
    "d": "Doblones en los pecios y fondos de los Keys; se venden a Kenton mejor que en empeños. En mi partida: Urca de Santa Sierra completada.",
    "estado": "por-probar",
    "loc": "📍 Fondos de Key Lento y los Keys",
    "mapa": "urca-santa-sierra"
   },
   {
    "t": "Easter eggs y misterios",
    "d": "Guiños escondidos: búnkeres, símbolos secretos y escenas raras. En mi partida ya vi el símbolo de la estatua del caballo.",
    "estado": "por-probar",
    "loc": "📍 Por toda Leonida · sin punto fijo",
    "mapa": "simbolo-estatua-caballo"
   },
   {
    "t": "Escondites de bandas y laboratorios",
    "d": "Guaridas y laboratorios que se pueden saquear; muchos guardan cajas fuertes con código (ver Códigos por regiones).",
    "estado": "por-probar",
    "loc": "📍 Extrarradio y zonas industriales · sin punto fijo"
   }
  ]
 }
];
