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
 ["🦌 Caza","Caza",61,"Bosques del norte, pantanos, campo y cayos",["Caimán americano","Caimán americano albino","Caimán de anteojos","Caimán de anteojos albino","Cocodrilo americano","Oso negro","Ciervo de cola blanca","Pantera de Leonida","Jabalí","Zorro rojo","Lince","Coyote boreal","Mapache boreal","Nutria de río","Armadillo de nueve bandas","Ardilla gris","Mofeta moteada","Zarigüeya Gloriana","Conejo de cola de algodón","Conejo de pantano","Iguana verde","Iguana súper roja","Varano del Nilo","Coipú","Rata almizclera","Tortuga mordedora","Tortuga de caparazón blando","Pato moteado","Pavo silvestre de Leonida","Ganso de Canadá","Serpiente del maíz","Serpiente coral","Serpiente cascabel diamantina","Mocasín de Leonida","Serpiente rey de Leonida","Sapo de caña","Tortuga de caja","Zorro gris","Lince de Leonida"]],
 ["🐦 Aves","Aves",60,"Por todo Leonida; muchas en Mariana y Kelly",["Anhinga","Ibis blanco","Ibis brillante","Pelícano blanco","Pelícano pardo","Águila calva","Águila real","Buitre pavo","Buitre negro","Águila pescadora","Garza azul","Garceta grande","Espátula rosada","Cigüeña de madera","Grulla trompetera","Grulla blanca","Flamenco americano","Gallineta púrpura","Cormorán","Fragata","Charrán caspio","Gaviota arenque","Gaviota reidora","Correlimos","Chorlitejo","Andarríos","Cuervo","Pájaro carpintero de vientre rojo","Pájaro carpintero de cresta roja","Búho cornudo","Lechuza","Jilguero","Pinzón doméstico","Gorrión","Petirrojo","Carbonero","Arrendajo azul","Arrendajo matorralero","Cardenal","Oropéndola","Cotorra monje","Loro de corona roja","Guacamayo azul-amarillo","Guacamayo escarlata","Cacatúa de cresta amarilla","Pavo real","Gallina Cubalaya","Gallina Leghorn","Pato Pekín","Colimbo","Alcatraz","Halcón peregrino","Gavilán de hombros rojos","Gavilán de cola roja","Caracara","Paloma bravía"]],
 ["🎣 Peces","Peces",35,"Mar, ríos y lagos; se registran pescándolos",["Anguila americana","Morena verde","Paguala","Caballa española","Sábalo","Sardina de hilo","Tambor negro","Mero negro","Mero tigre","Mojarra","Ronco","Pez caramelo","Pez salado","Bagre de canal","Cobia","Róbalo","Barracuda","Jurel","Pez cerdo","Pez chupador de lago","Lubina de boca grande","Lubina rayada atlántica","Pez lagarto de Leonida","Porgy","Mahi-mahi","Pargo rojo del norte","Pargo cola amarilla","Palometa","Pez león","Pez sol","Lucio de aleta roja","Lubina de roca","Pez loro","Atún de aleta amarilla"]],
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

/* ===== VEHÍCULOS punto por punto (compendio 558) ===== */
/* Bloques compendio 4:04-9:58, 9:58-12:38, 12:38-15:28, 15:28-18:28 y 18:28-20:58 (capturas pantalla completa):
   Cupés, Bólidos, Todoterrenos, Camionetas, Sedanes y Deportivos leídos.
   Todoterrenos: total de clase aún no leído, sus nombres van en el resto
   sin inventar total. */
var VEH=[["Cupés",18,["DECLASSE AKANE","ÜBERMACHT APOC","ÜBERMACHT CYPHER","OBEY 8F DRAFTER","ANNIS ELEGY (1990)","KARIN FUTO (1985)","MAIBATSU PENUMBRA FF (1997)"]],["Bólidos",26,["BRAVADO GAUNTLET PERSONALIZADO (1969)","ALBANY MANANA (1977)","VAPID GANADO (1970)","CLASSIQUE STALLION (1968)","VAPID STANIER (1955)"]],
 ["Camionetas",17,["KARIN CONTENDER","BRAVADO BISON 900 (1995)","KARIN REBEL (1984)","DECLASSE WALTON (1981)"]],
 ["Sedanes",29,["BF GRETA","COIL RAIDEN","WILLARD TRANSIENT"]],
 ["Deportivos",13,["COCHE DE KIT REYNOLDS","INVETERO COQUETTE D10","PFISTER NEON","PICCIA FURIA","GRANFORMA ZORRUSSO"]],["Furgonetas",14,["VAPID SHIFTER","VAPID RUMPO"]],
 ["Motos y otros",29,["WALTER LOMBIKE","DINKA VERUS"]],["De servicio · Camiones",6,["JOBUILT MB2-10","INTERSTATE YANKEE (1980)"]],["De servicio · Emergencias",7,["AMBULANCIA DECLASSE"]],
 ["De servicio · Transporte",6,["TAXI ACUÁTICO HULLS"]],["Barro",6,["DOMINATOR BUGGY (1967) DE WYMAN"]],["Monísimos",16,[]]];
var veh=[],vehTotal=0;
VEH.forEach(function(v){vehTotal+=v[1];
 veh=veh.concat(serie("🚗 "+v[0]+" · "+v[1],v[0],v[1],{nombres:v[2],imagen:IMG.veh,
  como:"Cómo: localizarlo, conducirlo/registrarlo en el compendio; ubicación exacta por ubicar."}));});
veh=veh.concat(serie("🚗 Otras clases del compendio · "+(558-vehTotal),"Otras clases por confirmar",558-vehTotal,{imagen:IMG.veh,
 nombres:["BF BANDITO (1977) · Todoterrenos","MER-CAN OUTLAW · Todoterrenos","DECLASSE GRANGER · Todoterrenos","CANIS KAMACHO · Todoterrenos","SEASHARK HYDROBLAST · Embarcaciones","CALDER YAKURUNA · Embarcaciones"],
 como:"Cómo: clase exacta por confirmar en el compendio en directo; no se inventa el nombre."}));

/* ===== ARMAS Y VARIANTES punto por punto ===== */
var arm=[];
arm=arm.concat(serie("🔫 Armas · 53","Armas",53,{imagen:IMG.arm,nombres:["SCORPIO NIPPER DEL CALIBRE 38"],como:"Cómo: conseguirla/registrarla en armería o en el mundo; ubicación exacta por ubicar."}));
arm=arm.concat(serie("🥊 Cuerpo a cuerpo · 9","Cuerpo a cuerpo",9,{imagen:IMG.arm,nombres:[],como:"Cómo: conseguirla/registrarla; ubicación exacta por ubicar."}));
arm=arm.concat(serie("⭐ Variantes legendarias · 130","Variantes legendarias",130,{imagen:IMG.arm,nombres:[],como:"Cómo: variante única por localizar; en mi partida 16/130. Nombre exacto por leer en el compendio."}));
/* nombres muestreados en posiciones leídas del compendio */
function renombrar(items,idx,nombre){if(items[idx])items[idx].t=items[idx].t.replace(/SIN DESCUBRIR — [^·]+/,nombre+" ")}
renombrar(arm,18,"BZI VATRA");renombrar(arm,52,"HAWK & LITTLE MORGAN");
renombrar(arm,53+8,"NAVAJA AUTOMÁTICA");renombrar(arm,53+9+127,"ES9 DE DUVAL");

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

/* ===== PROGRESO punto por punto ===== */
var pro=[];
pro=pro.concat(serie("🏅 Desafíos · 80","Desafíos",80,{como:"Cómo: completar el desafío (10 por subcategoría: combate, crimen, exploración, aptitud, tiendas, deportes, supervivencia, vehículos)."}));
pro=pro.concat(serie("💎 Estilos y cosméticos · 79","Estilos",79,{}));
pro=pro.concat(serie("🤝 Contactos · 10","Contactos",10,{nombres:["BRET VOGEL"]}));
pro=pro.concat(serie("👥 Bandas · 9","Bandas",9,{nombres:["FINAL CHAPTER"]}));
pro=pro.concat(serie("🏪 Atracos · 11","Atracos",11,{nombres:["MINISÚPERS"]}));
renombrar(pro,80+79+10+9+2,"RESTAURANTES DE COMIDA RÁPIDA");
pro=pro.concat(serie("🎬 Misiones principales · 91","Misiones",91,{como:"Cómo: avanzar la historia (prólogo + 5 capítulos); sin spoilers en esta ficha."}));

window.FICHAS_PUNTO=[
 seccion("coleccionables-punto","🃏","Coleccionables punto por punto","Cada punto de coleccionable con su ficha: categoría y subcategoría del compendio, zona, cómo, recompensa, estado y captura. Lo no leído va numerado SIN DESCUBRIR 🧪, sin inventar.",col),
 seccion("animales-punto","🦩","Animales y peces punto por punto","Las 255 especies una a una: caza, aves, peces, perros y gatos desglosados por raza (18 de perro y 12 de gato nombradas, 4 por confirmar), reptiles y anfibios, mamíferos, acuáticos y llamativos. Nombre donde consta; resto SIN DESCUBRIR numerado 🧪.",ani),
 seccion("vehiculos-punto","🚗","Vehículos punto por punto","El compendio de vehículos (558) ficha a ficha por clase. Clases y nombres solo donde se leyeron; resto SIN DESCUBRIR numerado 🧪.",veh),
 seccion("armas-punto","🔫","Armas y variantes punto por punto","53 armas, 9 de cuerpo a cuerpo y 130 variantes legendarias, cada una con su ficha. En mi partida: variantes 16/130.",arm),
 seccion("equipo-punto","🎒","Equipo punto por punto","Apartado saltado en la grabación del compendio: total y nombres por confirmar, sin inventar.",equi),
 seccion("actividades-punto","🎯","Actividades punto por punto","Cada actividad con su ficha: pesca, caza, golf, carreras, tiro, drones, gimnasios, meditación y acrobacias.",act),
 seccion("progreso-punto","💯","Progreso punto por punto","Desafíos, estilos, contactos, bandas, atracos y misiones, elemento a elemento.",pro)
];
window.FICHAS_PUNTO_CONTEO=window.FICHAS_PUNTO.map(function(s){
 var g={};s.items.forEach(function(it){g[it.grupo]=(g[it.grupo]||0)+1});
 return {id:s.id,total:s.items.length,grupos:g};
});
})();
