// Extras de entrega: historias 1080×1920 para anunciar cada carrusel + mockups (perfil y celular).
const { chromium } = require('playwright');
const { css, T, VINO, AM } = require('./comun17.cjs');
const X = require('./ig30.cjs');
const fs = require('fs');
const D = '/home/user/alegato/marca/instagram/v30/';
const img = f => 'data:image/png;base64,' + fs.readFileSync(D + f).toString('base64');
const { st, cinta, sello, postit, globo, it, C, defs, estilo, textura } = X;
const historia = (bg, portada, gancho, k) => `<div style="width:1080px;height:1920px;position:relative;overflow:hidden;background:${bg}">
  <svg class="ab" style="inset:0" width="1080" height="1920"><rect width="100%" height="100%" fill="url(#semitono)" opacity=".55"/></svg>
  <div class="ab br" style="left:70px;right:70px;top:210px;font-size:92px;line-height:.98;color:${T};z-index:5">${gancho}</div>
  <div class="ab" style="left:200px;top:520px;width:660px;padding:22px 22px 96px;background:#fff;transform:rotate(-4deg);z-index:6;box-shadow:0 2px 2px rgba(0,0,0,.1),10px 30px 40px rgba(42,36,32,.3)"><img src="${img(portada)}" style="width:100%;display:block"><div class="mano" style="position:absolute;left:0;right:0;bottom:22px;text-align:center;font-size:46px">nuevo carrusel 👀</div></div>
  ${cinta(420, 490, -6, 220, k)}
  ${st(740, 1330, 280, { cara: 'feliz', izq: 'cintura', der: 'senala', fx: ['chispas'] }, 'monita', 4, 9)}
  <div class="ab" style="left:90px;top:1620px;width:620px;z-index:9;background:${VINO};border:5px solid ${T};border-radius:44px;box-shadow:8px 8px 0 ${T};padding:22px;text-align:center;transform:rotate(-2deg)"><span class="br" style="font-size:46px;color:#fff">Tócalo y desliza →</span><div class="mano" style="font-size:32px;color:${AM}">(y guárdalo 🔖)</div></div>
  ${textura().replace(/width="1080" height="1350"/g, 'width="1080" height="1920"')}</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 2 });
  const go = async (html, out, w, h) => { await p.setViewportSize({ width: w, height: h }); await p.setContent(`<html><head>${css}${estilo}</head><body style="margin:0">${defs}${html}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); await p.screenshot({ path: out }); };
  await go(historia(C.amar, '1-mama-vs-la-ley-1.png', `5 cosas que tu mamá dice… ${it('y la ley no', VINO)} 👀`, 0), D + 'historia-1-mama-vs-la-ley.png', 1080, 1920);
  await go(historia(C.lila, '2-kit-de-emergencia-legal-1.png', `¿Tienes esto ${it('en tu celular?', '#fff')} 🧰`, 2), D + 'historia-2-kit-de-emergencia.png', 1080, 1920);
  // mockup celular: Instagram con el carrusel
  const cel = (f, n, cap) => `<div style="width:520px;height:1060px;background:#111;border-radius:70px;padding:16px;box-shadow:0 30px 60px rgba(0,0,0,.35)"><div style="width:100%;height:100%;background:#fff;border-radius:56px;overflow:hidden;font-family:Inter;position:relative">
    <div style="height:110px;display:flex;align-items:flex-end;padding:0 22px 14px;gap:12px"><div style="width:52px;height:52px;border-radius:50%;background:${C.papel};border:3px solid ${VINO};display:flex;align-items:center;justify-content:center;font:700 22px Cinzel;color:${VINO}">A</div><div><div style="font-weight:700;font-size:20px">ampara</div><div style="font-size:15px;color:#777">Sonora · BC · BCS</div></div></div>
    <img src="${img(f)}" style="width:100%;display:block"><div style="display:flex;justify-content:center;gap:6px;margin:12px 0">${Array.from({ length: 7 }, (_, k) => `<span style="width:7px;height:7px;border-radius:50%;background:${k === n ? '#3897f0' : '#ccc'}"></span>`).join('')}</div>
    <div style="padding:0 22px;font-size:28px;letter-spacing:6px">♡ 💬 ➤<span style="float:right">🔖</span></div><div style="padding:8px 22px;font-size:17px;line-height:1.35"><b>ampara</b> ${cap}</div></div></div>`;
  await go(`<div style="width:1800px;height:1240px;background:linear-gradient(135deg,#F6EEE3,#EADBC8);display:flex;gap:60px;align-items:center;justify-content:center">${cel('1-mama-vs-la-ley-1.png', 0, 'Tu mamá tiene razón en casi todo… menos en esto 👀')}${cel('1-mama-vs-la-ley-3.png', 2, '¿Cuál te dijeron a ti? 👇')}${cel('2-kit-de-emergencia-legal-1.png', 0, 'Guárdalo hoy, agradécelo después 🧰')}</div>`, D + 'mockup-celular.png', 1800, 1240);
  // mockup perfil: cuadrícula 3 columnas (4:5) con las portadas y láminas clave
  const g = ['2-kit-de-emergencia-legal-1.png', '1-mama-vs-la-ley-1.png', '2-kit-de-emergencia-legal-7.png', '1-mama-vs-la-ley-2.png', '2-kit-de-emergencia-legal-4.png', '1-mama-vs-la-ley-7.png'];
  await go(`<div style="width:1080px;height:1500px;background:#fff;font-family:Inter;padding:40px 0">
    <div style="display:flex;gap:40px;align-items:center;padding:0 40px"><div style="width:170px;height:170px;border-radius:50%;background:${C.papel};border:6px solid ${VINO};display:flex;align-items:center;justify-content:center;font:700 70px Cinzel;color:${VINO}">A</div><div style="display:flex;gap:60px;font-size:26px;text-align:center"><div><b style="font-size:34px">—</b><br>publicaciones</div><div><b style="font-size:34px">—</b><br>seguidores</div><div><b style="font-size:34px">—</b><br>seguidos</div></div></div>
    <div style="padding:24px 40px;font-size:24px;line-height:1.4"><b>Ampara · consulta legal</b><br>Penal · Civil · Familiar 🇲🇽 Sonora · BC · BCS<br>Primera consulta $199 · escríbenos “199” 💬<br><span style="color:#00376b">🔗 tu link de agenda</span></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:20px">${g.map(f => `<div style="aspect-ratio:3/4;overflow:hidden"><img src="${img(f)}" style="width:100%;height:100%;object-fit:cover"></div>`).join('')}</div></div>`, D + 'mockup-perfil.png', 1080, 1500);
  await b.close(); console.log('ok');
})();
