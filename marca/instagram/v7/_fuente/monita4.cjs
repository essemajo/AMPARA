// monita v4 — capa de detalle sobre monita3: brillos de pelo, volumen de ropa, sombras suaves, nariz, pestañas.
const M3 = require('./monita3.cjs');
const { C } = M3;
const aclara = (hex, k) => { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; r = Math.round(r + (255 - r) * k); g = Math.round(g + (255 - g) * k); b = Math.round(b + (255 - b) * k); return `rgb(${r},${g},${b})`; };
const lic = (o = {}) => {
  let s = M3.lic(o);
  const pelo = o.pelo || C.pelo, saco = o.saco || C.vino;
  const brillo = aclara(pelo, .38);
  // 1) brillo en cada rizo / mechón circular
  s = s.replace(new RegExp(`<circle cx="([\\d.]+)" cy="([\\d.]+)" r="([\\d.]+)" fill="${pelo}"([^>]*)/>`, 'g'), (m, x, y, r) => {
    x = +x; y = +y; r = +r; if (r < 9) return m;
    return m + `<path d="M${x - r * .55} ${y - r * .05} q${r * .2} ${-r * .55} ${r * .7} ${-r * .55}" fill="none" stroke="${brillo}" stroke-width="${Math.max(2.4, r * .16)}" stroke-linecap="round" opacity=".9"/><path d="M${x - r * .1} ${y + r * .72} q${r * .5} ${-r * .05} ${r * .72} ${-r * .5}" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="${Math.max(2, r * .14)}" stroke-linecap="round"/>`;
  });
  // 2) volumen del torso: sombra lateral, brillo, pliegues
  const torso = `<path d="M96 212 Q150 186 204 212 L222 352 H78 Z" fill="${saco}"`;
  const i = s.indexOf(torso);
  if (i >= 0) { const j = s.indexOf('/>', i) + 2;
    s = s.slice(0, j) + `<path d="M172 200 Q196 204 204 212 L222 352 H186 Q196 280 172 200 Z" fill="rgba(0,0,0,.2)"/><path d="M100 222 Q92 290 86 344" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="5" stroke-linecap="round"/><path d="M118 300 q10 20 8 48 M182 296 q-8 24 -4 52 M150 318 v30" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="3" stroke-linecap="round"/><path d="M84 340 H216" stroke="rgba(0,0,0,.18)" stroke-width="5"/>` + s.slice(j); }
  // 3) mangas: sombra interior
  s = s.replace(/<path d="([^"]+)" fill="none" stroke="var\(--manga,var\(--saco\)\)" stroke-width="20"([^>]*)\/>/g, (m, d) => m + `<path d="${d}" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="7" stroke-linecap="round" transform="translate(3 4)"/><path d="${d}" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="3" stroke-linecap="round" transform="translate(-4 -4)"/>`);
  // 4) sombra bajo la barbilla
  s = s.replace('<rect x="140" y="170" width="20" height="30" fill="var(--piel)"', '<rect x="140" y="170" width="20" height="30" fill="var(--piel)"').replace(/(<rect x="140" y="170" width="20" height="30"[^>]*\/>)/, `$1<path d="M140 176 Q150 190 160 176 V172 H140 Z" fill="rgba(110,50,30,.28)"/>`);
  // 5) cara: sombra del flequillo, nariz y brillo de mejilla (antes de las facciones)
  const cara = /(<circle cx="150" cy="134" r="50" fill="var\(--piel\)"[^>]*\/>)/;
  s = s.replace(cara, `$1<path d="M106 112 Q150 96 194 112 Q150 106 106 118 Z" fill="rgba(110,50,30,.18)"/><path d="M168 98 q20 10 26 34" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="5" stroke-linecap="round"/><path d="M149 139 q-5 6 1 9" fill="none" stroke="rgba(90,40,25,.55)" stroke-width="2.6" stroke-linecap="round"/><circle cx="124" cy="146" r="2.4" fill="#fff" opacity=".7"/><circle cx="184" cy="146" r="2.4" fill="#fff" opacity=".7"/>`);
  // 6) manos: brillo
  s = s.replace(/<circle cx="([\d.]+)" cy="([\d.]+)" r="11.5" fill="var\(--piel\)"([^>]*)\/>/g, (m, x, y) => m + `<circle cx="${+x - 3}" cy="${+y - 4}" r="3" fill="#fff" opacity=".45"/>`);
  // 7) zapatos con brillo (piernas paradas)
  s = s.replace('<path d="M96 398 h26 M178 398 h26"', '<path d="M100 396 h18 M182 396 h18" stroke="rgba(255,255,255,.35)" stroke-width="3" stroke-linecap="round"/><path d="M96 398 h26 M178 398 h26"');
  return s;
};
module.exports = { ...M3, lic };
