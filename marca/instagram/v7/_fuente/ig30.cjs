// v30 — "Cuaderno-collage, edición detalle": monita con volumen (monita4), cuaderno de espiral con borde rasgado,
// clips, post-its con esquina levantada, sellos de goma, marcatexto, garabatos, sombras realistas. 2160×2700.
const { chromium } = require('playwright');
const { T, VINO, AM, css } = require('./comun17.cjs');
const { lic } = require('./monita4.cjs');
const { P: FAM } = require('./familia.cjs');
const { logo } = require('./comun12.cjs');
const OUT = '/home/user/alegato/marca/instagram/v30/';
const W = 1080, H = 1350;
const C = { lila: '#C9A2FF', azul: '#7FB4FF', coral: '#FF8A65', verde: '#7CDBA8', rosa: '#FF8FB8', amar: '#FFD23F', papel: '#FFFBF2', rojo: '#E5383B', marca: 'rgba(255,214,0,.75)' };

const defs = `<svg width="0" height="0" style="position:absolute"><defs>
<filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>
<filter id="trazo"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="8"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>
<filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .15  0 0 0 0 .1  0 0 0 .16 0"/></filter>
<filter id="tinta"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="11" result="n"/><feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.3 1.3" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="c"/><feTurbulence type="fractalNoise" baseFrequency=".03" seed="4"/><feDisplacementMap in="c" scale="3"/></filter>
<filter id="borde" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="7" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feGaussianBlur in="d" stdDeviation="7" result="b"/><feOffset in="b" dx="5" dy="12" result="o"/><feFlood flood-color="rgb(42,36,32)" flood-opacity=".3"/><feComposite in2="o" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<pattern id="semitono" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="3" fill="${T}" opacity=".14"/></pattern>
<pattern id="cuadri" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#C9DAF0" stroke-width="1.6"/></pattern>
</defs></svg>`;
const estilo = `<style>
.tx{font-family:Inter;font-weight:500;color:${T};line-height:1.32}.tx b{font-weight:800}
.mk{font-weight:800;background:linear-gradient(100deg,transparent 0 2%,${C.marca} 3% 96%,transparent 97%) 0 62%/100% 52% no-repeat;padding:0 4px;-webkit-box-decoration-break:clone}
.mano{font-family:Gaegu;font-weight:700;line-height:1.05}
.chip{display:inline-block;font:800 22px Inter;letter-spacing:.08em;padding:8px 18px;border-radius:30px;border:3px solid ${T}}
.sticker{filter:url(#borde)}
.sombra{box-shadow:0 1px 1px rgba(0,0,0,.08),0 4px 6px rgba(42,36,32,.08),6px 18px 26px rgba(42,36,32,.22)}
</style>`;
// ---------- texturas y fondo ----------
const textura = () => `<svg class="ab" style="inset:0;z-index:40;pointer-events:none;mix-blend-mode:multiply" width="${W}" height="${H}"><rect width="100%" height="100%" filter="url(#grano)"/></svg>
<div class="ab" style="inset:0;z-index:39;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,transparent 55%,rgba(60,30,20,.08) 100%);mix-blend-mode:multiply"></div>`;
const garabatos = (c = 'rgba(255,255,255,.55)', seed = 1) => { const pos = [[1000, 620], [30, 700], [990, 1110], [960, 250]]; const g = [
  s => `<path d="M0 12 l8 -12 l8 12 l12 4 l-12 4 l-8 12 l-8 -12 l-12 -4 z" fill="none" stroke="${c}" stroke-width="3" transform="translate(12 0)"/>`,
  s => `<path d="M0 10 q10 -14 20 0 t20 0 t20 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  s => `<circle cx="10" cy="10" r="8" fill="none" stroke="${c}" stroke-width="3"/><circle cx="34" cy="20" r="4" fill="${c}"/>`,
  s => `<path d="M16 28 C2 18 4 4 16 12 C28 4 30 18 16 28 Z" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/>`];
  return pos.map(([x, y], i) => `<svg class="ab" style="left:${x}px;top:${y}px;z-index:1;overflow:visible" width="60" height="40"><g filter="url(#trazo)">${g[(i + seed) % 4]()}</g></svg>`).join(''); };
const fondo = (bg, seed) => `<div class="ab" style="inset:0;background:${bg}"></div><svg class="ab" style="inset:0" width="${W}" height="${H}"><rect width="100%" height="100%" fill="url(#semitono)" opacity=".55"/></svg>${garabatos(undefined, seed)}`;
// ---------- piezas del collage ----------
const cinta = (x, y, r = -8, w = 170, tipo = 0) => { const cs = ['rgba(255,236,150,.85)', 'rgba(255,190,210,.85)', 'rgba(190,225,255,.85)', 'rgba(200,240,210,.85)'];
  const pat = ['repeating-linear-gradient(90deg,rgba(255,255,255,.2) 0 6px,transparent 6px 14px)', 'radial-gradient(circle,rgba(255,255,255,.7) 3px,transparent 4px) 0 0/16px 16px', 'repeating-linear-gradient(45deg,rgba(255,255,255,.35) 0 5px,transparent 5px 12px)', 'none'][tipo % 4];
  return `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:50px;z-index:22;transform:rotate(${r}deg);background:${pat},${cs[tipo % 4]};clip-path:polygon(0 8%,4% 0,8% 10%,12% 2%,88% 4%,92% 0,96% 8%,100% 4%,98% 50%,100% 92%,95% 100%,90% 92%,85% 100%,10% 96%,6% 100%,2% 92%,0 96%,2% 50%);mix-blend-mode:multiply;opacity:.95"></div>`; };
const clip = (x, y, r = 8, c = '#8E99A8') => `<svg class="ab" style="left:${x}px;top:${y}px;z-index:23;transform:rotate(${r}deg);overflow:visible;filter:drop-shadow(2px 4px 3px rgba(0,0,0,.3))" width="54" height="130" viewBox="0 0 54 130"><path d="M38 40 V104 a14 14 0 0 1 -28 0 V22 a10 10 0 0 1 20 0 V96 a4 4 0 0 1 -8 0 V36" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M38 40 V104 a14 14 0 0 1 -28 0" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="2" stroke-linecap="round" transform="translate(-1.5 -1.5)"/></svg>`;
const st = (x, y, w, o = {}, k = 'monita', r = 0, z = 12) => `<div class="ab sticker" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:${z};transform:rotate(${r}deg)">${lic(k === 'monita' ? o : { ...FAM[k].o, ...o })}</div>`;
// hoja de cuaderno: espiral arriba, renglones, margen, borde inferior rasgado
const rasgado = (n = 40) => { const pts = ['0 0', '100% 0']; for (let i = n; i >= 0; i--) pts.push(`${(i / n * 100).toFixed(2)}% calc(100% - ${[0, 7, 2, 9, 4, 11, 1, 6][i % 8]}px)`); return `polygon(${pts.join(',')})`; };
const hoja = (x, y, w, h, inner, r = 0, { lineas = true, espiral = true, cuadri = false, z = 5 } = {}) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${r}deg);z-index:${z};filter:drop-shadow(0 1px 1px rgba(0,0,0,.12)) drop-shadow(6px 16px 16px rgba(42,36,32,.24))">
  <div class="ab" style="inset:0;background:${C.papel};${lineas && !cuadri ? `background-image:repeating-linear-gradient(transparent 0 55px,#BFD4F2 55px 57px);background-position:0 30px;` : ''}clip-path:${rasgado()};border-radius:4px 4px 0 0">
    ${cuadri ? `<svg class="ab" style="inset:0" width="100%" height="100%"><rect width="100%" height="100%" fill="url(#cuadri)"/></svg>` : ''}
    ${lineas && !cuadri ? `<div class="ab" style="left:76px;top:0;bottom:0;width:2px;background:#F2A0A0"></div><div class="ab" style="left:82px;top:0;bottom:0;width:2px;background:#F2A0A0"></div>` : ''}
    <div class="ab" style="right:0;bottom:0;width:120px;height:120px;background:linear-gradient(135deg,transparent 50%,rgba(0,0,0,.05) 70%,rgba(0,0,0,.1))"></div>
    ${inner}</div>
  ${espiral ? `<div class="ab" style="left:30px;right:30px;top:-22px;height:50px;display:flex;justify-content:space-between">${Array.from({ length: Math.floor((w - 60) / 46) }, () => `<div style="position:relative;width:20px"><div style="position:absolute;left:4px;top:30px;width:13px;height:13px;border-radius:50%;background:rgba(42,36,32,.75)"></div><div style="position:absolute;left:0;top:0;width:12px;height:40px;border:5px solid #6E7380;border-right-color:#C5CAD3;border-radius:10px"></div></div>`).join('')}</div>` : ''}
</div>`;
const postit = (x, y, w, h, inner, r = -3, c = '#FFF07A', z = 14) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:${z};transform:rotate(${r}deg)">
  <div class="ab" style="left:12px;right:12px;bottom:4px;height:30px;box-shadow:0 18px 18px rgba(42,36,32,.32);border-radius:50%;transform:skewX(-8deg)"></div>
  <div class="ab" style="inset:0;background:linear-gradient(170deg,${c} 0%,${c} 70%,color-mix(in srgb,${c} 80%,#b08000) 100%);clip-path:polygon(0 0,100% 0,100% 86%,90% 100%,0 100%);padding:28px 30px">${inner}</div>
  <div class="ab" style="right:0;bottom:0;width:10%;height:14%;background:linear-gradient(315deg,transparent 48%,color-mix(in srgb,${c} 70%,#806000) 50%,${c} 100%);filter:drop-shadow(-2px -2px 2px rgba(0,0,0,.15))"></div>
  <div class="ab" style="left:0;right:0;top:0;height:34px;background:linear-gradient(rgba(0,0,0,.06),transparent)"></div></div>`;
const sello = (x, y, t1, t2, c = C.rojo, r = -12, s = 1, z = 24) => `<svg class="ab" style="left:${x}px;top:${y}px;z-index:${z};transform:rotate(${r}deg) scale(${s});overflow:visible;mix-blend-mode:multiply" width="240" height="240" viewBox="0 0 240 240"><g filter="url(#tinta)" fill="none" stroke="${c}"><circle cx="120" cy="120" r="112" stroke-width="8"/><circle cx="120" cy="120" r="96" stroke-width="3"/><path id="arc${t1.length}${x}" d="M40 120 a80 80 0 0 1 160 0"/><text font-family="Bricolage Grotesque" font-weight="800" font-size="${Math.min(30, 300 / t1.length)}" letter-spacing="2" fill="${c}" stroke="none"><textPath href="#arc${t1.length}${x}" startOffset="50%" text-anchor="middle">${t1}</textPath></text><text x="120" y="150" text-anchor="middle" font-family="Bricolage Grotesque" font-weight="800" font-size="${t2.length > 6 ? 42 : 58}" fill="${c}" stroke="none">${t2}</text><path d="M60 172 h120" stroke-width="4"/></g></svg>`;
const rect = (x, y, t, c = C.rojo, r = -10, fs = 64, z = 24) => `<div class="ab br" style="left:${x}px;top:${y}px;z-index:${z};transform:rotate(${r}deg);font-size:${fs}px;letter-spacing:.06em;color:${c};border:7px solid ${c};border-radius:12px;padding:2px 22px;mix-blend-mode:multiply;filter:url(#tinta)">${t}</div>`;
const circulo = (x, y, w, h, c = C.rojo, r = -4) => `<svg class="ab" style="left:${x}px;top:${y}px;z-index:15;transform:rotate(${r}deg);overflow:visible" width="${w}" height="${h}"><path filter="url(#trazo)" d="M${w * .52} ${h * .04} C${w * .95} ${h * .02} ${w * 1.02} ${h * .9} ${w * .5} ${h * .97} C${w * .02} ${h * 1.02} ${-w * .02} ${h * .12} ${w * .58} ${h * .1}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/></svg>`;
const flecha = (x, y, w, r = 0, c = T) => `<svg class="ab" style="left:${x}px;top:${y}px;z-index:15;transform:rotate(${r}deg);overflow:visible" width="${w}" height="${w * .5}" viewBox="0 0 200 100"><g filter="url(#trazo)" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"><path d="M10 80 Q80 10 180 40"/><path d="M150 18 L182 40 L148 62"/></g></svg>`;
const globo = (x, y, w, t, fs = 36, bg = '#fff', r = 2, z = 14) => `<div class="ab mano" style="left:${x}px;top:${y}px;width:${w}px;z-index:${z};font-size:${fs}px;background:${bg};border:4px solid ${T};border-radius:28px;padding:16px 24px;box-shadow:7px 7px 0 ${T};transform:rotate(${r}deg);color:${T}">${t}<svg style="position:absolute;right:60px;bottom:-34px" width="50" height="36" viewBox="0 0 50 36"><path d="M2 0 L40 34 L30 0" fill="${bg}" stroke="${T}" stroke-width="4" stroke-linejoin="round"/><path d="M0 -3 H34" stroke="${bg}" stroke-width="6"/></svg></div>`;
const etiqueta = (x, y, t, bg = AM, r = -6, fs = 34) => `<div class="ab br" style="left:${x}px;top:${y}px;z-index:16;transform:rotate(${r}deg);font-size:${fs}px;background:${bg};border:4px solid ${T};border-radius:14px;padding:8px 20px;box-shadow:6px 6px 0 ${T};color:${T};white-space:nowrap">${t}</div>`;
const it = (s, c = '#fff') => `<span class="is" style="color:${c}">${s}</span>`;
const pie = (i, n) => `<div class="ab" style="left:56px;bottom:52px;z-index:25;display:flex;gap:10px">${Array.from({ length: n }, (_, k) => `<span style="width:${k + 1 === i ? 40 : 14}px;height:14px;border-radius:8px;background:${k + 1 === i ? T : 'rgba(42,36,32,.28)'}"></span>`).join('')}</div>
  ${i < n ? `<div class="ab mano" style="right:56px;bottom:38px;z-index:25;font-size:38px;color:${T}">desliza <svg width="56" height="24" viewBox="0 0 56 24" style="vertical-align:middle"><path d="M2 14 Q24 4 50 12 M40 2 L52 12 L40 22" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round" filter="url(#trazo)"/></svg></div>` : ''}${logo(T, 34)}`;
const lamina = ({ bg, area, i, n, titulo, fs = 62, cuerpo, seed = i }) => `<div class="p">${fondo(bg, seed)}
  <div class="ab" style="left:56px;top:50px;z-index:25"><span class="chip" style="background:${VINO};color:#fff;border-color:${VINO}">${area}</span></div>
  <div class="ab" style="right:56px;top:46px;z-index:25;width:70px;height:70px;border-radius:50%;background:#fff;border:4px solid ${T};display:flex;align-items:center;justify-content:center;transform:rotate(6deg)" class="mano"><span class="mano" style="font-size:34px">${i}/${n}</span></div>
  ${titulo ? `<div class="ab br" style="left:56px;right:150px;top:126px;font-size:${fs}px;color:${T};z-index:18">${titulo}</div>` : ''}
  ${cuerpo}${pie(i, n)}${textura()}</div>`;
// ---------- cupón ----------
const cupon = (bg, gancho, k2 = 'vale', folio = '0001') => lamina({ bg, area: 'SIGUIENTE PASO', i: 7, n: 7, titulo: gancho, fs: 58, cuerpo: `
  <div class="ab" style="left:60px;top:330px;width:960px;height:560px;z-index:6;transform:rotate(-2deg);filter:drop-shadow(0 1px 1px rgba(0,0,0,.15)) drop-shadow(8px 20px 22px rgba(42,36,32,.3))">
    <div class="ab" style="inset:0;background:${C.papel};background-image:radial-gradient(circle at 20% 30%,rgba(255,214,0,.12),transparent 50%),repeating-linear-gradient(-45deg,rgba(107,30,46,.035) 0 2px,transparent 2px 9px);border:5px solid ${T};border-radius:26px;-webkit-mask:radial-gradient(circle 34px at 0 50%,transparent 33px,#000 34px) left/51% 100% no-repeat,radial-gradient(circle 34px at 100% 50%,transparent 33px,#000 34px) right/51% 100% no-repeat"></div>
    <div class="ab" style="left:22px;top:22px;right:22px;bottom:22px;border:2px dashed rgba(42,36,32,.25);border-radius:18px"></div>
    <div class="ab" style="left:640px;top:24px;bottom:24px;width:0;border-left:6px dotted rgba(42,36,32,.55)"></div>
    <div class="ab" style="left:624px;top:-10px;font-size:40px;transform:rotate(90deg)">✂️</div>
    <div class="ab mano" style="left:60px;top:44px;font-size:44px;color:${VINO}">cupón · tu primera consulta</div>
    <div class="ab br" style="left:52px;top:96px;font-size:200px;color:${T};line-height:1;text-shadow:5px 5px 0 rgba(255,214,0,.55)">$199<span style="font-size:52px;text-shadow:none"> MXN</span></div>
    <div class="ab tx" style="left:60px;top:330px;width:560px;font-size:31px;line-height:1.5">✔ te escuchamos <b>sin juzgarte</b><br>✔ te explicamos <b>tus opciones</b><br>✔ <b>videollamada, llamada o WhatsApp</b></div>
    <div class="ab" style="left:672px;top:46px;width:260px;text-align:center"><div class="mano" style="font-size:36px;color:${T}">te ayudamos en</div><div class="br" style="font-size:44px;line-height:1.18;margin-top:8px;text-align:left;padding-left:36px">${[["Penal",C.coral],["Civil",C.azul],["Familiar",C.verde]].map(([t,c])=>`<div><span style="display:inline-block;width:22px;height:22px;border-radius:50%;background:${c};border:3px solid ${T};margin-right:12px;vertical-align:4px"></span>${t}</div>`).join("")}</div><div class="tx" style="font-size:23px;margin-top:16px">Abogada con cédula<br>y <b>32 años</b> de experiencia</div>
      <div style="margin:18px auto 0;width:200px;height:54px;background:repeating-linear-gradient(90deg,${T} 0 3px,transparent 3px 6px,${T} 6px 10px,transparent 10px 12px,${T} 12px 13px,transparent 13px 17px)"></div><div class="tx" style="font-size:18px;letter-spacing:.3em">Nº ${folio}</div></div>
  </div>
  ${cinta(90, 300, -12, 170, 1)}${cinta(830, 860, 10, 170, 2)}
  ${st(810, 870, 230, { cara: 'feliz', izq: 'cintura', der: 'saluda', fx: ['chispas'] })}${st(650, 985, 150, { cara: 'tierna', izq: 'abajo', der: 'abajo' }, k2, 0, 11)}
  <div class="ab" style="left:56px;top:960px;width:560px;z-index:14;background:${VINO};border:5px solid ${T};border-radius:40px;box-shadow:8px 8px 0 ${T};padding:18px 20px;text-align:center;transform:rotate(-1deg)"><span class="br" style="font-size:44px;color:#fff">Escríbenos “199” 💬</span><div class="mano" style="font-size:30px;color:${AM};margin-top:4px">o agenda en el link de la bio</div></div>` });

// ══════════ 1 · "Lo que te dijo tu mamá vs. lo que dice la ley" ══════════
const mitoLam = (bg, i, area, mama, ley, hacer, fuente, monO, tc = 1, hh = 470) => lamina({ bg, area, i, n: 7, cuerpo: `
  ${globo(56, 140, 650, `<span style="font-size:30px;color:${VINO}">lo que dice tu mamá:</span><br>“${mama}”`, 48, '#fff', -3)}
  ${rect(84, 318, "MITO", C.rojo, -8, 54)}
  ${st(770, 120, 230, { cara: 'enojada', izq: 'cintura', der: 'senala' }, 'tia', 4)}
  <div class="ab" style="left:830px;top:440px;font-size:76px;z-index:16;transform:rotate(-20deg);filter:drop-shadow(3px 6px 4px rgba(0,0,0,.25))">🩴</div>
  ${hoja(56, 440, 800, hh, `<div class="ab mano" style="left:104px;top:36px;font-size:44px;color:${C.rojo}">lo que dice la ley:</div><div class="ab tx" style="left:104px;right:36px;top:96px;font-size:36px;line-height:57px">${ley}</div><div class="ab tx" style="left:104px;right:30px;bottom:30px;font-size:23px;color:#6E6762">📖 ${fuente}</div>`, 1.2)}
  ${clip(780, 400, 10)}
  ${postit(70, 440 + hh + 50, 600, 230, `<div class="mano" style="font-size:36px;color:${VINO}">✏️ qué hacer hoy:</div><div class="tx" style="font-size:31px;margin-top:8px;line-height:1.3">${hacer}</div>`, -2.5, ['#FFF07A', '#FFD1E3', '#CDEBFF', '#D7F5C9'][tc % 4])}
  ${st(770, 790, 280, monO, 'monita', 3, 16)}` });
const S1 = [
  lamina({ bg: C.rosa, area: 'MITOS DE CASA', i: 1, n: 7, cuerpo: `
    <div class="ab br" style="left:56px;top:130px;right:56px;font-size:96px;line-height:.95;z-index:18;color:${T}">Lo que te dijo <span class="is" style="color:#fff">tu mamá</span><br>vs. lo que dice <span class="is" style="color:#fff">la ley</span></div>
    ${circulo(612, 108, 420, 122)}
    <div class="ab" style="left:70px;top:470px;width:440px;height:520px;z-index:6;transform:rotate(-5deg);background:#fff;padding:22px 22px 0" class="sombra"><div style="width:100%;height:400px;background:${C.lila};background-image:radial-gradient(circle at 30% 20%,rgba(255,255,255,.5),transparent 60%);overflow:hidden;position:relative"></div><div class="mano" style="text-align:center;font-size:40px;margin-top:12px;color:${T}">mamá, 1998 📸</div></div>
    <div class="ab sombra" style="left:70px;top:470px;width:440px;height:520px;z-index:5;transform:rotate(-5deg)"></div>
    ${st(150, 500, 300, { cara: 'enojada', izq: 'cintura', der: 'senala', fx: ['enojo'] }, 'tia', -4, 7)}
    ${cinta(200, 445, -8, 160, 0)}
    ${st(590, 500, 400, { cara: 'risa', izq: 'cintura', der: 'carpeta', fx: ['chispas'] }, 'monita', 3)}
    <div class="ab" style="left:470px;top:640px;font-size:110px;z-index:16;transform:rotate(-25deg);filter:drop-shadow(4px 8px 6px rgba(0,0,0,.25))">🩴</div>
    ${globo(70, 1040, 430, '“¡porque lo digo yo!”', 42, '#fff', -3)}${globo(560, 1070, 420, '“…según el art. 321” 📜', 40, AM, 3)}
    ${sello(760, 330, 'MITOS DE CASA', '5', VINO, 10, .75)}` }),
  mitoLam(C.lila, 2, 'FAMILIAR', 'Si te casas, todo lo de él es tuyo.', '<span class="mk">Depende del régimen</span> que elijan al casarse: en <b>sociedad conyugal</b> lo que compran durante el matrimonio es de los dos; en <b>separación de bienes</b>, cada quien conserva lo suyo.', 'Revisa tu <b>acta de matrimonio</b>: ahí aparece qué régimen eligieron.', 'Código Civil · régimen patrimonial del matrimonio', { cara: 'guino', izq: 'cintura', der: 'pulgar' }, 0),
  mitoLam(C.azul, 3, 'CIVIL', 'Un papelito firmado no vale nada.', 'Lo que firmas <span class="mk">te obliga</span>. Un contrato, un pagaré o hasta un <b>recibo sencillo</b> pueden servir como prueba ante un juez.', 'Lee todo, <b>no dejes espacios en blanco</b> y pide tu copia firmada.', 'Código Civil · los contratos obligan a quien los acepta', { cara: 'ceja', izq: 'cintura', der: 'pluma' }, 1),
  mitoLam(C.coral, 4, 'FAMILIAR', 'Si no estás casada, no tienes ningún derecho.', 'El <span class="mk">concubinato</span> también genera derechos, como <b>alimentos y herencia</b>, si se cumplen requisitos (por ejemplo, cierto tiempo juntos o un hijo en común).', 'Guarda pruebas de la vida en común: <b>comprobantes de domicilio, fotos, actas</b> de tus hijos.', 'Código Civil · concubinato · los requisitos varían', { cara: 'orgullo', izq: 'cintura', der: 'alto', fx: ['chispas'] }, 2),
  mitoLam(C.verde, 5, 'PENAL', 'Si te llega un citatorio, haz como que no lo viste.', 'No presentarte puede traer <b>multas</b> o que te <span class="mk">lleven con apoyo de la policía</span> (medidas de apremio).', 'Toma foto del citatorio, <b>anota la fecha</b> y asesórate antes de ese día.', 'Código Nacional de Procedimientos Penales, art. 104', { cara: 'shock', izq: 'mejilla', der: 'mejilla', fx: ['sudor'] }, 3, 400),
  mitoLam(C.amar, 6, 'CIVIL', 'El testamento es cosa de ricos.', 'Cualquier persona puede hacerlo, tenga mucho o poco. Sin testamento, tu familia tendría que hacer un <span class="mk">intestado</span>, que suele <b>tardar y costar más</b>.', 'Haz una lista de lo que tienes y a quién se lo dejarías. En <b>septiembre</b> suele haber descuentos.', 'Mes del Testamento · notarías', { cara: 'tierna', izq: 'cintura', der: 'corazon', fx: ['corazones'] }, 0),
  cupon(C.rosa, `Tu mamá tiene razón en casi todo… ${it('lo legal, pregúntanos')} 💛`, 'tia', '0107'),
];

// ══════════ 2 · Kit de emergencia legal ══════════
const casilla = (t, sub, y, ic, hecho = false, left = 110) => `<div class="ab" style="left:${left}px;right:40px;top:${y}px;display:flex;gap:22px;align-items:flex-start;z-index:8"><div style="flex:none;width:64px;height:64px;border:5px solid ${T};border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:58px;color:${C.rojo};font-family:Gaegu;font-weight:700;transform:rotate(-3deg)">${hecho ? '✔' : ''}</div><div><div class="br" style="font-size:44px;color:${T}">${ic} ${t}</div><div class="tx" style="font-size:31px;margin-top:6px">${sub}</div></div></div>`;
const app = (e, c) => `<div style="height:120px;border-radius:28px;background:${c};background-image:linear-gradient(160deg,rgba(255,255,255,.45),transparent 55%);border:4px solid ${T};display:flex;align-items:center;justify-content:center;font-size:64px;box-shadow:0 6px 0 rgba(42,36,32,.25)">${e}</div>`;
const S2 = [
  lamina({ bg: C.amar, area: 'GUÁRDALO', i: 1, n: 7, cuerpo: `
    <div class="ab br" style="left:56px;top:130px;right:56px;font-size:104px;line-height:.92;z-index:18;color:${T}">Kit de<br><span style="color:${C.rojo};text-shadow:6px 6px 0 ${T}">emergencia</span><br>legal 🧰</div>
    ${globo(56, 560, 520, '7 cosas que deberías tener <b>en tu celular hoy</b>', 44, '#fff', -2)}
    <div class="ab" style="left:600px;top:420px;width:360px;height:660px;z-index:8;transform:rotate(6deg);background:linear-gradient(135deg,#3a332e,${T});border-radius:58px;padding:18px;box-shadow:inset 0 0 0 3px #555,10px 24px 30px rgba(42,36,32,.35)">
      <div style="width:100%;height:100%;background:${C.papel};border-radius:44px;padding:56px 26px 26px;position:relative;overflow:hidden">
        <div style="position:absolute;left:50%;top:14px;width:90px;height:24px;margin-left:-45px;background:${T};border-radius:14px"></div>
        <div class="tx" style="position:absolute;left:28px;top:16px;font-size:18px;font-weight:800">9:41</div><div class="tx" style="position:absolute;right:26px;top:16px;font-size:18px;font-weight:800">▮▮▮ 🔋</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:22px">${[['📄', C.lila], ['🪪', C.azul], ['🏠', C.verde], ['📱', C.coral], ['☎️', C.rosa], ['🔒', AM]].map(([e, c]) => app(e, c)).join('')}</div>
        <div class="tx" style="text-align:center;font-size:20px;font-weight:800;margin-top:18px;color:#6E6762">carpeta: KIT LEGAL</div>
        <div style="position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.55) 0 18%,transparent 18% 100%);pointer-events:none"></div></div></div>
    ${st(150, 740, 330, { cara: 'feliz', izq: 'cintura', der: 'cel', fx: ['chispas'] })}
    ${cinta(560, 400, -18, 170, 2)}${etiqueta(640, 1100, '🔖 guárdalo', '#fff', -4, 36)}${sello(830, 130, 'KIT · AMPARA', '7', VINO, 10, .62)}` }),
  lamina({ bg: C.lila, area: 'KIT 1-2 DE 7', i: 2, n: 7, titulo: `Tus papeles ${it('de identidad')}`, cuerpo:
    hoja(56, 300, 968, 580, casilla('Actas de nacimiento', 'La tuya y las de tus hijos. Se pueden sacar en línea en <span class="mk">gob.mx/actas</span>.', 70, '📄') + casilla('INE y CURP', 'Foto de tu INE <b>por los dos lados</b>. La CURP se descarga gratis en <span class="mk">gob.mx/curp</span>.', 320, '🪪'), -1)
    + clip(920, 260, 12)
    + postit(70, 950, 620, 190, `<div class="mano" style="font-size:38px;color:${VINO}">tip 📎</div><div class="tx" style="font-size:30px;margin-top:6px">Guárdalas en <b>PDF</b> con nombre claro: “ACTA-Ana-2026.pdf”.</div>`, -2, '#FFD1E3')
    + st(800, 900, 220, { cara: 'guino', izq: 'cintura', der: 'pulgar' }) }),
  lamina({ bg: C.verde, area: 'KIT 3-4 DE 7', i: 3, n: 7, titulo: `Tu casa ${it('y tu celular', VINO)}`, cuerpo:
    hoja(56, 300, 968, 330, casilla('Escritura o contrato de renta', 'Foto de cada hoja, con firmas. Y tus <b>recibos de predial o renta</b>.', 70, '🏠'), 1)
    + hoja(56, 720, 660, 440, `<div class="ab mano" style="left:44px;top:36px;font-size:44px;color:${T}">📱 el IMEI de tu cel</div><div class="ab tx" style="left:44px;right:30px;top:104px;font-size:32px">Marca esto y toma captura:</div><div class="ab br" style="left:44px;top:170px;font-size:124px;color:${VINO}">*#06#</div><div class="ab tx" style="left:44px;right:30px;bottom:34px;font-size:27px">Si te lo roban, con él <b>lo bloquean</b>.</div>`, -2, { lineas: false, cuadri: true })
    + circulo(80, 880, 440, 150) + cinta(260, 700, 6, 170, 3) + st(760, 760, 250, { cara: 'shock', izq: 'cintura', der: 'cel', fx: ['chispas'] }) }),
  lamina({ bg: C.azul, area: 'KIT 5 DE 7', i: 4, n: 7, titulo: `Números ${it('que deben estar en favoritos')}`, fs: 58, cuerpo:
    [['911', 'Emergencias', C.rojo], ['089', 'Denuncia anónima', VINO], ['🤝', 'Tu abogada', '#3D8B6E']].map(([n, t, c], k) => `<div class="ab sombra" style="left:${56 + k * 330}px;top:${330 + (k % 2) * 40}px;width:300px;height:360px;z-index:8;transform:rotate(${[-3, 2, -1][k]}deg);background:#fff;background-image:linear-gradient(160deg,#fff 60%,#f1ece4);border:5px solid ${T};border-radius:36px;text-align:center"><div style="height:46px;background:${c};border-radius:30px 30px 0 0;opacity:.9"></div><div class="br" style="font-size:${k === 2 ? 104 : 116}px;color:${c};margin-top:30px;line-height:1">${n}</div><div class="br" style="font-size:38px;margin-top:30px">${t}</div><div class="tx" style="font-size:22px;color:#6E6762;margin-top:6px">★ favorito</div></div>`).join('')
    + cinta(180, 316, -10, 120, 0) + cinta(760, 336, 8, 120, 1)
    + postit(56, 790, 600, 250, `<div class="mano" style="font-size:38px;color:${VINO}">guárdalos con nombre claro:</div><div class="tx" style="font-size:32px;margin-top:10px;line-height:1.45">“<b>EMERGENCIA 911</b>”<br>“<b>ABOGADA Ampara</b>” 📞</div>`, -2, '#FFF07A')
    + flecha(640, 700, 200, 150) + st(760, 780, 260, { cara: 'orgullo', izq: 'cintura', der: 'cel', fx: ['chispas'] }) }),
  lamina({ bg: C.coral, area: 'KIT 6-7 DE 7', i: 5, n: 7, titulo: `Dónde guardarlo ${it('y quién lo sabe')}`, cuerpo:
    hoja(56, 300, 968, 340, casilla('Una carpeta con candado', 'En la nube o en una app con contraseña. <span class="mk">No solo en la galería</span>: si pierdes el cel, lo pierdes todo.', 70, '🔒'), -1)
    + postit(56, 720, 700, 380, casilla('Un contacto de confianza', 'Una persona que <b>sepa dónde están</b> tus papeles, por si tú no puedes.', 30, '👨‍👩‍👧', false, 10), 1.5, '#CDEBFF')
    + cinta(420, 700, -8, 170, 1) + st(780, 760, 240, { cara: 'tierna', izq: 'cintura', der: 'corazon', fx: ['corazones'] }) }),
  lamina({ bg: C.rosa, area: 'TU TURNO', i: 6, n: 7, titulo: `¿Cuántas ${it('tienes hoy?')} ✅`, cuerpo:
    hoja(56, 290, 968, 830, `<div class="ab" style="left:116px;right:40px;top:40px;font:500 40px/84px Inter;color:${T}">${['📄 Actas de nacimiento', '🪪 INE y CURP', '🏠 Escritura o contrato', '📱 IMEI (*#06#)', '☎️ 911 · 089 · tu abogada', '🔒 Carpeta con candado', '👨‍👩‍👧 Contacto de confianza'].map((t, k) => `<div style="display:flex;gap:22px;align-items:center"><span style="width:52px;height:52px;border:5px solid ${T};border-radius:10px;background:#fff;display:inline-flex;align-items:center;justify-content:center;font:700 54px Gaegu;color:${C.rojo};transform:rotate(${k % 2 ? 3 : -3}deg)">${k < 2 ? '✔' : ''}</span>${t}</div>`).join('')}</div>`, 1)
    + etiqueta(600, 1060, 'cuéntanos: ¿__/7? 👇', AM, -5, 40) + st(830, 230, 200, { cara: 'piensa', izq: 'cintura', der: 'barbilla' }, 'monita', 6) }),
  cupon(C.amar, `Ya tienes tu kit. ${it('Para todo lo demás:', VINO)}`, 'mama', '0214'),
];

const SERIES = { '1-mama-vs-la-ley': S1, '2-kit-de-emergencia-legal': S2 };
module.exports = { SERIES, defs, estilo, lamina, cupon, st, hoja, cinta, clip, postit, sello, rect, circulo, flecha, globo, etiqueta, textura, fondo, it, C, W, H };
if (require.main === module) (async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  for (const [n, ls] of Object.entries(SERIES)) {
    if (process.argv[2] && !n.startsWith(process.argv[2])) continue;
    for (const [k, html] of ls.entries()) { if (process.argv[3] && +process.argv[3] !== k + 1) continue; await p.setContent(`<html><head>${css}${estilo}</head><body>${defs}${html}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}${n}-${k + 1}.png` }); }
    console.log(n, ls.length);
  }
  await b.close();
})();
