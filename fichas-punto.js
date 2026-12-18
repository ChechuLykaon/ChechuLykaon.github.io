/* Ficha propia por elemento (regla de Chechu, 2026-12-18): coleccionables,
   animales, peces, vehículos, armas, equipo, actividades y progreso, punto
   por punto. Nombres solo donde constan en compendio/VOD/guía; el resto va
   numerado SIN DESCUBRIR / por probar, sin inventar nombres ni ubicaciones. */
(function(){
"use strict";
var DESC=window.DESCUBRIMIENTOS||[], VER=window.VERIFICADOR||[], TAX=window.TAXONOMIA||[];
function taxSub(grupo,id){var g=TAX.filter(function(x){return x.id===grupo})[0];return g?g.subs.filter(function(s){return s.id===id})[0]:null}
function verItems(id){var v=VER.filter(function(x){return x.id===id})[0];return v?v.items:[]}
/* Foto individual de celda del compendio por categoria (media/fichas/*.svg,
   recortadas sin UI de navegador ni descripcion derecha recortada). */
var IMG={col:"media/fichas/progreso-panel.svg",ani:"media/fichas/animales-oso-negro.svg",veh:"media/fichas/vehiculos-declasse-walton.svg",arm:"media/fichas/armas-pistola-01.svg",pro:"media/fichas/progreso-panel.svg"};
function ficha(grupo,nombre,total,n,opts){
 opts=opts||{};
 return {t:(opts.icono?opts.icono+" ":"")+nombre+" · "+n+"/"+total,
  grupo:grupo, estado:opts.estado||"por-probar",
  d:(opts.como||"Cómo: localizarlo en directo y registrarlo en el compendio; punto exacto por ubicar, sin inventar.")+
    " Recompensa: "+(opts.recompensa||"progreso del compendio y del 100 % según su categoría.")+
    " Estado: "+(opts.estado==="probado"?"✅ probado en mi partida.":"🧪 por probar / SIN DESCUBRIR hasta verlo en directo."),
  loc:"📍 "+(opts.zona||"Zona por ubicar en directo · sin punto fijo"),
  imagen:opts.imagen||IMG.pro, mapa:opts.mapa||undefined,
  busca:(grupo+" "+nombre+" punto por punto ficha "+n).toLowerCase()};
}
/* Serie numerada: nombres conocidos primero, resto SIN DESCUBRIR numerado.
   Los descubrimientos reales del mapa ocupan las primeras fichas. */
function serie(grupo,nombre,total,opts){
 opts=opts||{};var items=[],nombres=opts.nombres||[],desc=opts.desc||[];
 for(var i=1;i<=total;i++){
  var d=desc[i-1];
  if(d){items.push(ficha(grupo,d.titulo.replace(/^[^A-Za-zÁÉÍÓÚÑ0-9]+/,""),total,i,{icono:opts.icono,estado:d.estado==="conseguido"?"probado":"por-probar",
    como:"Cómo: "+(d.como||d.donde||"ver ficha del mapa."),recompensa:d.recompensa,zona:d.zona||d.donde,imagen:d.imagen,mapa:d.id}));continue;}
  var nom=nombres[i-1];
  items.push(ficha(grupo,nom?nom:"SIN DESCUBRIR — "+nombre,total,i,{icono:opts.icono,como:opts.como,recompensa:opts.recompensa,zona:opts.zona,imagen:opts.imagen}));
 }
 return items;
}
function descSub(sub){return DESC.filter(function(d){return d.sub===sub})}
function seccion(id,icono,titulo,intro,items){return{id:id,icono:icono,titulo:titulo,intro:intro,items:items,resumen:items.length+" fichas punto por punto"}}

/* ===== 2 · COLECCIONABLES punto por punto ===== */
var col=[];
(TAX.filter(function(g){return g.id==="coleccionables"})[0]||{subs:[]}).subs.forEach(function(s){
 var grupo=s.icono+" "+s.titulo+" · "+s.totalJuego;
 var subs=verItems(s.id).filter(function(it){return it.total&&it.total<s.totalJuego});
 if(subs.length&&subs.reduce(function(a,it){return a+it.total},0)===s.totalJuego){
  var desc=descSub(s.id),di=0;
  subs.forEach(function(it){
   var d=desc.slice(di,di+it.total);di+=it.total;
   col=col.concat(serie(grupo,it.nombre,it.total,{icono:s.icono,desc:d,imagen:IMG.col,
     como:"Cómo: recoger/registrar este punto de "+s.titulo+" ("+it.nombre+") en directo; ubicación exacta por ubicar."}));
  });
 }else{
  col=col.concat(serie(grupo,s.titulo,s.totalJuego,{icono:s.icono,desc:descSub(s.id),imagen:IMG.col,
    como:"Cómo: recoger/registrar este punto de "+s.titulo+" en directo; ubicación exacta por ubicar."}));
 }
});

/* ===== ANIMALES Y PECES punto por punto (255) ===== */
var FAUNA=[
 ["🦌 Caza","Caza",61,"Bosques del norte, pantanos, campo y cayos",["Caimán americano","Caimán americano albino","Caimán de anteojos","Caimán de anteojos albino","Cocodrilo americano","Oso negro","Ciervo de cola blanca","Pantera de Leonida","Jabalí","Zorro rojo","Lince","Coyote boreal","Mapache boreal","Nutria de río","Armadillo de nueve bandas","Ardilla gris","Mofeta moteada","Zarigüeya Gloriana","Conejo de cola de algodón","Conejo de pantano","Iguana verde","Iguana súper roja","Varano del Nilo","Coipú","Rata almizclera","Tortuga mordedora","Tortuga de caparazón blando","Pato moteado","Pavo silvestre de Leonida","Ganso de Canadá","Serpiente del maíz","Serpiente coral","Cascabel diamantina oriental","Mocasín de Leonida","Serpiente rey de Leonida","Sapo de caña","Tortuga de caja","Zorro gris","Lince de Leonida","Zorro negro (raro)","Iguana azul axántica (rara)","Zorro dorado (raro)","Tortuga de caja de la costa del golfo (rara)","Lince negro de Leonida (raro)","Pantera negra de Leonida (rara)","Pavo silvestre albino (raro)","Mapache boreal albino (raro)","Coyote boreal negro (raro)","Coyote boreal plateado (raro)","Ciervo de cola blanca picazo (raro)","Conejo de cola de algodón moteado (raro)","Jabalí moteado (raro)","Nutria de río albina (rara)"]],
 ["🐦 Aves","Aves",60,"Por todo Leonida; muchas en Mariana y Kelly",["Anhinga","Ibis blanco","Ibis brillante","Pelícano blanco","Pelícano pardo","Águila calva","Águila real","Buitre pavo","Buitre negro","Águila pescadora","Garza azul","Garceta grande","Espátula rosada","Cigüeña de madera","Grulla trompetera","Grulla blanca","Flamenco americano","Gallineta púrpura","Cormorán","Fragata","Charrán caspio","Gaviota arenque","Gaviota reidora","Correlimos","Chorlitejo","Andarríos","Cuervo","Pájaro carpintero de vientre rojo","Pájaro carpintero de cresta roja","Búho cornudo","Lechuza","Jilguero","Pinzón doméstico","Gorrión","Petirrojo","Carbonero","Arrendajo azul","Arrendajo matorralero","Cardenal","Oropéndola","Cotorra monje","Loro de corona roja","Guacamayo azul-amarillo","Guacamayo escarlata","Cacatúa de cresta amarilla","Pavo real","Gallina Cubalaya","Gallina Leghorn","Pato Pekín","Colimbo","Alcatraz","Halcón peregrino","Gavilán de hombros rojos","Gavilán de cola roja","Caracara","Paloma bravía"]],
 ["🎣 Peces","Peces",35,"Mar, ríos y lagos; se registran pescándolos",["Anguila americana","Morena verde","Paguala","Caballa española","Sábalo","Sardina de hilo","Tambor negro","Mero negro","Mero tigre","Mojarra","Ronco","Pez caramelo","Pez salado","Bagre de canal","Cobia","Róbalo","Barracuda","Jurel","Pez cerdo","Pez chupador de lago","Lubina de boca grande","Lubina rayada atlántica","Pez lagarto de Leonida","Porgy","Mahi-mahi","Pargo rojo del norte","Pargo cola amarilla","Palometa","Pez león","Pez sol","Lucio de aleta roja","Lubina de roca","Pez loro","Atún de aleta amarilla","Pez perro"]],
 ["🐶 Perros y gatos","Perros y gatos",34,"Pueblos y ciudades, cerca de las casas",["Border Collie","Foxhound","Pit bull","Pastor australiano","Pastor alemán","Malinois","Bóxer","Catahoula","Chihuahua","Dóberman","Bulldog francés","Labrador","Caniche estándar","Rottweiler","Yorkshire","Maltés","Bullworth","Gloriana","Gato americano de pelo corto","Gato balinés","Gato bengalí","Gato bombay","Gato calicó","Gato persa","Gato ragdoll","Gato azul ruso","Gato atigrado"]],
 ["🦎 Reptiles y anfibios","Reptiles y anfibios",6,"Cerca del agua",["Rana toro","Rana arborícola verde","Rana leopardo del sur","Sapo del sur","Tortuga de tierra gopher","Tortuga verde"]],
 ["🐴 Mamíferos","Mamíferos",18,"Granjas, zoos y mar",["Cabra alpina","Caballo cuarto de milla","Cerdo Yorkshire","Oveja de la costa del golfo","Vaca Holstein","Ratón doméstico","Rata parda","Murciélago","Tigre de Bengala","Chimpancé","Macaco rhesus","Capuchino","Delfín mular","Delfín común","Manatí de Leonida","Orca","Ballena jorobada","Cachalote"]],
 ["🦈 Acuáticos","Acuáticos",18,"Sobre todo mar; bucea o nada",["Atún rojo","Mero goliat","Pez vela","Raya atlántica","Raya moteada","Mantarraya gigante","Tiburón toro","Tiburón punta negra","Tiburón martillo","Tiburón nodriza","Tiburón tigre","Cangrejo terrestre azul","Cangrejo de piedra de Leonida","Koi","Pez espada","Medusa luna","Carabela portuguesa","Damisela cola amarilla"]],
 ["✨ Llamativos y otros","Llamativos y otros",23,"Variantes especiales; varias por ubicar",["Cocodrilo mutado de Grassrivers","Gaviota mutada de Grassrivers","Pelícano mutado de Grassrivers","Pato mutado de Grassrivers","Pitón birmana","Karkinos","Dodo","Oso polar"]]
];
var ani=[];
/* Perros y gatos desglosados por raza (Chechu, 2026-12-18): 18 razas de
   perro y 12 de gato nombradas en guía/compendio; 4 SIN DESCUBRIR. */
var RAZAS_PERRO=["Border Collie","Foxhound","Pit bull","Pastor australiano","Pastor alemán","Malinois","Bóxer","Catahoula","Chihuahua","Dóberman","Bulldog francés","Labrador","Caniche estándar","Rottweiler","Yorkshire","Maltés","Bullworth","Gloriana"];
var RAZAS_GATO=["Gato americano de pelo corto","Gato balinés","Gato bengalí","Gato bombay","Gato calicó","Gato persa","Gato ragdoll","Gato azul ruso","Gato atigrado","Gato negro","Gato naranja","Gato carey"];
var GATOS_VISTOS={"Gato calicó":1,"Gato atigrado":1,"Gato negro":1,"Gato naranja":1,"Gato carey":1};
function fichasRazas(){
 var items=[],n=0,zona="Pueblos y ciudades, cerca de las casas";
 var bc=DESC.filter(function(d){return d.id==="perro-border-collie-paseo"})[0];
 RAZAS_PERRO.forEach(function(r){n++;
  if(r==="Border Collie"&&bc){items.push(ficha("🐶 Perros y gatos · Razas de perro","Raza de perro: "+r,34,n,{icono:"🐶",estado:"probado",
   como:"Cómo: "+bc.como+" En mi partida: perros y gatos 20/34 ✅; esta raza está identificada en directo.",
   recompensa:bc.recompensa,zona:bc.zona||bc.donde,imagen:bc.imagen,mapa:bc.id}));return;}
  items.push(ficha("🐶 Perros y gatos · Razas de perro","Raza de perro: "+r,34,n,{icono:"🐶",imagen:IMG.ani,zona:zona,
   como:"Cómo: localizar un "+r+" e interactuar con él para registrar la raza. Zona: "+zona+". En mi partida van 20/34 perros y gatos, pero esta raza aún no está identificada individualmente en directo.",
   recompensa:"registro de la raza en el compendio; 100 de 255 especies para el 100 %."}));});
 RAZAS_GATO.forEach(function(r){n++;var visto=!!GATOS_VISTOS[r];
  items.push(ficha("🐱 Perros y gatos · Razas de gato","Raza de gato: "+r,34,n,{icono:"🐱",imagen:IMG.ani,zona:zona,
   estado:visto?"probado":"por-probar",
   como:"Cómo: localizar un "+r.toLowerCase()+" e interactuar con él para registrar la raza. Zona: "+zona+"."+(visto?" En mi partida: encontrado en el compendio ✅ (perros y gatos 20/34).":" En mi partida van 20/34 perros y gatos, pero esta raza aún no está identificada individualmente en directo."),
   recompensa:"registro de la raza en el compendio; 100 de 255 especies para el 100 %."}));});
 while(n<34){n++;
  items.push(ficha("🐾 Perros y gatos · Raza por confirmar","SIN DESCUBRIR — raza de perro o gato por confirmar",34,n,{icono:"🐾",imagen:IMG.ani,zona:zona,
   como:"Cómo: raza aún no leída en el compendio ni vista en directo; no se inventa el nombre. Se registrará interactuando con el animal. Zona: "+zona+".",
   recompensa:"registro de la raza en el compendio; 100 de 255 especies para el 100 %."}));}
 return items;
}
FAUNA.forEach(function(f){
 if(f[1]==="Perros y gatos"){ani=ani.concat(fichasRazas());return;}
 ani=ani.concat(serie(f[0]+" · "+f[2],f[1],f[2],{nombres:f[4],imagen:IMG.ani,zona:f[3],
  como:"Cómo: estudiarlo con prismáticos o mira sin matarlo (peces: pescándolo). Zona de la clase: "+f[3]+".",
  recompensa:"registro en el compendio; 100 de 255 para el 100 %."}));
});

/* Ficha leída en el stream COMPENDIO 34:38-39:38: caimán albino
   encontrado en mi partida (también en estadísticas). */
(function(){var it=ani[1];if(!it)return;it.estado="probado";
 it.imagen="media/fichas/animales-caiman-cabeza-clara.svg";
 it.d="📸 Ficha del compendio (stream 34:38-39:38): CAIMÁN AMERICANO ALBINO leído y confirmado en pantalla, encontrado en mi partida ✅. "+it.d.replace("🧪 por probar / SIN DESCUBRIR hasta verlo en directo.","✅ probado en mi partida.");
 it.busca=(it.busca+" compendio caiman americano albino encontrado").toLowerCase();})();

/* Fichas leídas en el stream COMPENDIO 39:38-45:00: cascabel diamantina
   oriental (caza) y pez perro (pesca, también en estadísticas). */
(function(){var c=ani[32];if(c){c.estado="probado";
 c.d="📸 Ficha del compendio (stream 39:38-45:00): CASCABEL DIAMANTINA ORIENTAL leída y confirmada en pantalla, encontrada en mi partida ✅. "+c.d.replace("🧪 por probar / SIN DESCUBRIR hasta verlo en directo.","✅ probado en mi partida.");
 c.busca=(c.busca+" compendio cascabel diamantina oriental serpiente encontrada").toLowerCase();}
 var pp=ani[155];if(pp){pp.estado="probado";
 pp.d="📸 Ficha del compendio (stream 39:38-45:00): PEZ PERRO leído y confirmado en pantalla, encontrado en mi partida ✅ (punto de pesca en Mariana County). "+pp.d.replace("🧪 por probar / SIN DESCUBRIR hasta verlo en directo.","✅ probado en mi partida.");
 pp.busca=(pp.busca+" compendio pez perro hogfish mariana encontrado").toLowerCase();}})();

/* Fichas leídas en el stream COMPENDIO 45:00-49:14: perca americana
   (pesca; en la lista previa figuraba como pez sol), ganado bovino
   Holstein (mamíferos) y rana toro americana (reptiles y anfibios). */
(function(){var datos=[[150,"PERCA AMERICANA","Perca americana","pez sol perca americana pesca"],
 [200,"GANADO BOVINO HOLSTEIN","Ganado bovino Holstein","vaca holstein ganado bovino granja"],
 [190,"RANA TORO AMERICANA","Rana toro americana","rana toro americana anfibio"]];
 datos.forEach(function(p){var it=ani[p[0]];if(!it)return;it.estado="probado";
  it.t=it.t.replace(/^[^·]+·/,p[2]+" ·");
  it.d="📸 Ficha del compendio (stream 45:00-49:14): "+p[1]+" confirmado en pantalla, en mi partida ✅. "+it.d.replace("🧪 por probar / SIN DESCUBRIR hasta verlo en directo.","✅ probado en mi partida.");
  it.busca=(it.busca+" compendio "+p[3]+" encontrado").toLowerCase();});})();

/* Fichas leídas en el stream COMPENDIO 49:14-54:18 (captura pantalla
   completa): Gertrudis (llamativos), tesoros de Kenton Nuestra Señora
   del Ocio y de la Ética Laxa con su Cuchara ceremonial, y cromo
   Vice City Flamingos de Jude Flores. Confirmadas en pantalla ✅. */
(function(){
 function marcar(it,nombre,extra){if(!it)return;it.estado="probado";
  it.t=it.t.replace(/SIN DESCUBRIR — [^·]+/,nombre+" ");
  it.d="📸 Ficha del compendio (stream 49:14-54:18): "+nombre.toUpperCase()+" confirmado en pantalla, en mi partida ✅. "+(extra||"")+
   it.d.replace("🧪 por probar / SIN DESCUBRIR hasta verlo en directo.","✅ probado en mi partida.");
  it.busca=(it.busca+" compendio "+nombre+" encontrado").toLowerCase();}
 /* Gertrudis: primera ficha SIN DESCUBRIR de llamativos y otros */
 var g=ani.filter(function(it){return /Llamativos/.test(it.grupo)&&/SIN DESCUBRIR/.test(it.t)})[0];
 marcar(g,"Gertrudis");
 /* Kenton: primeras fichas SIN DESCUBRIR del grupo Tesoros de Kenton */
 var kenton=col.filter(function(it){return /Tesoros de Kenton/.test(it.grupo)&&/SIN DESCUBRIR/.test(it.t)});
 marcar(kenton[0],"Nuestra Señora del Ocio","Conjunto de tesoros de Kenton completado en mi partida (45/45). ");
 marcar(kenton[1],"Nuestra Señora de la Ética Laxa — Cuchara ceremonial","Conjunto de tesoros de Kenton completado en mi partida (45/45); pieza leída: Cuchara ceremonial. ");
 /* Cromo Vice City Flamingos: primera ficha del set */
 var flam=col.filter(function(it){return /SIN DESCUBRIR — Vice City Flamingos/.test(it.t)})[0];
 marcar(flam,"Vice City Flamingos — Jude Flores","Cromo del set Vice City Flamingos (24) leído en el compendio. ");
})();

/* Fichas leídas en el stream COMPENDIO 54:18-1:01:48 (captura pantalla
   completa): cromo Anthony Herndon, Bailarinas del Jack of Hearts 4/36
   y set Universo ED Comics. Confirmadas en pantalla ✅. */
(function(){
 function marcar(it,nombre,extra){if(!it)return;it.estado="probado";
  it.t=it.t.replace(/SIN DESCUBRIR — [^·]+/,nombre+" ");
  it.d="📸 Ficha del compendio (stream 54:18-1:01:48): "+nombre.toUpperCase()+" confirmado en pantalla, en mi partida ✅. "+(extra||"")+
   it.d.replace("🧪 por probar / SIN DESCUBRIR hasta verlo en directo.","✅ probado en mi partida.");
  it.busca=(it.busca+" compendio "+nombre+" encontrado").toLowerCase();}
 /* Anthony Herndon: siguiente ficha SIN DESCUBRIR de Vice City Flamingos */
 var flam=col.filter(function(it){return /SIN DESCUBRIR — Vice City Flamingos/.test(it.t)})[0];
 marcar(flam,"Vice City Flamingos — Anthony Herndon","Cromo del set Vice City Flamingos (24) leído en el compendio. ");
 /* Bailarinas del Jack of Hearts: 4/36 en mi partida */
 var jack=col.filter(function(it){return /SIN DESCUBRIR — Bailarinas del Jack of Hearts/.test(it.t)}).slice(0,4);
 jack.forEach(function(it,i){marcar(it,"Bailarinas del Jack of Hearts — cromo "+(i+1)+"/36","Set Bailarinas del Jack of Hearts: 4/36 en mi partida; nombre de esta bailarina por leer en el compendio. ");});
 /* Universo ED Comics: set leído en el compendio */
 var ed=col.filter(function(it){return /SIN DESCUBRIR — Universo ED Comics/.test(it.t)})[0];
 marcar(ed,"Universo ED Comics — set descubierto","Set Universo ED Comics (36) leído en el compendio; cromos individuales por leer uno a uno. ");
})();

/* ===== VEHÍCULOS punto por punto (compendio 558) ===== */
/* Bloques compendio 4:04-9:58, 9:58-12:38, 12:38-15:28, 15:28-18:28, 18:28-20:58 y 20:58-24:08 (capturas pantalla completa):
   Cupés, Bólidos, Todoterrenos, Camionetas, Sedanes y Deportivos leídos.
   Todoterrenos: total de clase aún no leído, sus nombres van en el resto
   sin inventar total. */
var VEH=[["Superdeportivos",9,["GROTTI CHEETAH (1995)","PEGASSI INFERNUS (1996)","GRANFORMA ZORRUSSO","GROTTI ITALI RSX","PEGASSI TEMPESTA","PEGASSI VITELLO","PICCIA FURIA","PROGEN EMERUS","TRUFFADE THRAX"]],
 ["Deportivos",13,["DECLASSE MAMBA GT (1964)","ÜBERMACHT SENTINEL (1985)","PFISTER COMET (1988)","BENEFACTOR SCHAFTER V12","BRAVADO BANSHEE","EMPEROR SULTAN","GROTTI CARBONIZZARE","INVETERO COQUETTE","INVETERO COQUETTE D10","PFISTER COMET S2","PFISTER GROWLER","PFISTER NEON","COCHE DE KIT REYNOLDS"]],
 ["Cupés",18,["VAPID HUSTLER (1932)","IMPONTE RUINER (1982)","DINKA BLISTA (1985)","KARIN FUTO (1985)","ANNIS ELEGY (1990)","WILLARD LASSO (1990)","DUNDREARY ARCTURUS (1993)","MAIBATSU PENUMBRA FF (1997)","ASCOT PARAGON","BENEFACTOR SCHUTZEN","BUCKINGHAM WINDSOR DROP","DECLASSE AKANE","EMPEROR VECTRE","FATHOM FR36","MAIBATSU PENUMBRA","OBEY 8F DRAFTER","ÜBERMACHT APOC","ÜBERMACHT CYPHER"]],
 ["Bólidos",26,["ALBANY HERMES (1950)","DECLASSE BOBCAT 500 (1955)","VAPID STANIER (1955)","VAPID SLAMVAN (1956)","ALBANY DEVANITY (1959)","INVETERO COQUETTE (1964)","ALBANY BUCCANEER (1965)","DUNDREARY CHINO (1965)","VAPID DOMINATOR (1965)","DECLASSE YOSEMITE (1967)","SIRIUS TRANSGRESSOR (1967)","CLASSIQUE STALLION (1968)","BRAVADO GAUNTLET PERSONALIZADO (1969)","VAPID GANADO (1970)","DECLASSE PICADOR (1972)","DECLASSE TULIP (1972)","SCHYSTER DEVIANT (1972)","DECLASSE VAMOS (1974)","ALBANY MANANA (1977)","IMPONTE PHOENIX (1977)","DECLASSE TULIP M-100 (1978)","BRAVADO GAUNTLET HELLFIRE","DECLASSE VIGERO ZX DESCAPOTABLE","VAPID DOMINATOR","VAPID DOMINATOR ASP","VAPID DOMINATOR GT"]],
 ["Camionetas",17,["VAPID RECLAIMER (1970)","DECLASSE WALTON (1981)","DECLASSE BOBCAT XL (1984)","KARIN REBEL (1984)","DECLASSE RANCHER (1986)","BRAVADO BISON 900 (1995)","BRAVADO BISON","BRAVADO BISON 1800","BRAVADO BISON 3800","DECLASSE YOSEMITE 1500","KARIN CONTENDER","VAPID CARACARA 4X4","CAMIONETA VAPID MONTAGNE","VAPID RECLAIMER","VAPID RIATA","VAPID SANDKING XL","VAPID SANDKING XT"]],
 ["Sedanes",29,["SIRIUS SUNGRAZER (1961)","DECLASSE PARKLAND (1971)","DECLASSE IMPALER (1980)","ALBANY EMPEROR (1985)","SCHYSTER WOODLAND (1985)","WILLARD GROUSE (1992)","DECLASSE IMPALER SZ (1995)","KARIN FEROCI (1998)","VAPID STANIER (1998)","BRAVADO BUFFALO (2007)","BRAVADO BUFFALO (2019)","DECLASSE IMPALER (2020)","ALBANY PRIMO","ALBANY V-STR","BENEFACTOR SCHAFTER S","BF GRETA","BRAVADO BOGAN","COIL RAIDEN","DINKA CHAVOS XS","DINKA SUGOI","KARIN ASTEROPE GZ","KARIN INTRUDER","OBEY ANIMUS","OBEY TAILGATER S","OCELOT JUGULAR","SCHYSTER PMP 700","VAPID LOWLINE","VAPID STANIER G2","WILLARD TRANSIENT"]],
 ["SUV",23,["VAPID RIATA (1970)","CANIS CRAWLER (1982)","ANNIS HELLION (1995)","ALBANY CAVALCADE XL","BENEFACTOR DUBSTA","BENEFACTOR XLS","BRAVADO DORADO","BRAVADO GRESLEY XT","BUCKINGHAM JUBILEE","CANIS KAMACHO","CANIS MESA","DECLASSE GRANGER","DECLASSE GRANGER 3600LX","DUNDREARY LANDSTALKER XL","GALLIVANTER BALLER","GALLIVANTER BALLER ST-D","KARIN ALLANDER","PEGASSI TOROS","PFISTER ASTRON","VAPID ALEUTIAN","VAPID MONTAGNE","VAPID MONTAGNE XL","ÜBERMACHT REBLA GTS"]],
 ["Todoterrenos",8,["VAPID DOMINATOR BUGGY (1967)","BF INJECTION (1973)","BF BANDITO (1977)","BRAVADO SWAMP BLASTER","HVY WASTELANDER","MER-CAN BLAST","MER-CAN OUTLAW","VAPID MARSHALL"]],
 ["Furgonetas",14,["BRAVADO YOUGA (1974)","OSPREY JOURNEY (1978)","BRAVADO YOUGA XL (1979)","WILLARD MOOCHER (1983)","WILLARD TROTTER (1995)","DECLASSE BURRITO (1998)","BENEFACTOR SPRITZ","BRAVADO SOJOURN","BRUTE BOXVILLE","KARIN VIVANITE","VAPID RUMPO","VAPID SHIFTER","VAPID SHUTTLE","VAPID SPEEDO"]],
 ["Motos y otros",29,["WALTER LOMBIKE","DINKA VERUS"]],["De servicio · Camiones",6,["JOBUILT MB2-10","INTERSTATE YANKEE (1980)"]],["De servicio · Emergencias",7,["AMBULANCIA DECLASSE"]],
 ["De servicio · Transporte",6,["TAXI ACUÁTICO HULLS"]],["Barro",6,["DOMINATOR BUGGY (1967) DE WYMAN"]],["Monísimos",16,[]]];
var veh=[],vehTotal=0;
VEH.forEach(function(v){vehTotal+=v[1];
 veh=veh.concat(serie("🚗 "+v[0]+" · "+v[1],v[0],v[1],{nombres:v[2],imagen:IMG.veh,
  como:"Cómo: localizarlo, conducirlo/registrarlo en el compendio; ubicación exacta por ubicar."}));});
veh=veh.concat(serie("🚗 Otras clases del compendio · "+(558-vehTotal),"Otras clases por confirmar",558-vehTotal,{imagen:IMG.veh,
 nombres:["SEASHARK HYDROBLAST · Embarcaciones","CALDER YAKURUNA · Embarcaciones","MARSHALL VENENOSO","CARACARA CONTRABANDISTA"],
 como:"Cómo: clase exacta por confirmar en el compendio en directo; no se inventa el nombre."}));

/* ===== ARMAS Y VARIANTES punto por punto ===== */
var arm=[];
arm=arm.concat(serie("🔫 Armas · 53","Armas",53,{imagen:IMG.arm,nombres:["SCORPIO NIPPER DEL CALIBRE 38", "GIRARDI ES9", "KLOSE K17", "DUKE 1922", "GIRARDI ES18", "KLOSE K17 MCD", "SCHLAMM DRX", "FAIRVIEW KALINGA 50", "WORTHAM WCR1", "HAWK & LITTLE 38", "DUKE MUSTANG 357", "SCORPIO AKULUS", "WORTHAM W-10", "ZHANG WU TYPE 9", "BZI VATRA", "DEEVER TECH DSG", "SCHLAMM DW-9", "VOM FEUER VF5", "VOM FEUER VF5C", "ADB PD-90", "FORTUNE & SON MORELAND 850", "FORTUNE & SON GORSE 425", "SHREWSBURY DRIFTER", "SHREWSBURY HOBO", "MASON & KEEN LONGSHOT", "MASON & KEEN SHORTSTRAW", "GIRARDI AZ1200", "GIRARDI VERRO", "GIRARDI SUPER400", "KOZLOV KVGA-12", "GOODWIN COMSHOT 12", "KOZLOV KZ-59", "DUKE 556", "KOZLOV HIND", "HILLINGER HEATHEN", "ADB FRA", "VOM FEUER VF-G1", "WORTHAM W-22", "HAWK & LITTLE MEDIATOR", "WORTHAM W-14", "HILLINGER M306 TMR", "HILLINGER M306", "FORTUNE & SON LAIRD 350", "SHREWSBURY SM-69", "SHREWSBURY SMS-01", "FAIRVIEW FF-SR", "FAIRVIEW FF-50", "AMETRALLADORA LIGERA 6 GOODWIN", "ADB M350", "HILLINGER BOOMER", "DEEVER TECH GLR40", "HAUNERS H-AT"],como:"Cómo: estándar de armería (Ammu-Nation) o en el mundo; clase: pistolas, revólveres, subfusiles, escopetas, fusiles de asalto/caza/tácticos/francotirador, ametralladoras y lanzadores. Ubicación/precio exactos por probar en directo."}));
arm=arm.concat(serie("🥊 Cuerpo a cuerpo · 9","Cuerpo a cuerpo",9,{imagen:IMG.arm,nombres:["BATE CRACOSAURIO", "CUCHILLO DE DONNIE", "CUCHILLO DE EXPLORADOR", "CUCHILLO DE BUCEO", "CUCHILLO DE COMBATE DE SOLDADO", "CUCHILLO TALLALOKO"],como:"Cómo: conseguirla/registrarla en el mundo; ubicación exacta por ubicar."}));
arm=arm.concat(serie("⭐ Variantes legendarias · 130","Variantes legendarias",130,{imagen:IMG.arm,nombres:["NIPPER 38 ASESINA", "NIPPER 38 MAHI-MAHI", "NIPPER 38 DE TURNT", "NIPPER 38 ZODIAC", "ES9 MEDIO KILÓMETRO", "ES9 SAND STORM", "K17 NITE RAPTOR", "K17 DE LOS PTT YOUNGIN$", "K17 DE LOS SAN4SAN", "1922 DEADRINGER", "1922 DE MARTHA", "1922 MONEY BAG", "1922 DE RUSSO", "1922 PLATA", "ES18 GUARDIA", "K17 MCD DE COLOCADOS", "DRX ALFA ERRANTE", "DRX DEL PATRIARCA", "KALINGA 50 BLACK EAGLE", "KALINGA 50 DE CONVICTO", "WCR1 DE IRON & OAK", "CARGO H&L 38", "H&L 38 DE DONNIE", "JACK SHEEPE H&L 38", "H&L 38 DE LYLE", "H&L 38 RIDE FREE", "MUSTANG 357 DE APALANQUE", "MUSTANG 357 HONKY TONK", "AKULUS DE LOS KINGFISHERS", "AKULUS SEÑUELO DEL PANTANO", "W-10 CROMO", "W-10 LITTLE FRIEND", "W-10 MONEYMAKER", "TYPE 9 DE LOS CONSPIRADORES", "TYPE 9 DE LA MARABUNTA GRANDE", "TYPE 9 ATARDECER DE NEÓN", "VATRA CHRONIC", "VATRA TRAICIONERO", "VATRA DE KOLT & ASSOCIATES", "VATRA SPANGLED", "DSG ERIS FRESH", "DSG PEQUEÑO PERO MATÓN", "DW-9 DESLUMBRANTE", "VF5 CRABSHACK", "VF5 DE LOS GUARDIA BROTHERS", "VF5C PELEÓN", "MORELAND 850 DE LA BOLERA", "MORELAND 850 DE OBSERVACIÓN", "GORSE 425 CONTUNDENTE", "GORSE 425 DE LOS SAN4SAN", "GORSE 425 CONTRABANDISTA", "DRIFTER NOCTÁMBULA", "DRIFTER SUCIA", "HOBO DE EXTRANJIS", "MARABUNTA GRANDE HOBO", "LONGSHOT DE WOODHATCH", "SHORTSTRAW DE LOS FINAL CHAPTER", "AZ1200 NITEPOWER", "VERRO PUÑO", "SUPER400 MATONA", "SUPER400 HOSTIL", "KVGA-12 DE LOS FINAL CHAPTER", "COMSHOT 12 HELLSPAWN", "COMSHOT 12 DESEMPACADA", "KZ-59 DE MULA", "KZ-59 DE LA POLILLA NEGRA", "KZ-59 DE LA MARABUNTA GRANDE", "KZ-59 NIGHTMARE", "KZ-59 DE LOS SAN4SAN", "556 CHATARRA", "556 CUCARACHA EXTREMA", "556 DE LA GUERRA FRÍA", "556 GRX", "556 DE KOLT & ASSOCIATES", "556 BARRAS Y ESTRELLAS", "HIND LITTLE CUBA", "HEATHEN DE PEZ GORDO", "HEATHEN VICE CITY", "FRA DE LOS GUARDIA BROTHERS", "LA POLILLA NEGRA VF-G1", "W-22 DE LOS KINGFISHERS", "W-22 DE PALETO", "MEDIATOR MUSGOSO", "W-14 SHACK ATTACK", "M306 TMR BLACK EAGLE", "LAIRD 350 SUPERPEZ", "LAIRD 350 DE CAZADOR", "LAIRD 350 DE LOS KINGFISHERS", "LAIRD 350 DE GEMELO", "SM-69 DE CAZADOR CRUEL", "SM-69 DEL FIB", "SM-69 CORTAFUEGOS", "SMS-01 DE FRIKI DE LAS ARMAS", "SMS-01 DE LA IAA", "FF-SR DE ASUNTOS INTERNOS", "LMG 6 DE MERCENARIO"],como:"Cómo: variante única por localizar (maleteros, cajas fuertes, enclaves remotos y operaciones); en mi partida 16/130. Nombre 🧪 por probar hasta leerlo en el compendio."}));
/* nombres muestreados en posiciones leídas del compendio */
function renombrar(items,idx,nombre){if(items[idx])items[idx].t=items[idx].t.replace(/SIN DESCUBRIR — [^·]+/,nombre+" ")}
renombrar(arm,18,"BZI VATRA");renombrar(arm,52,"HAWK & LITTLE MORGAN");
renombrar(arm,53+8,"NAVAJA AUTOMÁTICA");renombrar(arm,53+9+127,"ES9 DE DUVAL");
/* Fichas leídas en el stream COMPENDIO 30:08-34:38 (captura pantalla
   completa, foto recortada sin UI): nombre confirmado en compendio. */
[[0,"SCORPIO NIPPER DEL CALIBRE 38"],[2,"KLOSE K17"],[38,"HAWK & LITTLE MEDIATOR"],[52,"HAWK & LITTLE MORGAN"]].forEach(function(p){
 var it=arm[p[0]];if(!it)return;
 it.d="📸 Ficha del compendio (stream 30:08-34:38): "+p[1]+" leída y confirmada en pantalla. "+it.d;
 it.busca=(it.busca+" compendio "+p[1]).toLowerCase();
});

/* Ficha leída en el stream COMPENDIO 34:38-39:38 (variante 61/130). */
(function(){var it=arm[53+9+60];if(!it)return;
 it.d="📸 Ficha del compendio (stream 34:38-39:38): SUPER400 HOSTIL leída y confirmada en pantalla. "+it.d;
 it.busca=(it.busca+" compendio super400 hostil").toLowerCase();})();

/* ===== EQUIPO (total no enseñado en la grabación) ===== */
var equi=[{t:"🎒 Equipo · total por confirmar en el compendio",grupo:"🎒 Equipo",estado:"por-probar",
 d:"Cómo: la grabación del compendio salta Equipo, así que ni el total ni los nombres constan: no se inventan. En cuanto Chechu lo enseñe despacio, cada pieza tendrá aquí su ficha numerada. Recompensa: registro del compendio. Estado: 🧪 por probar.",
 loc:"📍 Por ubicar · apartado no enseñado",imagen:IMG.pro,busca:"equipo compendio total por confirmar"}];

/* ===== ACTIVIDADES punto por punto ===== */
var act=[],ACT=[["pesca","🎣 Zonas de pesca"],["caza","🦌 Caza"],["golf","⛳ Golf"],["canastas","🏀 Canastas"],["billar","🎱 Billar"],
 ["carreras","🏁 Carreras"],["campos-tiro","🎯 Campos de tiro"],["recreativas","🕹️ Recreativas"],["drones","🛸 Drones Top Fun"],
 ["gimnasios","🏋️ Gimnasios"],["discotecas","🪩 Discotecas"],["meditacion","🧘 Meditación"],["saltos-acrobaticos","🚀 Saltos acrobáticos"],
 ["acrobacias-aereas","✈️ Acrobacias aéreas"],["saltos-base","🪂 Saltos BASE"]];
ACT.forEach(function(a){var s=taxSub("otros",a[0]);if(!s||!s.totalJuego)return;
 act=act.concat(serie(a[1]+" · "+s.totalJuego,s.titulo,s.totalJuego,{desc:descSub(a[0]),
  como:"Cómo: completar esta actividad en directo; ubicación exacta por ubicar."}));});

/* Fichas leídas en el stream COMPENDIO 1:07:54-1:14:56 (captura pantalla
   completa): Animalotes y Club del Barro Thrillbilly (carreras),
   Galería de la villa Griffin (tiro) y Pesca con lubina rayada
   atlántica de 3,03 kg (especies 9/35, capturados 20, perdidos 9). */
(function(){
 function nota(items,re,texto,extra){items.forEach(function(it){if(!re.test(it.t+" "+it.grupo))return;
  if(it.d.indexOf("1:07:54-1:14:56")>-1)return;
  it.d="📸 Ficha del compendio (stream 1:07:54-1:14:56): "+texto+" "+it.d;
  it.busca=(it.busca+" compendio "+(extra||"")).toLowerCase();});}
 nota(act,/Animalotes/i,"ANIMALOTES leído y confirmado en pantalla en el apartado de actividades/carreras.","animalotes carreras");
 nota(act,/Thrillbilly/i,"CLUB DEL BARRO THRILLBILLY leído y confirmado en pantalla; en mi partida, club visitado y una carrera de barro terminada 2º.","club barro thrillbilly carreras");
 nota(act,/Galería de la villa Griffin|Campos de tiro/i,"GALERÍA DE LA VILLA GRIFFIN leída y confirmada en pantalla (galerías de tiro Griffin, Balsero).","galeria villa griffin tiro balsero");
 var lub=ani.filter(function(it){return /Lubina rayada/.test(it.t)})[0];
 if(lub){lub.estado="probado";
  lub.d="📸 Ficha del compendio (stream 1:07:54-1:14:56): PESCA confirmada en pantalla — especies 9/35, capturados 20, perdidos 9; mayor captura: LUBINA RAYADA ATLÁNTICA de 3,03 kg ✅. "+lub.d.replace("🧪 por probar / SIN DESCUBRIR hasta verlo en directo.","✅ probado en mi partida.");
  lub.busca=(lub.busca+" compendio pesca lubina rayada atlantica 3,03 kg encontrado").toLowerCase();}
 nota(act,/Zonas de pesca|Pesca/i,"PESCA confirmada en pantalla: especies 9/35, capturados 20, perdidos 9; mayor captura lubina rayada atlántica de 3,03 kg.","pesca lubina rayada");
})();

/* ===== PROGRESO punto por punto ===== */
var pro=[];
pro=pro.concat(serie("🏅 Desafíos · 80","Desafíos",80,{como:"Cómo: completar el desafío (10 por subcategoría: combate, crimen, exploración, aptitud, tiendas, deportes, supervivencia, vehículos)."}));
pro=pro.concat(serie("💎 Estilos y cosméticos · 79","Estilos",79,{}));
pro=pro.concat(serie("🤝 Contactos · 10","Contactos",10,{nombres:["BRET VOGEL"]}));
pro=pro.concat(serie("👥 Bandas · 9","Bandas",9,{nombres:["FINAL CHAPTER"]}));
pro=pro.concat(serie("🏪 Atracos · 11","Atracos",11,{nombres:["MINISÚPERS"]}));
renombrar(pro,80+79+10+9+2,"RESTAURANTES DE COMIDA RÁPIDA");
pro=pro.concat(serie("🎬 Misiones principales · 91","Misiones",91,{como:"Cómo: avanzar la historia (prólogo + 5 capítulos); sin spoilers en esta ficha."}));
pro=pro.concat(serie("🎬 Misiones opcionales · 20","Misiones opcionales",20,{como:"⚠️ SPOILER de historia al abrir la ficha. Cómo: se desbloquean junto a misiones principales de su capítulo (cap. 1: 9, cap. 2: 6, cap. 3: 1, cap. 4: 4) 🧪 por probar; en mi partida historia 45,5 %."}));
pro=pro.concat(serie("⏳ Misiones perdibles · 6","Misiones perdibles",6,{nombres:["CONSIGUE EL RON DE SHIRLEY (CAP. 1)", "ROBA LA SCOOTER (CAP. 1)", "MEDITATE WITH LUCIA (CAP. 1)", "¡TOCA LA CAMPANA! (CAP. 1)", "COMPITE CONTRA YAGO (CAP. 3)", "RECOGE A SHAYNA (CAP. 3)"],como:"⚠️ SPOILER: solo jugable en su capítulo; si la historia avanza, se pierde. Cómo/dónde/recompensa 🧪 por probar."}));
pro=pro.concat(serie("👽 Strangers and Freaks · 63","Strangers and Freaks",63,{nombres:["Dr. Merle · misión 1/1", "Freddie · misión 1/1", "Kenton · misión 1/2", "Kenton · misión 2/2", "Kirk · misión 1/3", "Kirk · misión 2/3", "Kirk · misión 3/3", "Alvan West · misión 1/2", "Alvan West · misión 2/2", "Bret Vogel · misión 1/2", "Bret Vogel · misión 2/2", "Kyle · misión 1/3", "Kyle · misión 2/3", "Kyle · misión 3/3", "Moses · misión 1/2", "Moses · misión 2/2", "Sol Escarlata · misión 1/1", "Andy · misión 1/5", "Andy · misión 2/5", "Andy · misión 3/5", "Andy · misión 4/5", "Andy · misión 5/5", "Billy · misión 1/3", "Billy · misión 2/3", "Billy · misión 3/3", "Dunk · misión 1/1", "Jose Bermudez · misión 1/2", "Jose Bermudez · misión 2/2", "Noah · misión 1/1", "Papa Audacity · misión 1/6", "Papa Audacity · misión 2/6", "Papa Audacity · misión 3/6", "Papa Audacity · misión 4/6", "Papa Audacity · misión 5/6", "Papa Audacity · misión 6/6", "Randy · misión 1/5", "Randy · misión 2/5", "Randy · misión 3/5", "Randy · misión 4/5", "Randy · misión 5/5", "Rosebud · misión 1/1", "Tyler · misión 1/1", "Tyrone · misión 1/2", "Tyrone · misión 2/2", "Yago · misión 1/3", "Yago · misión 2/3", "Yago · misión 3/3", "Yasmani · misión 1/4", "Yasmani · misión 2/4", "Yasmani · misión 3/4", "Yasmani · misión 4/4", "Yvonne · misión 1/1", "Pete el piloto · misión 1/5", "Pete el piloto · misión 2/5", "Pete el piloto · misión 3/5", "Pete el piloto · misión 4/5", "Pete el piloto · misión 5/5", "Otros · misión 1/6", "Otros · misión 2/6", "Otros · misión 3/6", "Otros · misión 4/6", "Otros · misión 5/6", "Otros · misión 6/6"],como:"Cómo: secundarias de la gente de Leonida, agrupadas por quién las da; dónde empieza cada una y recompensa 🧪 por probar en directo."}));

/* ===== LOCALIZACIONES punto por punto (sencillo y ordenado, por tipo) ===== */
var loc=[];
loc=loc.concat(serie("🕶️ Operaciones ilegales · 40","Operaciones ilegales",40,{nombres:["Estudio Sound4Sound (Stockyard)", "San4San: narcopiso de La Perle", "Comercio ilegal de zapatillas (La Perle)", "Taller Janjak (La Perle)", "Apartamentos Parlor (Rockridge)", "PTT Youngin$: centro Kamar Devon (Southside)", "PTT Youngin$: narcopiso de Southside", "Depósito de Saber Shipping (Little Cuba)", "Casa Guardia (Little Cuba)", "Instalaciones de Saber Shipping (Balsero)", "Slator Towing Inc (Salton)", "Almacén de Leonida Carrier (Balsero)", "Tapadera de importación de puros (La Perle)", "PTT Youngin$: tienda ilegal (Southside)", "Almacenaje Chatfield (Isla Waxman)", "Mansión de Vespucci", "Laboratorio de Ocean Beach", "M7: desguace Nova Auto (Hamlet)", "Cabañas de pesca (Grassrivers)", "Parque de caravanas Sunrise (Valle de Pelican)", "Motel Manatee (Grassrivers)", "Almacén de Palmer Fishing (Cayo Lince)", "Tapadera de animales exóticos (Cayo Lento)", "Plantación de hierba industrial (Mariana Norte)", "Estación de radar Mill Station (Grassrivers)", "La Polilla Negra: piso franco de Watson Bay", "Bolera Kingpin (Port Gellhorn)", "Almacén June (Port Gellhorn)", "Motel La cáscara (Port Gellhorn)", "Brooks Boatworks (Port Gellhorn)", "Narcopiso (Port Gellhorn)", "Materiales de construcción Irons (Ambrosía)", "Gasolinera tapadera de meta (Emerald Springs)", "Tapadera de hierba de la trastienda (Port Gellhorn)", "Granja Walker (Frogswater)", "Final Chapter: taller Hog Stars (Ambrosía)", "Laboratorio de meta de Farm Fix (Belville)", "Escondite de moteros (Belville)"],como:"Cómo: escondite de banda por limpiar; botín en efectivo/droga/objetos de valor, nivel de seguridad alto en casi todas 🧪. Solo se ve en el mapa al acercarte; punto exacto por ubicar en directo."}));
loc=loc.concat(serie("💰 Robos relámpago · 35","Robos relámpago",35,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🏧 Cajeros · 348","Cajeros",348,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("💵 Préstamos rápidos · 7","Préstamos rápidos",7,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🏦 Bancos · 22","Bancos",22,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🧪 Laboratorios de arena de gato · 20","Laboratorios de arena de gato",20,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🤝 Peristas · 10","Peristas",10,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🔐 Cajas fuertes · 164","Cajas fuertes",164,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🚗 Garajes · 21","Garajes",21,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🏠 Pisos francos · 5","Pisos francos",5,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("⛽ Gasolineras · 57","Gasolineras",57,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🔧 Talleres de modificación · 14","Talleres de modificación",14,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🎨 Pay 'n' Spray · 19","Pay 'n' Spray",19,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🔫 Armerías Ammu-Nation · 24","Armerías Ammu-Nation",24,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("👕 Ropa · 67","Ropa",67,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🍔 Comida rápida · 34","Comida rápida",34,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("☕ Cafeterías · 105","Cafeterías",105,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🍻 Bares · 157","Bares",157,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🛒 Minisúpers · 72","Minisúpers",72,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🏥 Hospitales · 6","Hospitales",6,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🏛️ Lugares emblemáticos · 40","Lugares emblemáticos",40,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("👮 Comisarías · 5","Comisarías",5,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
loc=loc.concat(serie("🏙️ Ciudades y pueblos · 10","Ciudades y pueblos",10,{como:"Cómo: llegar al punto del mapa; zona, código/pasos y recompensa 🧪 por probar en directo."}));
/* Fichas leídas en el stream COMPENDIO 1:01:48-1:07:54 (captura
   pantalla completa): Huerto Farmer Scrumpy, Estadio Fleeca,
   Geografías basura (conos AHOL) y King Gator Adventure Golf.
   Confirmadas en pantalla ✅. */
(function(){
 function marcar(it,nombre,extra){if(!it)return;it.estado="probado";
  it.t=it.t.replace(/SIN DESCUBRIR — [^·]+/,nombre+" ");
  it.d="📸 Ficha del compendio (stream 1:01:48-1:07:54): "+nombre.toUpperCase()+" confirmado en pantalla, en mi partida ✅. "+(extra||"")+
   it.d.replace("🧪 por probar / SIN DESCUBRIR hasta verlo en directo.","✅ probado en mi partida.");
  it.busca=(it.busca+" compendio "+nombre+" encontrado").toLowerCase();}
 var poi=col.filter(function(it){return /SIN DESCUBRIR — Puntos de interés/.test(it.t)});
 marcar(poi[0],"Huerto Farmer Scrumpy","Punto de interés leído en el compendio. ");
 marcar(poi[1],"Estadio Fleeca","Punto de interés leído en el compendio (Fleeca Field, Rockridge). ");
 var conos=col.filter(function(it){return /AHOL · Conos/.test(it.t)&&/SIN DESCUBRIR/.test(it.t)})[0];
 marcar(conos,"Geografías basura — conos AHOL","Arte urbano AHOL (conos) leído en el compendio; escanear con WAiNK. ");
 var golf=act.filter(function(it){return /Golf/.test(it.grupo)&&/SIN DESCUBRIR/.test(it.t)})[0];
 marcar(golf,"King Gator Adventure Golf","Minigolf de 18 hoyos en el Pantano de Buckskin (Condado de Kelly), de Pink Flamingos a King Gator; campo de los desafíos de golf. ");
})();

/* Fichas leídas en el stream COMPENDIO 1:14:56-1:25:16 (bloque final):
   Parque de caravanas Sunrise, Minisúpers, Rutina de fuerza, Equípate
   e Intimando con Boobie. Confirmadas en pantalla ✅; vídeo completo
   recorrido de 0:00 a 1:25:16. */
(function(){
 function nota(it,nombre,extra,probado){if(!it)return;
  if(/SIN DESCUBRIR/.test(it.t))it.t=it.t.replace(/SIN DESCUBRIR — [^·]+/,nombre+" ");
  if(probado)it.estado="probado";
  it.d="📸 Ficha del compendio (stream 1:14:56-1:25:16): "+extra+
   (probado?it.d.replace("🧪 por probar / SIN DESCUBRIR hasta verlo en directo.","✅ probado en mi partida."):it.d);
  it.busca=(it.busca+" compendio "+nombre).toLowerCase();}
 var sunrise=loc.filter(function(it){return /Parque de caravanas Sunrise/.test(it.t)})[0];
 nota(sunrise,"Parque de caravanas Sunrise","PARQUE DE CARAVANAS SUNRISE confirmado en pantalla como base de los Kingfishers (Bandas, 1/3): objetos de valor únicos 0/3 y asaltos exitosos 0, aún por asaltar 🧪. Código de la caravana: 6769. ",false);
 nota(pro[80+79+10+1],"KINGFISHERS","KINGFISHERS confirmados en pantalla (Bandas): su base es el Parque de caravanas Sunrise, objetos de valor únicos 0/3 y asaltos exitosos 0 🧪. ",false);
 nota(pro[80+79+10+9],"MINISÚPERS","MINISÚPERS confirmados en pantalla (Atracos 1/11): dinero robado 9.413 $, ubicaciones al 100 % 7/72 ✅. ",true);
 var desafio=pro.filter(function(it){return /Desafíos/.test(it.grupo)&&/SIN DESCUBRIR/.test(it.t)})[0];
 nota(desafio,"Rutina de fuerza","RUTINA DE FUERZA confirmada en pantalla (Desafíos · Aptitud física 6/10) y marcada COMPLETADO: nivel de fuerza 4 con Jason y con Lucía durante 5 días ✅. ",true);
 var misiones=pro.filter(function(it){return /Misiones principales/.test(it.grupo)&&/SIN DESCUBRIR/.test(it.t)});
 nota(misiones[0],"Equípate","⚠️ SPOILER de historia. EQUÍPATE confirmada en pantalla (Resumen de la historia · Capítulo 1, 3/22): Jason va a una Ammu-Nation a comprar un arma larga ✅. ",true);
 nota(misiones[1],"Intimando con Boobie","⚠️ SPOILER de historia. INTIMANDO CON BOOBIE confirmada en pantalla (Resumen de la historia · Capítulo 3, 5/5) ✅. ",true);
})();

/* Imagen propia correspondiente donde consta captura del elemento
   concreto (compendio/VOD de Chechu). El resto conserva la genérica y
   guia.html la sustituye por esquema etiquetado con su nombre. */
function asignarImagen(items,patron,imagen){
 items.forEach(function(it){if(patron.test(it.t)){it.imagen=imagen;it.imagenTipo="propia";}});
}
asignarImagen(ani,/Caimán americano ·/,"media/fichas/animales-caiman-cabeza-oscura.svg");
asignarImagen(ani,/Cocodrilo americano ·/,"media/fichas/animales-caiman-cuerpo.svg");
asignarImagen(ani,/Oso negro ·/,"media/fichas/animales-oso-negro.svg");
asignarImagen(ani,/Ganso de Canadá ·/,"media/fichas/animales-gansos.svg");
asignarImagen(ani,/Iguana azul axántica/,"media/fichas/animales-iguana.svg");
asignarImagen(ani,/Sapo de caña ·/,"media/fichas/animales-sapo.svg");
asignarImagen(ani,/Tortuga de caja ·/,"media/fichas/animales-tortuga.svg");
asignarImagen(ani,/Zorro rojo ·/,"media/fichas/animales-zorro.svg");
asignarImagen(ani,/Caballo cuarto de milla ·/,"media/rancho-caballos-corral.jpg");
asignarImagen(veh,/ALBANY EMPEROR \(1985\)/,"media/albany-emperor-jason.jpg");
asignarImagen(veh,/KARIN FUTO \(1985\)/,"media/karin-futo-moses.jpg");
asignarImagen(veh,/CLASSIQUE STALLION \(1968\)/,"media/stallion-apocalipsis-garaje.jpg");
asignarImagen(veh,/DECLASSE WALTON \(1981\)/,"media/fichas/vehiculos-declasse-walton.svg");
asignarImagen(arm,/K17 NITE RAPTOR/,"media/pistola-k17-nite-raptor-banco.jpg");
window.FICHAS_PUNTO=[
 seccion("coleccionables-punto","🃏","Coleccionables punto por punto","Cada punto de coleccionable con su ficha: categoría y subcategoría del compendio, zona, cómo, recompensa, estado y captura. Lo no leído va numerado SIN DESCUBRIR 🧪, sin inventar.",col),
 seccion("animales-punto","🦩","Animales y peces punto por punto","Las 255 especies una a una: caza con sus 16 raros nombrados y los 9 únicos con pin en el mapa, aves, peces, perros y gatos desglosados por raza (18 de perro y 12 de gato nombradas, 4 por confirmar), reptiles y anfibios, mamíferos, acuáticos y llamativos. Nombre donde consta; resto SIN DESCUBRIR numerado 🧪.",ani),
 seccion("vehiculos-punto","🚗","Vehículos punto por punto","El compendio de vehículos (558) ficha a ficha por clase: superdeportivos, deportivos, cupés, bólidos, camionetas, sedanes, SUV, todoterrenos y furgonetas ya con nombre completo 🧪 por probar; el resto, SIN DESCUBRIR numerado hasta leerlo en el compendio.",veh),
 seccion("armas-punto","🔫","Armas y variantes punto por punto","53 armas estándar ya con nombre por clase 🧪, 9 de cuerpo a cuerpo (6 nombradas) y 130 variantes legendarias (96 nombradas 🧪, resto SIN DESCUBRIR), cada una con su ficha. En mi partida: variantes 16/130.",arm),
 seccion("equipo-punto","🎒","Equipo punto por punto","Apartado saltado en la grabación del compendio: total y nombres por confirmar, sin inventar.",equi),
 seccion("actividades-punto","🎯","Actividades punto por punto","Cada actividad con su ficha: pesca, caza, golf, carreras, tiro, drones, gimnasios, meditación y acrobacias.",act),
 seccion("localizaciones-punto","📍","Localizaciones punto por punto","Cada lugar en su tipo, sencillo y ordenado: operaciones ilegales 40 nombradas con su zona 🧪, robos, bancos, cajas fuertes, garajes, tiendas y servicios, cada uno con su ficha y su punto en el mapa.",loc),
 seccion("progreso-punto","💯","Progreso punto por punto","Desafíos, estilos, contactos, bandas, atracos y misiones elemento a elemento: principales 91 del compendio (5 capítulos 🧪), opcionales 20, perdibles 6 nombradas y Strangers and Freaks 63 por personaje. Historia en mi partida: 45,5 %.",pro)
];
window.FICHAS_PUNTO_CONTEO=window.FICHAS_PUNTO.map(function(s){
 var g={};s.items.forEach(function(it){g[it.grupo]=(g[it.grupo]||0)+1});
 return {id:s.id,total:s.items.length,grupos:g};
});
})();
