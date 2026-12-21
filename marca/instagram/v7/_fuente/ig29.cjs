// v29 — Estilo "cuaderno-collage": papel con textura, la monita como sticker con borde blanco, cinta adhesiva,
// círculos y flechas a mano, hojas de cuaderno y un cupón de $199. Doble resolución (2160×2700).
const { chromium } = require('playwright');
const { T, VINO, AM, css, lic } = require('./comun17.cjs');
const { P: FAM } = require('./familia.cjs');
const { logo } = require('./comun12.cjs');
const OUT = '/home/user/alegato/marca/instagram/v29/';
const W = 1080, H = 1350;
const C = { lila: '#C9A2FF', azul: '#7FB4FF', coral: '#FF8A65', verde: '#7CDBA8', rosa: '#FF8FB8', amar: '#FFD23F', papel: '#FFFBF2', rojo: '#E5383B' };

const defs = `<svg width="0" height="0" style="position:absolute"><defs>
<filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>
<filter id="trazo"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="8"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>
<filter id="papel"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="2"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .15  0 0 0 0 .1  0 0 0 .22 0"/></filter>
<filter id="fibras"><feTurbulence type="fractalNoise" baseFrequency=".012 .2" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -.9 .5"/></filter>
<pattern id="semitono" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="3.2" fill="${T}" opacity=".16"/></pattern>
</defs></svg>`;
const estilo = `<style>
.tx{font-family:Inter;font-weight:500;color:${T};line-height:1.32}.tx b{font-weight:800}
.mano{font-family:Gaegu;font-weight:700;line-height:1.05}
.chip{display:inline-block;font:800 22px Inter;letter-spacing:.08em;padding:8px 18px;border-radius:30px;border:3px solid ${T}}
.sticker{filter:drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 5px 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(8px 12px 0 rgba(42,36,32,.22))}
.hoja{position:absolute;background:${C.papel};border-radius:6px;box-shadow:0 2px 0 rgba(0,0,0,.05),12px 16px 0 rgba(42,36,32,.18)}
.renglones{background-image:linear-gradient(${C.papel} 0 0),repeating-linear-gradient(transparent 0 55px,#BFD4F2 55px 57px);background-blend-mode:normal}
.hueco{-webkit-text-stroke:4px ${T};color:transparent}
</style>`;
// ---------- piezas del collage ----------
const textura = () => `<svg class="ab" style="inset:0;z-index:30;pointer-events:none;mix-blend-mode:multiply" width="${W}" height="${H}"><rect width="100%" height="100%" filter="url(#papel)"/></svg>
<svg class="ab" style="inset:0;z-index:30;pointer-events:none;mix-blend-mode:soft-light;opacity:.55" width="${W}" height="${H}"><rect width="100%" height="100%" filter="url(#fibras)"/></svg>`;
const fondo = (bg) => `<div class="ab" style="inset:0;background:${bg}"></div><svg class="ab" style="inset:0" width="${W}" height="${H}"><rect width="100%" height="100%" fill="url(#semitono)" opacity=".6"/></svg>`;
const cinta = (x, y, r = -8, w = 170, c = 'rgba(255,236,150,.82)') => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:48px;z-index:20;transform:rotate(${r}deg);background:${c};background-image:repeating-linear-gradient(90deg,rgba(255,255,255,.18) 0 6px,transparent 6px 14px);clip-path:polygon(3% 0,97% 4%,100% 50%,97% 100%,2% 96%,0 48%);box-shadow:0 2px 3px rgba(0,0,0,.08)"></div>`;
const st = (x, y, w, o = {}, k = 'monita', r = 0, z = 12) => `<div class="ab sticker" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:${z};transform:rotate(${r}deg)">${lic(k === 'monita' ? o : { ...FAM[k].o, ...o })}</div>`;
const hoja = (x, y, w, h, inner, r = 0, lineas = false, z = 5) => `<div class="hoja ${lineas ? 'renglones' : ''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${r}deg);z-index:${z}">${lineas ? `<div class="ab" style="left:70px;top:0;bottom:0;width:3px;background:#F2A0A0"></div>` : ''}${inner}</div>`;
const circulo = (x, y, w, h, c = C.rojo, r = -4) => `<svg class="ab" style="left:${x}px;top:${y}px;z-index:15;transform:rotate(${r}deg);overflow:visible" width="${w}" height="${h}"><path filter="url(#trazo)" d="M${w * .52} ${h * .04} C${w * .95} ${h * .02} ${w * 1.02} ${h * .9} ${w * .5} ${h * .97} C${w * .02} ${h * 1.02} ${-w * .02} ${h * .12} ${w * .58} ${h * .1}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/></svg>`;
const flecha = (x, y, w, r = 0, c = T) => `<svg class="ab" style="left:${x}px;top:${y}px;z-index:15;transform:rotate(${r}deg);overflow:visible" width="${w}" height="${w * .5}" viewBox="0 0 200 100"><g filter="url(#trazo)" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"><path d="M10 80 Q80 10 180 40"/><path d="M150 18 L182 40 L148 62"/></g></svg>`;
const subraya = (x, y, w, c = C.rojo) => `<svg class="ab" style="left:${x}px;top:${y}px;z-index:15;overflow:visible" width="${w}" height="30"><path filter="url(#trazo)" d="M4 16 Q${w * .3} 4 ${w * .55} 14 T${w - 4} 10" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/></svg>`;
const globo = (x, y, w, t, fs = 36, bg = '#fff', r = 2, z = 14) => `<div class="ab mano" style="left:${x}px;top:${y}px;width:${w}px;z-index:${z};font-size:${fs}px;background:${bg};border:4px solid ${T};border-radius:28px;padding:14px 22px;box-shadow:7px 7px 0 ${T};transform:rotate(${r}deg);color:${T}">${t}</div>`;
const etiqueta = (x, y, t, bg = AM, r = -6, fs = 34) => `<div class="ab br" style="left:${x}px;top:${y}px;z-index:16;transform:rotate(${r}deg);font-size:${fs}px;background:${bg};border:4px solid ${T};border-radius:14px;padding:8px 20px;box-shadow:6px 6px 0 ${T};color:${T};white-space:nowrap">${t}</div>`;
const it = (s, c = '#fff') => `<span class="is" style="color:${c}">${s}</span>`;
const pie = (i, n) => `<div class="ab" style="left:56px;bottom:52px;z-index:25;display:flex;gap:10px">${Array.from({ length: n }, (_, k) => `<span style="width:${k + 1 === i ? 40 : 14}px;height:14px;border-radius:8px;background:${k + 1 === i ? T : 'rgba(42,36,32,.28)'}"></span>`).join('')}</div>
  ${i < n ? `<div class="ab br" style="right:56px;bottom:40px;z-index:25;font-size:30px;color:${T}">desliza →</div>` : ''}${logo(T, 34)}`;
const lamina = ({ bg, area, i, n, titulo, fs = 62, cuerpo }) => `<div class="p">${fondo(bg)}
  <div class="ab" style="left:56px;top:50px;z-index:25"><span class="chip" style="background:${VINO};color:#fff;border-color:${VINO}">${area}</span></div>
  <div class="ab" style="right:56px;top:50px;z-index:25"><span class="chip" style="background:#fff;color:${T}">${i}/${n}</span></div>
  ${titulo ? `<div class="ab br" style="left:56px;right:56px;top:118px;font-size:${fs}px;color:${T};z-index:18">${titulo}</div>` : ''}
  ${cuerpo}${pie(i, n)}${textura()}</div>`;
// cupón de $199 (cierre de cada carrusel)
const cupon = (bg, gancho, k2 = 'vale') => lamina({ bg, area: 'SIGUIENTE PASO', i: 7, n: 7, titulo: gancho, fs: 58, cuerpo: `
  <div class="ab" style="left:60px;top:330px;width:960px;height:560px;z-index:6;transform:rotate(-2deg)">
    <div class="ab" style="inset:0;background:${C.papel};border:5px solid ${T};border-radius:26px;box-shadow:14px 16px 0 rgba(42,36,32,.22);-webkit-mask:radial-gradient(circle 34px at 0 50%,transparent 33px,#000 34px) left/51% 100% no-repeat,radial-gradient(circle 34px at 100% 50%,transparent 33px,#000 34px) right/51% 100% no-repeat"></div>
    <div class="ab" style="left:640px;top:30px;bottom:30px;border-left:6px dashed ${T};opacity:.5"></div>
    <div class="ab mano" style="left:60px;top:40px;font-size:44px;color:${VINO}">cupón · tu primera consulta</div>
    <div class="ab br" style="left:52px;top:96px;font-size:200px;color:${T};line-height:1">$199<span style="font-size:52px"> MXN</span></div>
    <div class="ab tx" style="left:60px;top:330px;width:560px;font-size:31px;line-height:1.5">✔ te escuchamos <b>sin juzgarte</b><br>✔ te explicamos <b>tus opciones</b><br>✔ <b>videollamada, llamada o WhatsApp</b></div>
    <div class="ab" style="left:672px;top:40px;width:260px;text-align:center"><div class="mano" style="font-size:36px;color:${T}">válido en</div><div class="br" style="font-size:40px;line-height:1.1;margin-top:6px">Sonora<br>Baja California<br>BCS</div><div class="tx" style="font-size:24px;margin-top:18px">Penal · Civil · Familiar<br>Abogada con cédula y 32 años de experiencia</div></div>
  </div>
  ${cinta(90, 300, -12)}${cinta(840, 860, 10)}
  ${st(810, 870, 230, { cara: 'feliz', izq: 'cintura', der: 'saluda', fx: ['chispas'] })}${st(650, 985, 150, { cara: 'tierna', izq: 'abajo', der: 'abajo' }, k2, 0, 11)}
  <div class="ab" style="left:56px;top:960px;width:560px;z-index:14;background:${VINO};border:5px solid ${T};border-radius:40px;box-shadow:8px 8px 0 ${T};padding:18px 20px;text-align:center;transform:rotate(-1deg)"><span class="br" style="font-size:44px;color:#fff">Escríbenos “199” 💬</span><div class="mano" style="font-size:28px;color:${AM};margin-top:4px">o agenda en el link de la bio</div></div>` });

// ══════════ 1 · "Lo que te dijo tu mamá vs. lo que dice la ley" ══════════
const mitoLam = (bg, i, area, mama, ley, fuente, monO, extra = '') => lamina({ bg, area, i, n: 7, cuerpo: `
  ${globo(56, 140, 640, `<span style="font-size:30px;color:${VINO}">tu mamá:</span><br>“${mama}”`, 48, '#fff', -3)}
  ${st(760, 120, 230, { cara: 'enojada', izq: 'cintura', der: 'senala' }, 'tia', 4)}
  <div class="ab" style="left:820px;top:440px;font-size:80px;z-index:16;transform:rotate(-20deg)">🩴</div>
  ${hoja(56, 560, 780, 560, `<div class="ab mano" style="left:100px;top:22px;font-size:40px;color:${C.rojo}">la ley dice:</div><div class="ab tx" style="left:100px;right:36px;top:80px;font-size:37px;line-height:57px">${ley}</div><div class="ab tx" style="left:100px;right:30px;bottom:24px;font-size:24px;color:#6E6762">${fuente}</div>`, 1.5, true)}
  ${cinta(380, 540, -4)}${st(820, 830, 230, monO)}${extra}` });
const S1 = [
  lamina({ bg: C.rosa, area: 'MITOS DE CASA', i: 1, n: 7, cuerpo: `
    <div class="ab br" style="left:56px;top:130px;right:56px;font-size:96px;line-height:.95;z-index:18;color:${T}">Lo que te dijo <span class="is" style="color:#fff">tu mamá</span><br>vs. lo que dice <span class="is" style="color:#fff">la ley</span></div>
    ${circulo(612, 108, 420, 122)}
    ${st(90, 520, 360, { cara: 'enojada', izq: 'cintura', der: 'senala', fx: ['enojo'] }, 'tia', -4)}
    ${st(600, 500, 400, { cara: 'risa', izq: 'cintura', der: 'carpeta', fx: ['chispas'] }, 'monita', 3)}
    <div class="ab" style="left:400px;top:620px;font-size:110px;z-index:16;transform:rotate(-25deg)">🩴</div>
    ${globo(70, 1020, 430, '“¡porque lo digo yo!”', 42, '#fff', -3)}${globo(560, 1060, 420, '“…según el art. 321” 📜', 40, AM, 3)}
    ${etiqueta(720, 420, '5 MITOS', '#fff', 8, 40)}` }),
  mitoLam(C.lila, 2, 'FAMILIAR', 'Si te casas, todo lo de él es tuyo.', '<b>Depende del régimen</b> que elijan al casarse: en <b>sociedad conyugal</b> lo que compran durante el matrimonio es de los dos; en <b>separación de bienes</b>, cada quien conserva lo suyo.', 'Código Civil de cada estado · régimen patrimonial del matrimonio', { cara: 'guino', izq: 'cintura', der: 'pulgar' }),
  mitoLam(C.azul, 3, 'CIVIL', 'Un papelito firmado no vale nada.', 'Lo que firmas <b>te obliga</b>. Un contrato, un pagaré o hasta un <b>recibo sencillo</b> pueden servir como prueba. Por eso: <b>lee antes de firmar</b>.', 'Código Civil · los contratos obligan a quien los acepta', { cara: 'ceja', izq: 'cintura', der: 'pluma' }),
  mitoLam(C.coral, 4, 'FAMILIAR', 'Si no estás casada, no tienes ningún derecho.', 'El <b>concubinato</b> también genera derechos, como <b>alimentos y herencia</b>, si se cumplen requisitos (por ejemplo, cierto tiempo juntos o tener un hijo en común).', 'Los requisitos cambian por estado: Sonora, BC y BCS', { cara: 'orgullo', izq: 'cintura', der: 'alto', fx: ['chispas'] }),
  mitoLam(C.verde, 5, 'PENAL', 'Si te llega un citatorio, haz como que no lo viste.', 'No presentarte puede traer <b>multas</b> o incluso que te <b>lleven con apoyo de la policía</b> (medidas de apremio). Lo mejor: <b>léelo, anota la fecha y asesórate</b>.', 'Código Nacional de Procedimientos Penales, art. 104', { cara: 'shock', izq: 'mejilla', der: 'mejilla', fx: ['sudor'] }),
  mitoLam(C.amar, 6, 'CIVIL', 'El testamento es cosa de ricos.', 'Cualquier persona puede hacerlo, tenga mucho o poco. Sin testamento, tu familia tendría que hacer un <b>intestado</b>, que suele <b>tardar y costar más</b>. En septiembre hay descuentos.', 'Mes del Testamento · notarías de cada estado', { cara: 'tierna', izq: 'cintura', der: 'corazon', fx: ['corazones'] }),
  cupon(C.rosa, `Tu mamá tiene razón en casi todo… ${it('lo legal, pregúntanos')} 💛`, 'tia'),
];

// ══════════ 2 · Kit de emergencia legal ══════════
const casilla = (t, sub, y, ic, hecho = false) => `<div class="ab" style="left:110px;right:40px;top:${y}px;display:flex;gap:22px;align-items:flex-start;z-index:8"><div style="flex:none;width:64px;height:64px;border:5px solid ${T};border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:46px;color:${C.rojo};font-family:Gaegu;font-weight:700">${hecho ? '✔' : ''}</div><div><div class="br" style="font-size:44px;color:${T}">${ic} ${t}</div><div class="tx" style="font-size:31px;margin-top:6px">${sub}</div></div></div>`;
const S2 = [
  lamina({ bg: C.amar, area: 'GUÁRDALO', i: 1, n: 7, cuerpo: `
    <div class="ab br" style="left:56px;top:130px;right:56px;font-size:104px;line-height:.92;z-index:18;color:${T}">Kit de<br><span class="hueco">emergencia</span><br>legal 🧰</div>
    ${globo(56, 560, 520, '7 cosas que deberías tener <b>en tu celular hoy</b>', 44, '#fff', -2)}
    <div class="ab" style="left:600px;top:420px;width:360px;height:640px;z-index:8;transform:rotate(6deg);background:${T};border-radius:56px;padding:18px"><div style="width:100%;height:100%;background:${C.papel};border-radius:42px;padding:40px 26px;display:grid;grid-template-columns:1fr 1fr;gap:22px;align-content:start">${['📄', '🪪', '🏠', '📱', '☎️', '🔒'].map(e => `<div style="height:120px;border-radius:28px;background:${[C.lila, C.azul, C.verde, C.coral, C.rosa, AM][['📄', '🪪', '🏠', '📱', '☎️', '🔒'].indexOf(e)]};border:4px solid ${T};display:flex;align-items:center;justify-content:center;font-size:64px">${e}</div>`).join('')}</div></div>
    ${st(150, 740, 330, { cara: 'feliz', izq: 'cintura', der: 'cel', fx: ['chispas'] })}
    ${cinta(560, 400, -18)}${etiqueta(640, 1090, '🔖 guárdalo', '#fff', -4, 36)}` }),
  lamina({ bg: C.lila, area: 'KIT 1-2 DE 7', i: 2, n: 7, titulo: `Tus papeles ${it('de identidad')}`, cuerpo:
    hoja(56, 290, 968, 660, casilla('Actas de nacimiento', 'La tuya y las de tus hijos. Se pueden sacar en línea en <b>gob.mx/actas</b>.', 70, '📄') + casilla('INE y CURP', 'Foto de tu INE <b>por los dos lados</b>. La CURP se descarga gratis en <b>gob.mx/curp</b>.', 330, '🪪') + `<div class="ab mano" style="left:110px;top:540px;font-size:40px;color:${C.rojo}">tip: guárdalas en PDF, con nombre claro 📎</div>`, -1, true)
    + cinta(60, 270, -10) + st(820, 920, 210, { cara: 'guino', izq: 'cintura', der: 'pulgar' }) }),
  lamina({ bg: C.verde, area: 'KIT 3-4 DE 7', i: 3, n: 7, titulo: `Tu casa ${it('y tu celular', VINO)}`, cuerpo:
    hoja(56, 290, 968, 330, casilla('Escritura o contrato de renta', 'Foto de cada hoja, con firmas. Y tus <b>recibos de predial o renta</b>.', 70, '🏠'), 1, true)
    + hoja(56, 760, 640, 400, `<div class="ab mano" style="left:40px;top:28px;font-size:42px;color:${T}">📱 el IMEI de tu cel</div><div class="ab tx" style="left:40px;right:30px;top:96px;font-size:32px">Marca esto y toma captura:</div><div class="ab br" style="left:40px;top:160px;font-size:120px;color:${VINO}">*#06#</div><div class="ab tx" style="left:40px;right:30px;bottom:26px;font-size:26px">Si te lo roban, con él lo bloquean.</div>`, -2)
    + circulo(70, 900, 430, 150) + cinta(260, 740, 6) + st(760, 760, 250, { cara: 'shock', izq: 'cintura', der: 'cel', fx: ['chispas'] }) }),
  lamina({ bg: C.azul, area: 'KIT 5 DE 7', i: 4, n: 7, titulo: `Números ${it('que deben estar en favoritos')} ⭐`, fs: 58, cuerpo:
    [['911', 'Emergencias', C.rojo], ['089', 'Denuncia anónima', VINO], ['🤝', 'Tu abogada', '#3D8B6E']].map(([n, t, c], k) => `<div class="ab" style="left:${56 + k * 330}px;top:${330 + (k % 2) * 40}px;width:300px;height:360px;z-index:8;transform:rotate(${[-3, 2, -1][k]}deg);background:#fff;border:5px solid ${T};border-radius:36px;box-shadow:10px 12px 0 rgba(42,36,32,.22);text-align:center"><div class="br" style="font-size:${k === 2 ? 110 : 120}px;color:${c};margin-top:60px;line-height:1">${n}</div><div class="br" style="font-size:38px;margin-top:30px">${t}</div></div>`).join('')
    + globo(56, 790, 600, 'guárdalos con nombre claro: “EMERGENCIA 911”, “ABOGADA Ampara” 📞', 36, AM, -2) + flecha(660, 700, 200, 150) + st(760, 780, 260, { cara: 'orgullo', izq: 'cintura', der: 'cel', fx: ['chispas'] }) }),
  lamina({ bg: C.coral, area: 'KIT 6-7 DE 7', i: 5, n: 7, titulo: `Dónde guardarlo ${it('y quién lo sabe')}`, cuerpo:
    hoja(56, 290, 968, 330, casilla('Una carpeta con candado', 'En la nube o en una app con contraseña. <b>No solo en la galería</b>: si pierdes el cel, lo pierdes todo.', 70, '🔒'), -1, true)
    + hoja(56, 690, 700, 420, casilla('Un contacto de confianza', 'Una persona que <b>sepa dónde están</b> tus papeles, por si tú no puedes.', 60, '👨‍👩‍👧').replace('left:110px', 'left:40px'), 1.5)
    + cinta(420, 670, -8) + st(780, 760, 240, { cara: 'tierna', izq: 'cintura', der: 'corazon', fx: ['corazones'] }) }),
  lamina({ bg: C.rosa, area: 'TU TURNO', i: 6, n: 7, titulo: `¿Cuántas ${it('tienes hoy?')} ✅`, cuerpo:
    hoja(56, 280, 968, 840, `<div class="ab" style="left:110px;right:40px;top:40px;font:500 40px/84px Inter;color:${T}">${['📄 Actas de nacimiento', '🪪 INE y CURP', '🏠 Escritura o contrato', '📱 IMEI (*#06#)', '☎️ 911 · 089 · tu abogada', '🔒 Carpeta con candado', '👨‍👩‍👧 Contacto de confianza'].map(t => `<div style="display:flex;gap:22px;align-items:center"><span style="width:52px;height:52px;border:5px solid ${T};border-radius:10px;background:#fff;display:inline-block"></span>${t}</div>`).join('')}</div>`, 1, true)
    + etiqueta(620, 1050, 'cuéntanos: ¿__/7? 👇', AM, -5, 40) + st(830, 230, 200, { cara: 'piensa', izq: 'cintura', der: 'barbilla' }, 'monita', 6) }),
  cupon(C.amar, `Ya tienes tu kit. ${it('Para todo lo demás:', VINO)}`, 'mama'),
];

const SERIES = { '1-mama-vs-la-ley': S1, '2-kit-de-emergencia-legal': S2 };
module.exports = { SERIES, lamina, cupon, st, hoja, cinta, circulo, flecha, globo, etiqueta, C };
if (require.main === module) (async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  for (const [n, ls] of Object.entries(SERIES)) {
    if (process.argv[2] && !n.startsWith(process.argv[2])) continue;
    for (const [k, html] of ls.entries()) { await p.setContent(`<html><head>${css}${estilo}</head><body>${defs}${html}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}${n}-${k + 1}.png` }); }
    console.log(n, ls.length);
  }
  await b.close();
})();
