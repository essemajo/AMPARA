// v28 — Carruseles "premium": doble resolución (2160×2700), guías de 7 láminas con información útil de verdad,
// tipografía más legible (Inter para leer, Bricolage para titular), la monita reaccionando en cada lámina.
const { chromium } = require('playwright');
const { T, VINO, AM, defs, css, D, boom, lic } = require('./comun17.cjs');
const { oferta, AZUL, VERDE, LILA, CORAL, AMAR } = require('./ig20.cjs');
const { P: FAM } = require('./familia.cjs');
const { logo } = require('./comun12.cjs');
const OUT = '/home/user/alegato/marca/instagram/v28/';
const W = 1080, H = 1350, ROSA_F = '#FF8FB8', CREMA = '#FFFBF3';

const extra = `<style>
.tx{font-family:Inter;font-weight:500;color:${T};line-height:1.32}.tx b{font-weight:800}
.card{position:absolute;background:${CREMA};border:5px solid ${T};border-radius:34px;box-shadow:10px 10px 0 ${T}}
.chip{display:inline-block;font:800 22px Inter;letter-spacing:.08em;padding:8px 18px;border-radius:30px;border:3px solid ${T}}
.row{display:flex;gap:18px;align-items:flex-start;margin-bottom:22px}.ic{flex:none;width:58px;height:58px;border-radius:18px;border:4px solid ${T};display:flex;align-items:center;justify-content:center;font-size:30px;background:#fff}
.hlt{background:${AM};padding:0 8px;border-radius:8px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.mark{background:linear-gradient(transparent 58%,${AM} 58%)}
</style>`;
const it = (s, c = '#fff') => `<span class="is" style="color:${c}">${s}</span>`;
const mon = (x, y, w, o = {}, r = 0, z = 7, k = 'monita') => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:${z};transform:rotate(${r}deg)">${lic(k === 'monita' ? o : { ...FAM[k].o, ...o })}</div>`;
const card = (x, y, w, h, inner, bg = CREMA, r = 0, z = 4) => `<div class="card" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg};transform:rotate(${r}deg);z-index:${z}">${inner}</div>`;
const rows = (items, fs = 34) => items.map(([ic, t, bg]) => `<div class="row"><div class="ic" style="background:${bg || '#fff'}">${ic}</div><div class="tx" style="font-size:${fs}px;padding-top:4px">${t}</div></div>`).join('');
const globo = (x, y, w, t, fs = 34, bg = '#fff', r = 2, cola = 'abajo') => `<div class="ab g" style="left:${x}px;top:${y}px;width:${w}px;z-index:9;font-size:${fs}px;background:${bg};border:4px solid ${T};border-radius:26px;padding:12px 20px;box-shadow:6px 6px 0 ${T};transform:rotate(${r}deg);color:${T}">${t}</div>`;
// marco común de cada lámina: área, contador, título, puntitos de avance y logo
const marco = ({ bg, area, i, n, titulo, fs = 60, cuerpo, color = T }) => `<div class="p" style="background:${bg}">
  <div class="ab" style="left:56px;top:50px;z-index:10"><span class="chip" style="background:${VINO};color:#fff;border-color:${VINO}">${area}</span></div>
  <div class="ab" style="right:56px;top:50px;z-index:10"><span class="chip" style="background:#fff;color:${T}">${i}/${n}</span></div>
  <div class="ab br" style="left:56px;right:56px;top:120px;font-size:${fs}px;color:${color};z-index:8">${titulo}</div>
  ${cuerpo}
  <div class="ab" style="left:56px;bottom:52px;z-index:10;display:flex;gap:10px">${Array.from({ length: n }, (_, k) => `<span style="width:${k + 1 === i ? 40 : 14}px;height:14px;border-radius:8px;background:${k + 1 === i ? T : 'rgba(42,36,32,.28)'}"></span>`).join('')}</div>
  ${i < n ? `<div class="ab br" style="right:56px;bottom:40px;z-index:10;font-size:30px;color:${T}">desliza →</div>` : ''}
  ${logo(T, 34)}</div>`;
const portada = ({ bg, area, n, gancho, fs = 92, sub, monita, extraHtml = '' }) => `<div class="p" style="background:${bg}">
  <div class="ab" style="left:56px;top:50px;z-index:10"><span class="chip" style="background:${VINO};color:#fff;border-color:${VINO}">${area}</span> <span class="chip" style="background:#fff;color:${T}">GUÍA EN ${n} LÁMINAS</span></div>
  <div class="ab br" style="left:56px;right:56px;top:130px;font-size:${fs}px;color:${T};z-index:8;line-height:.98">${gancho}</div>
  ${sub ? `<div class="ab g" style="left:56px;top:${sub[1]}px;width:560px;font-size:40px;color:${T};z-index:8;background:#fff;border:4px solid ${T};border-radius:24px;padding:12px 22px;box-shadow:7px 7px 0 ${T};transform:rotate(-2deg)">${sub[0]}</div>` : ''}
  ${monita}${extraHtml}
  <div class="ab" style="right:56px;bottom:150px;z-index:10;transform:rotate(-6deg)"><span class="br" style="display:inline-block;font-size:40px;background:${AM};border:5px solid ${T};border-radius:20px;padding:10px 24px;box-shadow:8px 8px 0 ${T}">🔖 GUÁRDALO</span></div>
  <div class="ab br" style="left:56px;bottom:60px;z-index:10;font-size:34px;color:${T}">desliza →</div>
  ${logo(T, 34)}</div>`;

// ══════════════ A · PENAL: detuvieron a un familiar ══════════════
const A = (() => { const bg = CORAL, area = 'PENAL', n = 7; return [
  portada({ bg, area, n, gancho: `Detuvieron a ${it('alguien de tu familia.')}<br>Qué hacer en las <span class="hlt">primeras horas</span>`, fs: 84,
    sub: ['guárdalo hoy, ojalá nunca lo uses 🙏', 640], monita: mon(620, 600, 400, { cara: 'preocupa', izq: 'cintura', der: 'cel', fx: ['sudor'] }),
    extraHtml: boom(150, 930, 90, AM, '🚨', 70, -8) }),
  marco({ bg, area, i: 2, n, titulo: `Paso 1: ${it('respira y averigua')}`, cuerpo:
    card(56, 300, 700, 820, `<div style="padding:40px 38px">${rows([['📍', '<b>¿A dónde lo llevaron?</b> Pregunta en qué agencia del Ministerio Público está.'], ['🕐', '<b>Anota la hora exacta</b> de la detención. Los plazos se cuentan desde ahí.'], ['👮', '<b>¿Quién lo detuvo?</b> Policía municipal, estatal o federal. Anota placas o números de patrulla si los viste.'], ['📱', '<b>Guarda todo:</b> mensajes, llamadas, videos de testigos.']], 39)}</div>`)
    + mon(780, 640, 270, { cara: 'piensa', izq: 'cintura', der: 'pluma' }) + globo(770, 420, 270, 'anótalo en tu cel ahora ✍️', 32, AM, 4) }),
  marco({ bg, area, i: 3, n, titulo: `Sus derechos ${it('desde el primer minuto')}`, cuerpo:
    card(56, 300, 968, 560, `<div style="padding:38px 40px;display:grid;grid-template-columns:1fr 1fr;gap:6px 30px">${rows([['🤐', 'Guardar silencio, <b>sin que se use en su contra</b>'], ['⚖️', 'Una <b>defensa adecuada</b> desde el inicio'], ['❓', 'Saber <b>de qué lo acusan</b> y quién lo acusa']], 32)}<div>${rows([['📞', 'Que <b>avisen a su familia</b> dónde está'], ['🚫', 'Que no lo incomuniquen, intimiden ni torturen'], ['📜', 'Que una confesión <b>sin abogado no vale</b>']], 32)}</div></div>`)
    + card(56, 900, 700, 200, `<div class="tx" style="padding:26px 32px;font-size:30px">Fuente: Constitución, art. 20, apartado B, y Código Nacional de Procedimientos Penales, art. 152.</div>`, '#fff', -1)
    + mon(800, 830, 230, { cara: 'orgullo', izq: 'cintura', der: 'alto', fx: ['chispas'] }) }),
  marco({ bg, area, i: 4, n, titulo: `Los relojes ${it('que tienes que conocer')} ⏱️`, cuerpo:
    card(56, 300, 968, 330, `<div style="padding:34px 40px;display:flex;gap:34px;align-items:center"><div class="br" style="font-size:190px;color:${VINO};line-height:1">48<span style="font-size:60px">h</span></div><div class="tx" style="font-size:36px">Lo máximo que el <b>Ministerio Público</b> puede retenerlo antes de liberarlo o <b>ponerlo ante un juez</b>.</div></div>`)
    + card(56, 670, 968, 330, `<div style="padding:34px 40px;display:flex;gap:34px;align-items:center"><div class="br" style="font-size:190px;color:${VINO};line-height:1">72<span style="font-size:60px">h</span></div><div class="tx" style="font-size:36px">Plazo del <b>juez</b> para decidir si lo vincula a proceso. La defensa puede pedir que se amplíe.</div></div>`, AM)
    + card(56, 1040, 700, 110, `<div class="tx" style="padding:22px 30px;font-size:28px">Constitución, arts. 16 y 19. En delincuencia organizada, el primer plazo puede ser el doble.</div>`, '#fff')
    + mon(820, 920, 210, { cara: 'sospecha', izq: 'cintura', der: 'cafe' }) }),
  marco({ bg, area, i: 5, n, titulo: `Lo que ${it('tú')} sí puedes hacer`, cuerpo:
    card(56, 300, 720, 860, `<div style="padding:40px 36px">${rows([['👩‍⚖️', '<b>Busca abogada</b> o pide un defensor público: es gratuito.', AM], ['🪪', 'Ten a la mano <b>su identificación</b>, sus medicinas y datos de contacto.', AM], ['🧾', 'Si pagas algo oficial (como una fianza o garantía), <b>pide comprobante</b>.', AM], ['🧠', 'Escribe lo que viste, <b>con fecha y hora</b>, mientras lo recuerdas.', AM]], 38)}</div>`)
    + mon(790, 560, 260, { cara: 'tierna', izq: 'cintura', der: 'corazon', fx: ['corazones'] }) + globo(780, 360, 260, 'paso a paso, con calma 🤍', 32, '#fff', 3) }),
  marco({ bg, area, i: 6, n, titulo: `Errores que ${it('empeoran todo')} ❌`, cuerpo:
    card(56, 300, 968, 820, `<div style="padding:40px 40px">${rows([['💸', '<b>Pagar “para que lo suelten”</b> a alguien, sin comprobante oficial. Puede ser extorsión o un delito.', '#FFD5D5'], ['📲', '<b>Publicar detalles en redes.</b> Lo que subas puede usarse en el proceso.', '#FFD5D5'], ['✍️', '<b>Firmar papeles sin leerlos</b> ni consultarlos con su abogada.', '#FFD5D5'], ['🗣️', '<b>Que declare “para aclarar”</b> sin su defensa presente.', '#FFD5D5']], 39)}</div>`)
    + mon(820, 920, 220, { cara: 'enojada', izq: 'cintura', der: 'alto', fx: ['enojo'] }, 0, 9) }),
  oferta(bg, `Si te pasa, ${it('no estás a ciegas.')} Escríbenos “199”.`, 'abuela', { cara: 'sonrie' }),
]; })();

// ══════════════ B · FAMILIAR: pensión alimenticia ══════════════
const B = (() => { const bg = VERDE, area = 'FAMILIAR', n = 7; return [
  portada({ bg, area, n, gancho: `Pensión alimenticia: ${it('todo lo que nadie te explica', VINO)}`, fs: 88,
    sub: ['en 7 láminas y sin palabras raras ✨', 560], monita: mon(600, 560, 420, { cara: 'guino', izq: 'cintura', der: 'carpeta', fx: ['chispas'] }) + mon(420, 900, 200, { cara: 'feliz', izq: 'arriba', der: 'abajo' }, 0, 8, 'nina') }),
  marco({ bg, area, i: 2, n, titulo: `¿Qué ${it('incluye', VINO)}? (spoiler: no es solo comida)`, fs: 56, cuerpo:
    `<div class="ab" style="left:56px;top:330px;right:56px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:26px;z-index:5">${[['🍎', 'Comida'], ['👕', 'Ropa'], ['🏠', 'Vivienda'], ['🩺', 'Médico y hospital'], ['✏️', 'Escuela y útiles'], ['🎨', 'Recreación*']].map(([e, t], k) => `<div class="card" style="position:relative;height:230px;background:${[CREMA, AM, '#fff'][k % 3]};transform:rotate(${k % 2 ? 1.5 : -1.5}deg)"><div style="font-size:84px;text-align:center;margin-top:24px">${e}</div><div class="br" style="text-align:center;font-size:36px;margin-top:10px">${t}</div></div>`).join('')}</div>`
    + card(56, 900, 700, 240, `<div class="tx" style="padding:28px 32px;font-size:29px">Código Civil Federal, art. 308, y los códigos de Sonora, BC y BCS, que son muy parecidos. *Algunos estados incluyen expresamente el esparcimiento.</div>`, '#fff', -1)
    + mon(800, 830, 230, { cara: 'feliz', izq: 'cintura', der: 'pulgar' }) }),
  marco({ bg, area, i: 3, n, titulo: `¿${it('Cuánto', VINO)} es? La respuesta honesta`, cuerpo:
    card(56, 300, 968, 470, `<div style="padding:40px 42px"><div class="tx" style="font-size:38px">La ley <b>no fija un porcentaje único</b>. El juez busca un equilibrio entre:</div><div style="display:flex;gap:24px;margin-top:34px"><div class="card" style="position:relative;flex:1;padding:24px;background:${AM}"><div class="br" style="font-size:40px">👧 Lo que necesitan</div><div class="tx" style="font-size:30px;margin-top:8px">edad, escuela, salud</div></div><div class="br" style="font-size:80px;align-self:center">⚖️</div><div class="card" style="position:relative;flex:1;padding:24px;background:#fff"><div class="br" style="font-size:40px">💼 Lo que puede dar</div><div class="tx" style="font-size:30px;margin-top:8px">lo que gana o puede ganar</div></div></div></div>`)
    + card(56, 810, 700, 330, `<div class="tx" style="padding:30px 34px;font-size:32px">En la práctica, muchas veces se fija como un <b>porcentaje del sueldo</b>, y entonces también aplica al <b>aguinaldo</b> y otras prestaciones. Si hay varios hijos, se reparte entre todos.</div>`, '#fff', 1)
    + mon(800, 800, 230, { cara: 'piensa', izq: 'cintura', der: 'barbilla' }) }),
  marco({ bg, area, i: 4, n, titulo: `Lo que ${it('conviene juntar', VINO)} 📂`, cuerpo:
    card(56, 300, 720, 860, `<div style="padding:40px 36px">${rows([['📄', '<b>Acta de nacimiento</b> de tus hijos.'], ['🧾', '<b>Gastos con comprobante:</b> colegiatura, doctor, útiles, renta. Haz una lista mensual.'], ['💼', '<b>Pistas de sus ingresos:</b> dónde trabaja, recibos, su negocio, lo que publica.'], ['📸', '<b>Capturas con fecha</b> de mensajes sobre dinero.'], ['🏦', '<b>Transferencias</b> que sí ha hecho (o la falta de ellas).']], 36)}</div>`)
    + mon(790, 560, 260, { cara: 'orgullo', izq: 'cintura', der: 'carpeta', fx: ['chispas'] }) + globo(790, 370, 250, 'entre más ordenado, mejor 📂', 30, AM, 3) }),
  marco({ bg, area, i: 5, n, titulo: `3 mitos ${it('que hacen mucho daño', VINO)}`, cuerpo:
    [['“Si no paga, no ve a los niños.”', 'Pensión y convivencia <b>son cosas distintas</b>. Una no se condiciona a la otra.'], ['“Firmé que no quiero nada, ya no puedo pedir.”', 'La pensión <b>no se renuncia</b>: es un derecho de tus hijos (CCF, art. 321).'], ['“Le compró tenis, eso cuenta.”', 'Los regalos <b>pueden no contar</b> como pago de la pensión fijada.']].map(([m, v], k) =>
      card(56, 300 + k * 280, 968, 250, `<div style="padding:24px 34px"><div class="tx" style="font-size:34px;text-decoration:line-through;text-decoration-color:#E0262E;text-decoration-thickness:4px">❌ ${m}</div><div class="tx" style="font-size:34px;margin-top:14px">✅ ${v}</div></div>`, [CREMA, AM, '#fff'][k], k % 2 ? 1 : -1)).join('') }),
  marco({ bg, area, i: 6, n, titulo: `¿Y si ${it('deja de pagar', VINO)}?`, cuerpo:
    card(56, 300, 720, 820, `<div style="padding:40px 36px">${rows([['📅', '<b>Anota cada mes</b> lo que pagó y lo que no. Una tabla sencilla basta.', AM], ['💬', '<b>No discutas por mensaje.</b> Pide de forma clara y guarda la respuesta.', AM], ['⚖️', 'Si ya hay pensión fijada, se puede <b>pedir que se cumpla</b>: descuento por nómina, embargo y otras medidas.', AM], ['🚨', 'Dejar de pagar sin justificación <b>puede ser delito</b> en muchos estados.', AM]], 37)}</div>`)
    + mon(790, 600, 260, { cara: 'ceja', izq: 'cintura', der: 'senala' }) }),
  oferta(bg, `Que a tus hijos ${it('no les falte nada.', VINO)} Escríbenos “199”.`, 'mama', { cara: 'sonrie' }),
]; })();

// ══════════════ C · CIVIL: prestar dinero sin perderlo ══════════════
const C = (() => { const bg = LILA, area = 'CIVIL', n = 7; return [
  portada({ bg, area, n, gancho: `Prestaste dinero y ${it('ahora te dicen:')}<br><span class="hlt">“¿cuál dinero?”</span> 🤨`, fs: 86,
    sub: ['+ la plantilla para que no te pase 📝', 620], monita: mon(620, 600, 400, { cara: 'harta', izq: 'cintura', der: 'cel', fx: ['enojo'] }) }),
  marco({ bg, area, i: 2, n, titulo: `Prestar “de palabra” ${it('sí cuenta… pero')}`, cuerpo:
    card(56, 300, 968, 340, `<div class="tx" style="padding:40px 42px;font-size:40px">Un préstamo de palabra <b>sigue siendo un préstamo</b>. El problema es <span class="mark">demostrarlo</span>: sin papel, depende de mensajes, transferencias y testigos.</div>`)
    + card(56, 690, 700, 400, `<div style="padding:38px 34px">${rows([['🏦', 'Una <b>transferencia</b> deja rastro. El efectivo, no.'], ['💬', 'Un mensaje que diga <b>“te pago el viernes”</b> vale oro.']], 38)}</div>`, AM, -1)
    + mon(800, 760, 240, { cara: 'sospecha', izq: 'cintura', der: 'lupa' }) }),
  marco({ bg, area, i: 3, n, titulo: `Plantilla: ${it('recibo de préstamo')} 📝`, cuerpo:
    card(56, 290, 968, 870, `<div style="padding:36px 42px;font:500 35px/1.6 'Courier New',monospace;color:${T}"><div class="br" style="font-size:40px;text-align:center;margin-bottom:18px">RECIBO DE PRÉSTAMO</div>Recibí de <u>&nbsp;&nbsp;(nombre de quien presta)&nbsp;&nbsp;</u> la cantidad de <u>$&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</u> (<u>&nbsp;&nbsp;cantidad con letra&nbsp;&nbsp;</u> pesos 00/100 M.N.) en calidad de <b>préstamo</b>, que me comprometo a pagar a más tardar el día <u>&nbsp;&nbsp;fecha&nbsp;&nbsp;</u>, en <u>&nbsp;&nbsp;lugar o cuenta&nbsp;&nbsp;</u>.<br><br><u>&nbsp;&nbsp;Ciudad&nbsp;&nbsp;</u>, a <u>&nbsp;&nbsp;fecha&nbsp;&nbsp;</u>.<br><br>Nombre y firma de quien recibe: ______________<br>Testigo: ______________</div>`, '#fff')
    + `<div class="ab" style="right:60px;top:1110px;z-index:9;transform:rotate(-6deg)"><span class="br" style="display:inline-block;font-size:34px;background:${AM};border:4px solid ${T};border-radius:16px;padding:8px 18px;box-shadow:6px 6px 0 ${T}">📸 captura esta lámina</span></div>` }),
  marco({ bg, area, i: 4, n, titulo: `¿Mejor un ${it('pagaré')}? Debe decir:`, cuerpo:
    card(56, 300, 720, 840, `<div style="padding:38px 36px">${rows([['1', 'La palabra <b>“pagaré”</b> en el texto.'], ['2', 'La <b>promesa de pagar</b> una cantidad exacta, sin condiciones.'], ['3', 'El <b>nombre de a quién</b> se le paga.'], ['4', '<b>Cuándo y dónde</b> se paga.'], ['5', '<b>Fecha y lugar</b> en que se firma.'], ['6', 'La <b>firma</b> de quien debe.']].map(([a, b]) => [`<b>${a}</b>`, b, AM]), 38)}</div>`)
    + mon(800, 600, 240, { cara: 'orgullo', izq: 'cintura', der: 'pluma', fx: ['chispas'] }) + globo(790, 420, 250, 'Ley General de Títulos y Operaciones de Crédito, art. 170', 26, '#fff', 3) }),
  marco({ bg, area, i: 5, n, titulo: `5 trucos ${it('que te protegen')}`, cuerpo:
    card(56, 300, 968, 850, `<div style="padding:40px 42px">${rows([['🏦', 'Presta por <b>transferencia</b> y pon en el concepto: <b>“préstamo”</b>.'], ['✍️', 'Firma <b>recibo o pagaré</b>, aunque sea tu compa o tu familia.'], ['🪪', 'Pide <b>copia de su INE</b> y guarda tu copia firmada.'], ['💬', 'Confirma por mensaje: <b>“te presté $___, me pagas el ___”</b>.'], ['🤝', 'Presta <b>solo lo que podrías perder</b> sin que te afecte.']], 39)}</div>`)
    + mon(840, 990, 180, { cara: 'guino', izq: 'cintura', der: 'pulgar' }, 0, 9) }),
  marco({ bg, area, i: 6, n, titulo: `Si ya no te pagan, ${it('esto NO')} ❌`, cuerpo:
    card(56, 300, 720, 520, `<div style="padding:38px 36px">${rows([['📢', '<b>Exhibirlo en redes:</b> te puede meter en problemas a ti.', '#FFD5D5'], ['😡', '<b>Amenazarlo</b> o ir a cobrarle con presión.', '#FFD5D5'], ['🗑️', '<b>Borrar los chats</b> “porque ya ni modo”.', '#FFD5D5']], 36)}</div>`)
    + card(56, 860, 720, 290, `<div style="padding:30px 36px">${rows([['✅', '<b>Mejor:</b> pide el pago por escrito, junta tus pruebas y pregunta tus opciones. Hay plazos para reclamar.', AM]], 33)}</div>`, '#fff', 1)
    + mon(800, 640, 240, { cara: 'tierna', izq: 'cintura', der: 'alto' }) }),
  oferta(bg, `Tu dinero importa. ${it('Lo revisamos contigo:')} escríbenos “199”.`, 'vale'),
]; })();

const SERIES = { 'A-detuvieron-a-un-familiar': A, 'B-pension-alimenticia': B, 'C-prestar-dinero': C };
module.exports = { SERIES };
if (require.main === module) (async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  for (const [n, laminas] of Object.entries(SERIES)) {
    if (process.argv[2] && !n.startsWith(process.argv[2])) continue;
    for (const [k, html] of laminas.entries()) {
      await p.setContent(`<html><head>${css}${extra}</head><body>${defs}${html}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
      await p.screenshot({ path: `${OUT}${n}-${k + 1}.png` });
    }
    console.log(n, laminas.length);
  }
  await b.close();
})();
