'use strict';
// =====================================================================
//  EL CAMPUS SUR (norte arriba, la Av. Rumichaca a la derecha)
// =====================================================================
const ESCENAS = {};
const MAPA_W = 2600, MAPA_H = 1900, LIMITE_ESTE = 2200;

const SUELOS = [
  { x: 600, y: 140, w: 1120, h: 570, p: 'loma' },
  { x: 1740, y: 560, w: 460, h: 420, p: 'plaza' },
  { x: 300, y: 980, w: 1900, h: 80, p: 'asfalto', calle: 'h' },
  { x: 1440, y: 1060, w: 80, h: 840, p: 'asfalto', calle: 'v' },
  { x: 560, y: 1060, w: 80, h: 840, p: 'asfalto', calle: 'v' },
  { x: 1090, y: 715, w: 620, h: 250, p: 'asfalto', parqueo: true },
  { x: 40, y: 1320, w: 500, h: 540, p: 'cancha', cancha: true },
  { x: 640, y: 1560, w: 260, h: 110, p: 'plaza' },
  { x: 1520, y: 1500, w: 340, h: 60, p: 'plaza' },
  { x: 960, y: 1600, w: 380, h: 60, p: 'plaza' },
  { x: 1740, y: 520, w: 400, h: 40, p: 'plaza' },
  { x: 1300, y: 300, w: 300, h: 40, p: 'vereda' },
  { x: 900, y: 420, w: 400, h: 34, p: 'vereda' },
  { x: 1560, y: 520, w: 34, h: 200, p: 'vereda' },
  { x: 2210, y: 0, w: 40, h: MAPA_H, p: 'vereda' },
  { x: 2250, y: 0, w: 350, h: MAPA_H, p: 'asfalto', avenida: true },
];

// Edificios: huella en el suelo (x, y, w, d) y altura h. "entra" = a qué interior lleva su puerta
const EDIFICIOS = [
  { x: 1750, y: 300, w: 350, d: 220, h: 130, techo: '#7a5442', borde: '#57392b', pared: '#efe8dc', nombre: 'Aulas de Nivelación', puerta: 0.5, entra: 'aula' },
  { x: 1580, y: 330, w: 150, d: 190, h: 110, techo: '#e4e4de', borde: '#c3c3bb', pared: '#f6f6f2', vidrio: true },
  { x: 1000, y: 1350, w: 300, d: 250, h: 110, techo: '#2f2f38', borde: '#1d1d23', pared: '#4a4a55', claraboya: true, nombre: 'Biblioteca', puerta: 0.5, entra: 'biblioteca' },
  { x: 1560, y: 1250, w: 260, d: 250, h: 100, techo: '#8b5b41', borde: '#6d4532', pared: '#ebe0d2', redondo: true, nombre: 'Auditorio', puerta: 0.5, entra: 'auditorio' },
  { x: 700, y: 1160, w: 180, d: 400, h: 110, techo: '#c9534c', borde: '#9b3a35', pared: '#f6f2ea', tejas: true, nombre: 'Laboratorio de Computación', mio: true, puerta: 0.5, entra: 'lab' },
  { x: 40, y: 900, w: 220, d: 160, h: 90, techo: '#d9693a', borde: '#b0502a', pared: '#efe3d3', tejas: true },
  { x: 40, y: 1100, w: 220, d: 150, h: 90, techo: '#d9693a', borde: '#b0502a', pared: '#efe3d3', tejas: true },
];
const BARRIO = { x: 0, y: 0, w: 560, h: 540 };
const CASAS = [];
{
  const r = rng(11);
  for (let y = 30; y < 480; y += 110)
    for (let x = 20; x < 500; x += 120) {
      const colores = ['#d97a4a', '#9aa0a8', '#c9a27a', '#e2b04a', '#b6534a'];
      CASAS.push({ x: x + r() * 20, y: y + r() * 20, w: 70 + r() * 25, d: 50 + r() * 20, h: 40 + r() * 20,
        techo: colores[(r() * colores.length) | 0], borde: 'rgba(0,0,0,.25)', pared: ['#efe9df', '#f3e2c8', '#e2ecef'][(r() * 3) | 0], casa: true });
    }
}

const ARBOLES = [[700, 300], [820, 520], [1100, 230], [1250, 480], [1450, 260], [1500, 600], [950, 640], [640, 690],
  [1600, 1120], [1760, 1120], [2060, 1100], [1960, 1290], [2110, 1660], [1340, 1220], [480, 1190], [690, 1730], [1100, 1800],
  [1300, 1800], [1690, 1840], [2150, 1240], [1880, 1560], [610, 210], [1680, 220], [400, 920], [2160, 520]];
const AUTOS = [];
{
  const cols = ['#e34b4b', '#3a7bd5', '#f2f2f2', '#2d2d2d', '#f2c14e', '#8e9aa6', '#4caf7d'];
  let i = 0;
  for (let x = 1115; x < 1690; x += 72) {
    if ((x / 72 | 0) % 3 !== 1) AUTOS.push({ x, y: 728, w: 46, h: 64, color: cols[i++ % cols.length] });
    if ((x / 72 | 0) % 4 !== 2) AUTOS.push({ x, y: 888, w: 46, h: 64, color: cols[i++ % cols.length] });
  }
  AUTOS.push({ x: 2290, y: 300, w: 46, h: 70, color: '#3a7bd5', mov: 1 });
  AUTOS.push({ x: 2470, y: 1200, w: 46, h: 70, color: '#e34b4b', mov: -1 });
  AUTOS.push({ x: 2300, y: 1500, w: 46, h: 70, color: '#f2c14e', mov: 1.3 });
}
const FAROLES = [[1760, 600], [2180, 600], [1760, 960], [2180, 960], [1000, 960], [1430, 1500], [660, 1500], [1560, 700]];
const BANCOS = [[1820, 640], [2080, 640], [1000, 474], [1200, 474], [1380, 356], [860, 1650], [1600, 1545], [1050, 1645]];
const BASUREROS = [[1790, 660], [1240, 478], [880, 1600], [1830, 1545], [1320, 1645]];
const ARBUSTOS = [[1770, 545], [1840, 545], [2010, 545], [2080, 545], [1580, 1525], [1800, 1525], [1020, 1625], [1280, 1625],
  [660, 1590], [705, 1110], [875, 1110], [1520, 640], [930, 300], [1080, 560], [1400, 520]];
const JARDINERAS = [[1790, 940], [2150, 620], [1990, 940]];
const FUENTE_POS = { x: 1990, y: 830 };
const ASTA = { x: 2150, y: 780 };
const FLORES = [];
const MARIPOSAS = [];

const SOLIDOS_CAMPUS = [];
{
  const S = SOLIDOS_CAMPUS;
  for (const e of EDIFICIOS) S.push({ x: e.x, y: e.y, w: e.w, h: e.d });
  S.push(BARRIO);
  for (const a of AUTOS) if (!a.mov) S.push({ x: a.x + 2, y: a.y + 10, w: a.w - 4, h: a.h - 10 });
  for (const [x, y] of ARBOLES) S.push({ x: x - 9, y: y - 8, w: 18, h: 10 });
  for (const [x, y] of FAROLES) S.push({ x: x - 4, y: y - 4, w: 8, h: 6 });
  for (const [x, y] of BANCOS) S.push({ x: x - 22, y: y - 12, w: 44, h: 12 });
  for (const [x, y] of BASUREROS) S.push({ x: x - 7, y: y - 6, w: 14, h: 8 });
  for (const [x, y] of ARBUSTOS) S.push({ x: x - 13, y: y - 8, w: 26, h: 10 });
  for (const [x, y] of JARDINERAS) S.push({ x: x - 22, y: y - 10, w: 44, h: 14 });
  S.push({ x: FUENTE_POS.x - 40, y: FUENTE_POS.y - 18, w: 80, h: 30 });
  S.push({ x: ASTA.x - 4, y: ASTA.y - 4, w: 8, h: 6 });
}
function enSuelo(x, y, tipos) {
  return SUELOS.some((s) => tipos.includes(s.p) && x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h);
}

// ---------------------------------------------------------------------
//  Dibujo del suelo
// ---------------------------------------------------------------------
function dibujarSuelosCampus() {
  ctx.fillStyle = PAT.pasto; ctx.fillRect(0, 0, MAPA_W, MAPA_H);
  for (const s of SUELOS) {
    if (s.p === 'plaza' || s.p === 'vereda') { ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(s.x - 2, s.y - 2, s.w + 4, s.h + 4); }
    ctx.fillStyle = PAT[s.p]; ctx.fillRect(s.x, s.y, s.w, s.h);
    if (s.p === 'loma') {
      const g = ctx.createRadialGradient(s.x + s.w / 2, s.y + s.h / 2, 60, s.x + s.w / 2, s.y + s.h / 2, s.w / 1.6);
      g.addColorStop(0, 'rgba(255,255,220,.10)'); g.addColorStop(1, 'rgba(0,40,0,.08)');
      ctx.fillStyle = g; ctx.fillRect(s.x, s.y, s.w, s.h);
    }
    if (s.calle) {
      ctx.fillStyle = '#b9b5ab';
      if (s.calle === 'h') { ctx.fillRect(s.x, s.y - 5, s.w, 5); ctx.fillRect(s.x, s.y + s.h, s.w, 5); }
      else { ctx.fillRect(s.x - 5, s.y, 5, s.h); ctx.fillRect(s.x + s.w, s.y, 5, s.h); }
      ctx.fillStyle = '#8f8b82';
      if (s.calle === 'h') { ctx.fillRect(s.x, s.y - 1, s.w, 1); ctx.fillRect(s.x, s.y + s.h + 4, s.w, 1); }
      else { ctx.fillRect(s.x - 1, s.y, 1, s.h); ctx.fillRect(s.x + s.w + 4, s.y, 1, s.h); }
      ctx.fillStyle = '#efe9c9';
      if (s.calle === 'h') for (let x = s.x + 10; x < s.x + s.w; x += 60) ctx.fillRect(x, s.y + s.h / 2 - 2, 30, 4);
      else for (let y = s.y + 10; y < s.y + s.h; y += 60) ctx.fillRect(s.x + s.w / 2 - 2, y, 4, 30);
    }
    if (s.parqueo) {
      ctx.fillStyle = '#b9b5ab'; ctx.fillRect(s.x - 5, s.y - 5, s.w + 10, 5); ctx.fillRect(s.x - 5, s.y + s.h, s.w + 10, 5);
      ctx.fillStyle = '#e8e8e8';
      for (let x = s.x + 14; x < s.x + s.w; x += 72) { ctx.fillRect(x - 6, s.y + 8, 3, 80); ctx.fillRect(x - 6, s.y + s.h - 88, 3, 80); }
      ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.font = `700 26px ${PIXEL}`; ctx.textAlign = 'center';
      ctx.fillText('P', s.x + s.w - 30, s.y + s.h / 2 + 9);
    }
    if (s.cancha) {
      ctx.fillStyle = 'rgba(0,0,0,.07)';
      for (let y = s.y; y < s.y + s.h; y += 60) ctx.fillRect(s.x, y, s.w, 30);
      ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 4;
      ctx.strokeRect(s.x + 20, s.y + 20, s.w - 40, s.h - 40);
      ctx.beginPath(); ctx.moveTo(s.x + 20, s.y + s.h / 2); ctx.lineTo(s.x + s.w - 20, s.y + s.h / 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(s.x + s.w / 2, s.y + s.h / 2, 56, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeRect(s.x + s.w / 2 - 90, s.y + 20, 180, 70); ctx.strokeRect(s.x + s.w / 2 - 90, s.y + s.h - 90, 180, 70);
      // arcos
      for (const yy of [s.y + 14, s.y + s.h - 14]) {
        ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(s.x + s.w / 2 - 36, yy + 2, 72, 6);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(s.x + s.w / 2 - 38, yy - 6, 76, 4); ctx.fillRect(s.x + s.w / 2 - 38, yy - 6, 4, 12); ctx.fillRect(s.x + s.w / 2 + 34, yy - 6, 4, 12);
      }
    }
    if (s.avenida) {
      ctx.fillStyle = '#f2c14e';
      for (let y = 0; y < MAPA_H; y += 50) { ctx.fillRect(s.x + s.w / 2 - 6, y, 4, 28); ctx.fillRect(s.x + s.w / 2 + 2, y, 4, 28); }
      ctx.fillStyle = '#e9e9e9';
      for (let y = 0; y < MAPA_H; y += 70) { ctx.fillRect(s.x + s.w / 4, y, 3, 36); ctx.fillRect(s.x + s.w * 3 / 4, y, 3, 36); }
      ctx.save(); ctx.translate(s.x + 60, 1100); ctx.rotate(-Math.PI / 2); ctx.globalAlpha = 0.5;
      ctx.font = `700 22px ${PIXEL}`; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('AV. RUMICHACA', 0, 0); ctx.restore();
    }
  }
  // Pasos de cebra
  ctx.fillStyle = 'rgba(245,245,240,.9)';
  for (const cx of [820, 1300, 1900]) for (let i = 0; i < 6; i++) ctx.fillRect(cx - 30 + i * 11, 986, 6, 68);
  for (const cy of [1300, 1700]) for (let i = 0; i < 6; i++) ctx.fillRect(1446, cy - 30 + i * 11, 68, 6);
  // El barrio
  ctx.fillStyle = '#9b9a8c'; ctx.fillRect(BARRIO.x, BARRIO.y, BARRIO.w, BARRIO.h);
  ctx.fillStyle = '#b4b2a4';
  for (let y = 0; y < BARRIO.h; y += 110) ctx.fillRect(0, y + 100, BARRIO.w, 12);
  for (let x = 0; x < BARRIO.w; x += 120) ctx.fillRect(x + 110, 0, 10, BARRIO.h);
}

function muros() {
  ctx.fillStyle = '#a8a08f'; ctx.fillRect(0, BARRIO.h - 6, BARRIO.w, 14); ctx.fillRect(BARRIO.w - 6, 0, 14, BARRIO.h + 8);
  ctx.fillStyle = '#c9c1ae'; ctx.fillRect(0, BARRIO.h - 10, BARRIO.w, 5); ctx.fillRect(BARRIO.w - 10, 0, 5, BARRIO.h);
}
function rejaEste() {
  const x = LIMITE_ESTE;
  ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.fillRect(x + 4, 0, 6, MAPA_H);
  ctx.fillStyle = '#3b4a5a';
  for (let y = 0; y < MAPA_H; y += 12) ctx.fillRect(x, y - 26, 3, 30);
  for (let y = 0; y < MAPA_H; y += 200) { ctx.fillStyle = '#d8d3c6'; ctx.fillRect(x - 6, y - 40, 16, 44); ctx.fillStyle = '#b7b1a2'; ctx.fillRect(x - 6, y - 40, 16, 4); }
}
function puertaPrincipal() {
  const x = LIMITE_ESTE, y = 830;
  ctx.fillStyle = '#d8d3c6'; ctx.fillRect(x - 10, y - 90, 20, 100); ctx.fillRect(x - 10, y + 50, 20, 100);
  ctx.fillStyle = '#1f3f8c'; rr(x - 64, y - 134, 128, 38, 6); ctx.fill();
  ctx.fillStyle = '#ffd23f'; ctx.fillRect(x - 58, y - 102, 116, 3);
  texto('UPS · CAMPUS SUR', x, y - 110, 12, '#fff');
}

// ---------------------------------------------------------------------
//  Edificios con más detalle
// ---------------------------------------------------------------------
function ventana(x, y, w, h, oscura) {
  ctx.fillStyle = oscura ? '#2a2a33' : '#dcd8cf'; ctx.fillRect(x - 2, y - 2, w + 4, h + 4);
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, oscura ? '#6b8fc4' : '#9cc3e0'); g.addColorStop(1, oscura ? '#2b4366' : '#4a6f93');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(x + 2, y + 2, 2, h - 6); ctx.fillRect(x + 4, y + 2, 2, 4);
  ctx.fillStyle = oscura ? '#24242c' : '#c7c2b6'; ctx.fillRect(x + w / 2 - 1, y, 2, h);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x - 3, y + h + 2, w + 6, 3);
  ctx.fillStyle = oscura ? '#5a5a66' : '#ffffff'; ctx.fillRect(x - 3, y + h + 1, w + 6, 2);
}
function dibujarEdificio(e) {
  const top = e.y - e.h, base = e.y + e.d, frente = base - e.h;
  const oscura = e.pared === '#4a4a55';
  // Sombra en el suelo
  ctx.fillStyle = 'rgba(15,35,15,.22)';
  ctx.beginPath(); ctx.moveTo(e.x + e.w, top + 10); ctx.lineTo(e.x + e.w + 28, top + 34); ctx.lineTo(e.x + e.w + 28, base + 14);
  ctx.lineTo(e.x + 18, base + 14); ctx.lineTo(e.x + 4, base); ctx.lineTo(e.x + e.w, base); ctx.closePath(); ctx.fill();

  // Pared del frente
  ctx.fillStyle = e.pared; ctx.fillRect(e.x, frente, e.w, e.h);
  const g = ctx.createLinearGradient(0, frente, 0, base);
  g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,.12)');
  ctx.fillStyle = g; ctx.fillRect(e.x, frente, e.w, e.h);
  if (e.casa) {
    ctx.fillStyle = '#7fa6c9'; ctx.fillRect(e.x + 8, frente + 12, 14, 12); ctx.fillRect(e.x + e.w - 22, frente + 12, 14, 12);
    ctx.fillStyle = '#fff'; ctx.fillRect(e.x + 8, frente + 24, 14, 2); ctx.fillRect(e.x + e.w - 22, frente + 24, 14, 2);
    ctx.fillStyle = '#8a5a3c'; ctx.fillRect(e.x + e.w / 2 - 7, base - 22, 14, 22);
    ctx.fillStyle = '#ffd23f'; ctx.fillRect(e.x + e.w / 2 + 3, base - 12, 2, 2);
  } else if (e.vidrio) {
    const gv = ctx.createLinearGradient(e.x, frente, e.x + e.w, base);
    gv.addColorStop(0, '#8fb6d4'); gv.addColorStop(0.5, '#4f7496'); gv.addColorStop(1, '#8fb6d4');
    ctx.fillStyle = gv; ctx.fillRect(e.x + 8, frente + 10, e.w - 16, e.h - 22);
    ctx.fillStyle = '#e6e6e0';
    for (let x = e.x + 8; x <= e.x + e.w - 8; x += 22) ctx.fillRect(x, frente + 10, 2, e.h - 22);
    for (let y = frente + 10; y < base - 12; y += 26) ctx.fillRect(e.x + 8, y, e.w - 16, 2);
    ctx.fillStyle = 'rgba(255,255,255,.25)';
    ctx.beginPath(); ctx.moveTo(e.x + 20, frente + 10); ctx.lineTo(e.x + 44, frente + 10); ctx.lineTo(e.x + 14, base - 12); ctx.lineTo(e.x + 8, base - 12); ctx.closePath(); ctx.fill();
  } else {
    // Pilastras
    for (let x = e.x; x <= e.x + e.w - 6; x += 64) {
      ctx.fillStyle = 'rgba(0,0,0,.07)'; ctx.fillRect(x, frente, 6, e.h);
      ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x, frente, 1, e.h);
    }
    // Pisos y ventanas
    const pisos = Math.max(1, Math.floor((e.h - 26) / 36));
    const pw = e.puerta ? e.x + e.w * e.puerta : -999;
    for (let p = 0; p < pisos; p++) {
      const y = frente + 12 + p * 36;
      if (p > 0) { ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(e.x, y - 8, e.w, 2); }
      for (let x = e.x + 14; x + 18 < e.x + e.w - 8; x += 30) {
        if (p === pisos - 1 && Math.abs(x + 9 - pw) < 46) continue;
        ventana(x, y, 18, 20, oscura);
      }
    }
    // Zócalo
    ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(e.x, base - 8, e.w, 8);
    ctx.fillStyle = 'rgba(255,255,255,.15)'; ctx.fillRect(e.x, base - 9, e.w, 1);
  }
  if (e.puerta) {
    const px = e.x + e.w * e.puerta;
    // Escalones
    ctx.fillStyle = '#d7d1c4'; ctx.fillRect(px - 32, base, 64, 5); ctx.fillStyle = '#c3bcad'; ctx.fillRect(px - 36, base + 5, 72, 5);
    // Puerta de vidrio doble
    ctx.fillStyle = '#2c3440'; ctx.fillRect(px - 24, base - 42, 48, 42);
    const gp = ctx.createLinearGradient(0, base - 40, 0, base);
    gp.addColorStop(0, '#ffe7a8'); gp.addColorStop(1, '#d9a25a');
    ctx.fillStyle = gp; ctx.fillRect(px - 21, base - 39, 19, 39); ctx.fillRect(px + 2, base - 39, 19, 39);
    ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(px - 19, base - 37, 2, 30); ctx.fillRect(px + 4, base - 37, 2, 30);
    ctx.fillStyle = '#c9c9c9'; ctx.fillRect(px - 5, base - 22, 2, 8); ctx.fillRect(px + 3, base - 22, 2, 8);
    // Marquesina
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(px - 36, base - 44, 72, 6);
    ctx.fillStyle = e.borde; ctx.fillRect(px - 38, base - 54, 76, 10);
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(px - 38, base - 54, 76, 2);
    ctx.fillStyle = '#fff2b8'; ctx.fillRect(px - 3, base - 44, 6, 2);
    // Letrero
    if (e.nombre) {
      ctx.font = `700 10px ${PIXEL}`; const tw = ctx.measureText(e.nombre.toUpperCase()).width + 10;
      ctx.fillStyle = '#1f3f8c'; ctx.fillRect(px - tw / 2, base - 68, tw, 13);
      texto(e.nombre.toUpperCase(), px, base - 58, 10, '#fff');
    }
  }

  // Techo
  ctx.fillStyle = e.borde;
  if (e.redondo) { rr(e.x - 4, top - 4, e.w + 8, e.d + 8, 62); ctx.fill(); ctx.fillStyle = e.techo; rr(e.x + 2, top + 2, e.w - 4, e.d - 4, 58); ctx.fill(); }
  else { ctx.fillRect(e.x - 4, top - 4, e.w + 8, e.d + 8); ctx.fillStyle = e.techo; ctx.fillRect(e.x + 2, top + 2, e.w - 4, e.d - 4); }
  if (e.tejas) {
    const vertical = e.d > e.w;
    ctx.fillStyle = 'rgba(0,0,0,.13)';
    if (vertical) for (let y = top + 10; y < top + e.d; y += 12) ctx.fillRect(e.x + 2, y, e.w - 4, 3);
    else for (let x = e.x + 10; x < e.x + e.w; x += 12) ctx.fillRect(x, top + 2, 3, e.d - 4);
    ctx.fillStyle = 'rgba(255,255,255,.08)';
    if (vertical) for (let y = top + 6; y < top + e.d; y += 12) ctx.fillRect(e.x + 2, y, e.w - 4, 2);
    // Sombra de un lado del tejado (dos aguas)
    ctx.fillStyle = 'rgba(0,0,0,.12)';
    if (vertical) ctx.fillRect(e.x + e.w / 2, top + 2, e.w / 2 - 2, e.d - 4); else ctx.fillRect(e.x + 2, top + e.d / 2, e.w - 4, e.d / 2 - 2);
    ctx.fillStyle = 'rgba(255,255,255,.25)';
    if (vertical) ctx.fillRect(e.x + e.w / 2 - 3, top, 6, e.d); else ctx.fillRect(e.x, top + e.d / 2 - 3, e.w, 6);
  } else if (!e.casa) {
    // Techo plano con grava, borde y equipos
    ctx.globalAlpha = 0.35; ctx.fillStyle = PAT.techoPlano;
    if (e.redondo) { rr(e.x + 2, top + 2, e.w - 4, e.d - 4, 58); ctx.fill(); } else ctx.fillRect(e.x + 2, top + 2, e.w - 4, e.d - 4);
    ctx.globalAlpha = 1;
    if (!e.redondo) {
      ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(e.x + 2, top + 2, e.w - 4, 4); ctx.fillRect(e.x + 2, top + 2, 4, e.d - 4);
      ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(e.x + 2, top + e.d - 6, e.w - 4, 4);
      const r = rng(e.x * 7 + e.y);
      for (let i = 0; i < 3; i++) {
        const ax = e.x + 18 + r() * (e.w - 70), ay = top + 18 + r() * (e.d - 60);
        if (e.claraboya && Math.abs(ax - (e.x + e.w / 2)) < 70) continue;
        caja(ax, ay + 18, 26, 18, 10, '#c9ccd1', '#9ea3aa');
        ctx.fillStyle = '#6d727a'; circulo(ax + 13, ay + 15, 5); ctx.fillStyle = '#8d929a'; circulo(ax + 13, ay + 15, 2);
      }
    }
  }
  if (e.casa) { ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(e.x + 2, top + e.d / 2, e.w - 4, e.d / 2 - 2); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(e.x, top + e.d / 2 - 2, e.w, 4); }
  if (e.claraboya) {
    const cx = e.x + e.w / 2, cy = top + e.d / 2;
    ctx.fillStyle = '#1d1d23'; ctx.fillRect(cx - 54, cy - 38, 108, 76);
    const gc = ctx.createLinearGradient(cx - 50, cy - 34, cx + 50, cy + 34);
    gc.addColorStop(0, '#6f9cf0'); gc.addColorStop(1, '#2c55b8');
    ctx.fillStyle = gc; ctx.fillRect(cx - 50, cy - 34, 100, 68);
    ctx.fillStyle = '#1d1d23'; for (let i = 1; i < 4; i++) ctx.fillRect(cx - 50 + i * 25, cy - 34, 2, 68); ctx.fillRect(cx - 50, cy - 1, 100, 2);
    ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(cx - 46, cy - 30, 18, 4);
  }
  if (e.redondo) {
    const cx = e.x + e.w / 2, cy = top + e.d / 2;
    ctx.fillStyle = e.borde; circulo(cx, cy, 46);
    const gr = ctx.createRadialGradient(cx - 12, cy - 12, 4, cx, cy, 42);
    gr.addColorStop(0, '#9cc0ff'); gr.addColorStop(1, '#2c55b8');
    ctx.fillStyle = gr; circulo(cx, cy, 42);
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 42, cy + Math.sin(a) * 42); ctx.stroke(); }
  }
  // Nombre en el techo
  if (e.nombre) {
    ctx.font = `700 ${e.mio ? 15 : 13}px ${PIXEL}`;
    const tx = e.x + e.w / 2, ty = e.redondo || e.claraboya ? top + e.d - 30 : top + e.d / 2 + 5;
    // Si el nombre no cabe en el techo, se parte en dos líneas
    let lineas = [e.nombre];
    if (ctx.measureText(e.nombre).width + 18 > e.w - 8 && e.nombre.includes(' ')) {
      const p = e.nombre.split(' '), k = Math.ceil(p.length / 2) - (p.length > 2 ? 1 : 0);
      lineas = [p.slice(0, k).join(' '), p.slice(k).join(' ')];
    }
    const tw = Math.max(...lineas.map((l) => ctx.measureText(l).width)) + 18, alto = 22 + (lineas.length - 1) * 18;
    ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(tx - tw / 2 + 2, ty - 14, tw, alto);
    ctx.fillStyle = e.mio ? '#ff4f97' : '#2b2440'; ctx.fillRect(tx - tw / 2, ty - 16, tw, alto);
    ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(tx - tw / 2, ty - 16, tw, 2);
    lineas.forEach((l, i) => texto(l, tx, ty + i * 18, e.mio ? 15 : 13, '#fff'));
    if (e.mio) { ctx.font = `700 22px ${FUENTE}`; ctx.fillText('💻', tx, ty + 34 + (lineas.length - 1) * 18); corazon(tx, ty - 44 + Math.sin(tiempo * 3) * 4, 28, '#ff4f97'); }
  }
}

// ---------------------------------------------------------------------
//  Decoración
// ---------------------------------------------------------------------
function dibujarArbol(x, y, i) {
  const rosa = i % 4 === 1; // arupos rosados, como los de Quito
  ctx.fillStyle = 'rgba(15,40,15,.25)'; elipse(x + 8, y + 2, 34, 11);
  ctx.fillStyle = '#5a3b26'; ctx.fillRect(x - 5, y - 32, 10, 32);
  ctx.fillStyle = '#7a5235'; ctx.fillRect(x - 5, y - 32, 4, 32);
  ctx.fillStyle = '#4a2f1e'; ctx.fillRect(x - 9, y - 4, 4, 4); ctx.fillRect(x + 5, y - 4, 4, 4);
  const c = rosa ? ['#a8416f', '#d65a92', '#f07cb0', '#ffb3d4'] : ['#22602f', '#2f7d3c', '#43a04d', '#6cc062'];
  ctx.fillStyle = c[0]; circulo(x, y - 56, 32); circulo(x - 18, y - 46, 22); circulo(x + 18, y - 48, 23);
  ctx.fillStyle = c[1]; circulo(x, y - 58, 28); circulo(x - 16, y - 48, 18); circulo(x + 16, y - 50, 19);
  ctx.fillStyle = c[2]; circulo(x - 7, y - 66, 16); circulo(x + 11, y - 62, 12); circulo(x - 18, y - 52, 9);
  ctx.fillStyle = c[3]; ctx.fillRect(x - 14, y - 78, 6, 6); ctx.fillRect(x - 4, y - 74, 4, 4); ctx.fillRect(x + 10, y - 70, 4, 4);
  if (rosa) { ctx.fillStyle = '#fff0f6'; ctx.fillRect(x - 20, y - 60, 3, 3); ctx.fillRect(x + 14, y - 54, 3, 3); ctx.fillRect(x + 2, y - 82, 3, 3); }
}
function dibujarAuto(a) {
  ctx.fillStyle = 'rgba(0,0,0,.22)'; rr(a.x + 4, a.y + 6, a.w, a.h, 8); ctx.fill();
  ctx.fillStyle = '#1e1e22'; ctx.fillRect(a.x - 2, a.y + 10, 4, 12); ctx.fillRect(a.x + a.w - 2, a.y + 10, 4, 12);
  ctx.fillRect(a.x - 2, a.y + a.h - 20, 4, 12); ctx.fillRect(a.x + a.w - 2, a.y + a.h - 20, 4, 12);
  ctx.fillStyle = a.color; rr(a.x, a.y, a.w, a.h, 9); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(a.x + 4, a.y + 4, 3, a.h - 8);
  ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(a.x + a.w - 6, a.y + 4, 3, a.h - 8);
  ctx.fillStyle = '#2a3440'; rr(a.x + 6, a.y + a.h * 0.22, a.w - 12, a.h * 0.56, 5); ctx.fill();
  ctx.fillStyle = a.color; ctx.fillRect(a.x + 7, a.y + a.h * 0.36, a.w - 14, a.h * 0.28);
  ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(a.x + 9, a.y + a.h * 0.38, a.w - 18, 3);
  ctx.fillStyle = '#8fc1e8'; ctx.fillRect(a.x + 9, a.y + a.h * 0.24, a.w - 18, 4);
  ctx.fillStyle = '#ffe9a0'; ctx.fillRect(a.x + 4, a.y + 1, 8, 3); ctx.fillRect(a.x + a.w - 12, a.y + 1, 8, 3);
  ctx.fillStyle = '#d6453d'; ctx.fillRect(a.x + 4, a.y + a.h - 4, 8, 3); ctx.fillRect(a.x + a.w - 12, a.y + a.h - 4, 8, 3);
}
function dibujarFarol(x, y) {
  ctx.fillStyle = 'rgba(0,0,0,.2)'; elipse(x + 3, y, 9, 3);
  ctx.fillStyle = '#2c3846'; ctx.fillRect(x - 4, y - 6, 8, 6); ctx.fillRect(x - 2, y - 72, 4, 70);
  ctx.fillStyle = '#4b5b6e'; ctx.fillRect(x - 2, y - 72, 1, 70);
  ctx.fillStyle = '#2c3846'; ctx.fillRect(x - 9, y - 78, 18, 6);
  ctx.fillStyle = '#fff4c2'; ctx.fillRect(x - 6, y - 72, 12, 4);
  ctx.fillStyle = 'rgba(255,240,170,.18)'; circulo(x, y - 68, 14);
}
function dibujarBanco(x, y) {
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(x - 22, y - 2, 46, 5);
  ctx.fillStyle = '#3a3f47'; ctx.fillRect(x - 20, y - 12, 3, 12); ctx.fillRect(x + 17, y - 12, 3, 12);
  ctx.fillStyle = '#8a5a35'; ctx.fillRect(x - 23, y - 26, 46, 8);
  ctx.fillStyle = '#b77a48'; ctx.fillRect(x - 23, y - 26, 46, 3);
  ctx.fillStyle = '#9b6a40'; ctx.fillRect(x - 23, y - 14, 46, 7);
  ctx.fillStyle = '#c98e58'; ctx.fillRect(x - 23, y - 14, 46, 2);
  ctx.fillStyle = 'rgba(0,0,0,.15)'; for (let i = -12; i <= 12; i += 12) ctx.fillRect(x + i, y - 14, 1, 7);
}
function dibujarBasurero(x, y) {
  ctx.fillStyle = 'rgba(0,0,0,.2)'; elipse(x + 2, y, 9, 3);
  ctx.fillStyle = '#2f7a4a'; ctx.fillRect(x - 7, y - 20, 14, 20);
  ctx.fillStyle = '#3f9a5e'; ctx.fillRect(x - 7, y - 20, 4, 20);
  ctx.fillStyle = '#245e39'; ctx.fillRect(x - 8, y - 23, 16, 4);
  ctx.fillStyle = '#fff'; ctx.fillRect(x - 2, y - 14, 4, 4);
}
function dibujarArbusto(x, y, i) {
  ctx.fillStyle = 'rgba(15,40,15,.22)'; elipse(x + 3, y + 1, 16, 5);
  ctx.fillStyle = '#245e2c'; circulo(x - 7, y - 9, 10); circulo(x + 7, y - 9, 10); circulo(x, y - 15, 11);
  ctx.fillStyle = '#358a3e'; circulo(x - 6, y - 11, 8); circulo(x + 6, y - 11, 8); circulo(x, y - 16, 9);
  ctx.fillStyle = '#57b25a'; ctx.fillRect(x - 6, y - 21, 4, 3); ctx.fillRect(x + 3, y - 18, 3, 3);
  if (i % 3 === 0) { ctx.fillStyle = '#ff8fb8'; ctx.fillRect(x - 9, y - 14, 3, 3); ctx.fillRect(x + 5, y - 20, 3, 3); ctx.fillRect(x + 8, y - 10, 3, 3); }
  if (i % 3 === 1) { ctx.fillStyle = '#ffe07a'; ctx.fillRect(x - 3, y - 12, 3, 3); ctx.fillRect(x + 7, y - 15, 3, 3); }
}
function dibujarJardinera(x, y) {
  caja(x - 22, y - 10, 44, 14, 14, '#7a5a3a', '#bdb6a7');
  ctx.fillStyle = '#a7a090'; ctx.fillRect(x - 22, y - 24, 44, 2);
  const cols = ['#ff6fa8', '#ffd23f', '#ffffff', '#b388ff'];
  for (let i = 0; i < 7; i++) {
    const fx = x - 18 + i * 6;
    ctx.fillStyle = '#3f8f3f'; ctx.fillRect(fx, y - 30, 2, 6);
    ctx.fillStyle = cols[i % 4]; ctx.fillRect(fx - 2, y - 33, 6, 4);
  }
}
function dibujarFuente(x, y) {
  ctx.fillStyle = 'rgba(0,0,0,.2)'; elipse(x + 4, y + 4, 46, 16);
  ctx.fillStyle = '#a9a294'; elipse(x, y, 44, 18);
  ctx.fillStyle = '#cfc8b8'; elipse(x, y - 4, 44, 16);
  ctx.fillStyle = '#3d8fd1'; elipse(x, y - 4, 36, 12);
  ctx.fillStyle = 'rgba(255,255,255,.35)';
  for (let i = 0; i < 3; i++) { const r = ((tiempo * 14 + i * 12) % 34); ctx.globalAlpha = 1 - r / 34; ctx.strokeStyle = '#d8f0ff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, y - 4, r, r / 3, 0, 0, Math.PI * 2); ctx.stroke(); }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#cfc8b8'; ctx.fillRect(x - 5, y - 30, 10, 26); ctx.fillStyle = '#b4ad9e'; ctx.fillRect(x + 1, y - 30, 4, 26);
  ctx.fillStyle = '#cfc8b8'; elipse(x, y - 30, 12, 4);
  ctx.fillStyle = '#9fd4ff';
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + tiempo * 2; const k = (tiempo * 3 + i / 6) % 1; ctx.fillRect(x + Math.cos(a) * 14 * k - 1, y - 34 - Math.sin(k * Math.PI) * 14 + k * 20, 3, 3); }
}
function dibujarAsta(x, y) {
  ctx.fillStyle = 'rgba(0,0,0,.2)'; elipse(x + 3, y, 8, 3);
  ctx.fillStyle = '#cfd3d8'; ctx.fillRect(x - 2, y - 120, 4, 120);
  const ond = (k) => Math.round(Math.sin(tiempo * 4 + k * 0.4) * 2);
  for (let k = 0; k < 40; k += 2) {
    const yy = y - 118 + ond(k);
    ctx.fillStyle = '#ffd100'; ctx.fillRect(x + 2 + k, yy, 2, 12);
    ctx.fillStyle = '#034ea2'; ctx.fillRect(x + 2 + k, yy + 12, 2, 6);
    ctx.fillStyle = '#ed1c24'; ctx.fillRect(x + 2 + k, yy + 18, 2, 6);
  }
}
function dibujarFlores() {
  for (const grupo of FLORES) {
    const [gx, gy] = grupo[0];
    if (gx < camX - 60 || gx > camX + SW / zoom + 60 || gy < camY - 40 || gy > camY + SH / zoom + 40) continue;
    for (const [x, y, c] of grupo) {
      ctx.fillStyle = '#3f8f3f'; ctx.fillRect(x, y, 2, 5);
      ctx.fillStyle = c; ctx.fillRect(x - 2, y - 2, 6, 2); ctx.fillRect(x, y - 4, 2, 6);
      ctx.fillStyle = '#ffe9a0'; ctx.fillRect(x, y - 2, 2, 2);
    }
  }
}
function dibujarMariposas() {
  for (const m of MARIPOSAS) {
    if (m.x < camX - 20 || m.x > camX + SW / zoom + 20) continue;
    const al = Math.abs(Math.sin(tiempo * 14 + m.f)) * 6 + 1;
    ctx.fillStyle = m.color;
    ctx.fillRect(m.x - al - 1, m.y - 3, al, 5); ctx.fillRect(m.x + 1, m.y - 3, al, 5);
    ctx.fillStyle = '#3a2a2a'; ctx.fillRect(m.x - 1, m.y - 4, 2, 7);
  }
}
function sombrasNubes() {
  ctx.fillStyle = 'rgba(10,30,40,.07)';
  for (let i = 0; i < 6; i++) {
    const x = ((tiempo * 10 + i * 530) % (MAPA_W + 800)) - 400, y = 200 + ((i * 397) % 1500);
    elipse(x, y, 160, 60); elipse(x + 110, y + 20, 110, 50); elipse(x - 90, y + 26, 90, 40);
  }
}
function minimapa() {
  const w = Math.min(170, SW * 0.28), h = w * (MAPA_H / LIMITE_ESTE), x = SW - w - 14, y = 62;
  const k = w / LIMITE_ESTE;
  ctx.save();
  ctx.fillStyle = '#2b2440'; ctx.fillRect(x - 6, y - 6, w + 12, h + 12);
  ctx.fillStyle = '#fffaf3'; ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
  ctx.fillStyle = '#4f8f43'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#6f6f76';
  for (const s of SUELOS) if (s.p === 'asfalto' && !s.avenida) ctx.fillRect(x + s.x * k, y + s.y * k, Math.max(2, s.w * k), Math.max(2, s.h * k));
  ctx.fillStyle = '#d8d1c2';
  for (const s of SUELOS) if (s.p === 'plaza') ctx.fillRect(x + s.x * k, y + s.y * k, s.w * k, s.h * k);
  ctx.fillStyle = '#7b7a70'; ctx.fillRect(x, y, BARRIO.w * k, BARRIO.h * k);
  for (const e of EDIFICIOS) { ctx.fillStyle = e.mio ? '#ff4f97' : e.techo; ctx.fillRect(x + e.x * k, y + e.y * k, e.w * k, e.d * k); }
  ctx.fillStyle = '#ffd23f';
  for (const v of velas) if (!v.tomada && v.lugar === 'campus') ctx.fillRect(x + v.x * k - 1, y + v.y * k - 1, 3, 3);
  for (const r of recuerdos) if (!r.visto && r.lugar === 'campus') corazon(x + r.x * k, y + r.y * k, 9, '#ff4f97');
  // Puertas con cosas adentro
  for (const e of EDIFICIOS) if (e.entra) {
    const faltan = velas.filter((v) => !v.tomada && v.lugar === e.entra).length + recuerdos.filter((r) => !r.visto && r.lugar === e.entra).length;
    if (faltan) { ctx.fillStyle = '#ffd23f'; circulo(x + (e.x + e.w * e.puerta) * k, y + (e.y + e.d) * k, 3); }
  }
  ctx.fillStyle = '#fff'; ctx.strokeStyle = '#ff4f97'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x + P.x * k, y + P.y * k, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------------
//  La escena del campus
// ---------------------------------------------------------------------
ESCENAS.campus = {
  id: 'campus', nombre: 'Campus Sur', w: MAPA_W, h: MAPA_H, fondo: '#4f8f43', exterior: true,
  limite: { x0: 14, y0: 20, x1: LIMITE_ESTE - 10, y1: MAPA_H - 4 },
  solidos: SOLIDOS_CAMPUS,
  puertas: EDIFICIOS.filter((e) => e.entra).map((e) => {
    const px = e.x + e.w * e.puerta, base = e.y + e.d;
    return { x: px - 24, y: base, w: 48, h: 16, sube: true, a: e.entra, nombre: e.nombre, px, py: base,
      vuelta: { x: px, y: base + 40, dir: 'abajo' } };
  }),
  suelo() { dibujarSuelosCampus(); dibujarFlores(); rejaEste(); },
  objetos(lista, visible) {
    for (const e of EDIFICIOS) lista.push([e.y + e.d, () => dibujarEdificio(e)]);
    for (const e of CASAS) lista.push([e.y + e.d, () => dibujarEdificio(e)]);
    lista.push([BARRIO.h + 1, muros]);
    ARBOLES.forEach(([x, y], i) => { if (visible(x, y)) lista.push([y, () => dibujarArbol(x, y, i)]); });
    for (const a of AUTOS) lista.push([a.y + a.h, () => dibujarAuto(a)]);
    for (const [x, y] of FAROLES) lista.push([y, () => dibujarFarol(x, y)]);
    for (const [x, y] of BANCOS) if (visible(x, y)) lista.push([y, () => dibujarBanco(x, y)]);
    for (const [x, y] of BASUREROS) if (visible(x, y)) lista.push([y, () => dibujarBasurero(x, y)]);
    ARBUSTOS.forEach(([x, y], i) => { if (visible(x, y)) lista.push([y, () => dibujarArbusto(x, y, i)]); });
    for (const [x, y] of JARDINERAS) if (visible(x, y)) lista.push([y + 4, () => dibujarJardinera(x, y)]);
    lista.push([FUENTE_POS.y + 12, () => dibujarFuente(FUENTE_POS.x, FUENTE_POS.y)]);
    lista.push([ASTA.y, () => dibujarAsta(ASTA.x, ASTA.y)]);
    lista.push([900, puertaPrincipal]);
  },
  encima() { dibujarMariposas(); sombrasNubes(); },
  hud() { minimapa(); },
  actualizar(dt) {
    for (const a of AUTOS) if (a.mov) { a.y += a.mov * 140 * dt; if (a.y > MAPA_H + 80) a.y = -80; if (a.y < -80) a.y = MAPA_H + 80; }
    for (const m of MARIPOSAS) {
      m.a += (Math.sin(tiempo * 0.7 + m.f) * 1.5) * dt;
      m.x += Math.cos(m.a) * 30 * dt; m.y += Math.sin(m.a) * 22 * dt;
      if (m.x < 620 || m.x > 2180 || m.y < 160 || m.y > 1880) m.a += Math.PI;
    }
  },
};

// Flores y mariposas (después de definir los sólidos)
{
  const r = rng(77);
  const colores = ['#ff6fa8', '#ffd23f', '#ffffff', '#b388ff', '#ff9f5a', '#ff4f6d'];
  let n = 0;
  while (FLORES.length < 80 && n++ < 3000) {
    const x = 600 + r() * 1590, y = 150 + r() * 1740;
    if (!libre(x, y, 16, ESCENAS.campus) || enSuelo(x, y, ['asfalto', 'plaza', 'vereda', 'cancha'])) continue;
    const f = [];
    for (let i = 0; i < 6; i++) f.push([x + (r() - 0.5) * 40, y + (r() - 0.5) * 18, colores[(r() * colores.length) | 0]]);
    FLORES.push(f);
  }
  for (let i = 0; i < 12; i++)
    MARIPOSAS.push({ x: 650 + Math.random() * 1500, y: 200 + Math.random() * 1600, a: Math.random() * 6, f: Math.random() * 6,
      color: ['#ff8fb8', '#ffd23f', '#9ec9ff', '#c7a6ff', '#ffffff'][i % 5] });
}
