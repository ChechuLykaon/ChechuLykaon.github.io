// Últimos 5 descubrimientos: se genera solo desde datos.js (window.DESCUBRIMIENTOS).
// Orden: fecha «verificado» más reciente primero; a igual fecha, el añadido
// más tarde al final de datos.js primero. Al añadir descubrimientos nuevos
// tras cada directo, este apartado se actualiza sin tocar el HTML.
(function () {
  var css = [
    '.ultimos-desc{margin:22px 0 6px;text-align:left}',
    '.ultimos-desc h2{margin:0 0 4px}',
    '.ultimos-desc .ultimos-nota{font-size:13px;color:var(--muted,#E9CDB4);margin:0 0 12px;line-height:1.5}',
    '.ultimos-lista{display:grid;gap:10px}',
    '.ultimo-card{display:flex;gap:12px;align-items:center;text-decoration:none;color:#fff;background:linear-gradient(135deg,rgba(248,149,168,.16),rgba(66,54,67,.72) 48%,rgba(206,132,158,.16));border:1px solid rgba(206,132,158,.42);border-radius:16px;padding:10px 12px;box-shadow:0 0 16px rgba(206,132,158,.14);transition:transform .15s,border-color .15s,box-shadow .15s}',
    '.ultimo-card:hover{transform:translateY(-2px);border-color:#F895A8;box-shadow:0 0 22px rgba(248,149,168,.4)}',
    '.ultimo-card img{width:76px;height:76px;flex:0 0 76px;object-fit:cover;border-radius:12px;border:1px solid rgba(206,132,158,.5);background:#241820}',
    '.ultimo-card .ultimo-txt{min-width:0}',
    '.ultimo-card .ultimo-titulo{display:block;font-weight:800;font-size:15px;line-height:1.35}',
    '.ultimo-card .ultimo-meta{display:block;font-size:12.5px;color:var(--muted,#E9CDB4);margin-top:3px;line-height:1.45}',
    '.ultimo-card .ultimo-fecha{color:#F7ACB2;font-weight:800}',
    /* Variante cuadrícula (home, bajo las redes): bloques en 2 columnas,
       el más reciente a ancho completo arriba (1 + 2 + 2). */
    '.ultimos-desc[data-ultimos-cuadricula] .ultimos-lista{grid-template-columns:repeat(2,minmax(0,1fr))}',
    '.ultimos-desc[data-ultimos-cuadricula] .ultimo-card{flex-direction:column;align-items:stretch;padding:10px}',
    '.ultimos-desc[data-ultimos-cuadricula] .ultimo-card img{width:100%;height:104px;flex:none}',
    '.ultimos-desc[data-ultimos-cuadricula] .ultimo-card:first-child{grid-column:1/-1}',
    '.ultimos-desc[data-ultimos-cuadricula] .ultimo-card:first-child img{height:150px}',
    '.ultimos-desc[data-ultimos-cuadricula] .ultimo-titulo{font-size:14px}',
    '@media (prefers-reduced-motion:reduce){.ultimo-card{transition:none}}'
  ].join('');
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function fecha(d) {
    var m = String(d.verificado || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    return m ? (+m[3]) * 10000 + (+m[2]) * 100 + (+m[1]) : 0;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pintar() {
    var datos = window.DESCUBRIMIENTOS || [];
    if (!datos.length) return;
    var ultimos = datos.map(function (d, i) { return { d: d, i: i }; })
      .sort(function (a, b) { return (fecha(b.d) - fecha(a.d)) || (b.i - a.i); })
      .slice(0, 5);
    document.querySelectorAll('[data-ultimos-descubrimientos]').forEach(function (zona) {
      zona.innerHTML =
        '<h2>🆕 Últimos descubrimientos</h2>' +
        '<p class="ultimos-nota">Lo último probado en directo, con captura y clip propios. Se actualiza solo tras cada directo.</p>' +
        '<div class="ultimos-lista">' + ultimos.map(function (x) {
          var d = x.d;
          var meta = [d.zona || d.subcategoria || '', d.recompensa || ''].filter(Boolean).join(' · ');
          return '<a class="ultimo-card" href="codigos.html#' + encodeURIComponent(d.id) + '">' +
            (d.imagen ? '<img src="' + esc(d.imagen) + '" alt="" loading="lazy" decoding="async">' : '') +
            '<span class="ultimo-txt"><span class="ultimo-titulo">' + esc(d.titulo) + '</span>' +
            '<span class="ultimo-meta"><span class="ultimo-fecha">✅ ' + esc(d.verificado || '') + '</span>' +
            (meta ? ' · ' + esc(meta) : '') + '</span></span></a>';
        }).join('') + '</div>';
    });
  }
  if (window.DESCUBRIMIENTOS) { pintar(); return; }
  var s = document.createElement('script');
  s.src = 'datos.js';
  s.onload = pintar;
  document.head.appendChild(s);
})();
