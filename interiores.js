'use strict';
// =====================================================================
//  INTERIORES DE LOS BLOQUES (misma vista 3/4: pared al fondo, piso)
// =====================================================================
const PARED = 130;

// ---------- Muebles ----------
function mesa(x, y, w, d, h, top, canto, pata = '#4b5563') {
  ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(x + 3, y + d - 3, w, 6);
  ctx.fillStyle = pata;
  ctx.fillRect(x + 3, y + d - h + 4, 3, h - 4); ctx.fillRect(x + w - 6, y + d - h + 4, 3, h - 4);
  ctx.fillStyle = top; ctx.fillRect(x, y - h, w, d);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x, y - h, w, 2);
  ctx.fillStyle = canto; ctx.fillRect(x, y + d - h, w, 5);
}
function silla(x, y, w, color) {
  ctx.fillStyle = 'rgba(0,0,0,.16)'; ctx.fillRect(x + 2, y + 12, w, 4);
  ctx.fillStyle = '#3b4250'; ctx.fillRect(x + 2, y, 2, 14); ctx.fillRect(x + w - 4, y, 2, 14);
  ctx.fillStyle = color; ctx.fillRect(x, y - 4, w, 8);
  ctx.fillStyle = oscurecer(color, 0.75); ctx.fillRect(x, y + 4, w, 2);
  ctx.fillStyle = oscurecer(color, 0.85); ctx.fillRect(x + 1, y - 2 + 4, w - 2, 0);
  ctx.fillStyle = color; ctx.fillRect(x, y - 16, w, 9);
  ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(x, y - 16, w, 2);
  ctx.fillStyle = '#3b4250'; ctx.fillRect(x + 3, y - 7, 2, 4); ctx.fillRect(x + w - 5, y - 7, 2, 4);
}
function libroColores(x, y, w, h, seed) {
  const r = rng(seed); const cols = ['#c0392b', '#2b6cb0', '#f2c14e', '#4caf7d', '#8e5bd6', '#e67e22', '#ff8fb8', '#34495e', '#16a085'];
  let cx = x;
  while (cx < x + w - 3) {
    const bw = 3 + ((r() * 4) | 0), bh = h - ((r() * 5) | 0);
    ctx.fillStyle = cols[(r() * cols.length) | 0]; ctx.fillRect(cx, y + h - bh, Math.min(bw, x + w - cx), bh);
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(cx, y + h - bh + 2, 1, bh - 4);
    cx += bw + (r() < 0.12 ? 3 : 0);
  }
}
function estante(x, y, w, d, h) {
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(x + 4, y + d - 2, w, 6);
  ctx.fillStyle = '#6b4428'; ctx.fillRect(x, y + d - h, w, h);
  ctx.fillStyle = '#8a5a35'; ctx.fillRect(x, y - h, w, d);
  ctx.fillStyle = '#a06c42'; ctx.fillRect(x, y - h, w, 2);
  const filas = Math.floor((h - 8) / 22);
  for (let i = 0; i < filas; i++) {
    const fy = y + d - h + 4 + i * 22;
    ctx.fillStyle = '#3e2716'; ctx.fillRect(x + 4, fy, w - 8, 18);
    libroColores(x + 5, fy + 1, w - 10, 17, x + y + i * 31);
    ctx.fillStyle = '#7a4e2e'; ctx.fillRect(x + 2, fy + 18, w - 4, 3);
  }
}
function pantallaPC(mx, my, k) {
  ctx.fillStyle = '#1f232b'; ctx.fillRect(mx - 16, my - 22, 32, 22);
  const modo = k % 4;
  const g = ctx.createLinearGradient(0, my - 20, 0, my - 2);
  if (modo === 0) { g.addColorStop(0, '#ff9ccc'); g.addColorStop(1, '#ff4f97'); }
  else if (modo === 1) { g.addColorStop(0, '#2a3b5a'); g.addColorStop(1, '#16213a'); }
  else if (modo === 2) { g.addColorStop(0, '#79d0ff'); g.addColorStop(1, '#3a7bd5'); }
  else { g.addColorStop(0, '#1d2b22'); g.addColorStop(1, '#0f1a14'); }
  ctx.fillStyle = g; ctx.fillRect(mx - 14, my - 20, 28, 17);
  if (modo === 0) corazon(mx, my - 11 + Math.sin(tiempo * 4 + k) * 1.5, 11, '#fff');
  if (modo === 1 || modo === 3) {
    ctx.fillStyle = modo === 1 ? '#8fd3ff' : '#6dff9c';
    for (let i = 0; i < 4; i++) { const l = 6 + ((k * 7 + i * 5 + Math.floor(tiempo * 2)) % 14); ctx.fillRect(mx - 12 + (i % 2) * 3, my - 18 + i * 4, l, 2); }
  }
  if (modo === 2) { ctx.fillStyle = '#fff'; ctx.fillRect(mx - 10, my - 16, 8, 6); ctx.fillStyle = '#ffd23f'; ctx.fillRect(mx + 2, my - 16, 8, 6); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(mx - 10, my - 8, 20, 2); }
  ctx.fillStyle = 'rgba(255,255,255,.15)'; ctx.fillRect(mx - 14, my - 20, 28, 3);
  ctx.fillStyle = '#2b2f38'; ctx.fillRect(mx - 3, my, 6, 4); ctx.fillRect(mx - 8, my + 3, 16, 2);
}
function mesaPC(x, y, w, d, h, n, seed) {
  mesa(x, y, w, d, h, '#e8e4dc', '#b8b2a6', '#596273');
  const paso = w / n;
  for (let i = 0; i < n; i++) {
    const mx = x + paso * (i + 0.5);
    pantallaPC(mx, y - h + 14, seed + i);
    ctx.fillStyle = '#3b3f48'; ctx.fillRect(mx - 12, y - h + 20, 24, 6);
    ctx.fillStyle = '#5a5f6b'; for (let k = 0; k < 5; k++) ctx.fillRect(mx - 11 + k * 5, y - h + 21, 3, 1);
    ctx.fillStyle = '#d9d9d9'; ctx.fillRect(mx + 15, y - h + 21, 4, 5);
    silla(mx - 10, y + d + 8, 20, ['#3a7bd5', '#e34b4b', '#2d2d33'][(seed + i) % 3]);
  }
}
function pupitre(x, y, i) {
  mesa(x, y, 80, 30, 26, '#d4ab7a', '#a87d50', '#55606e');
  ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 10, y - 22, 18, 12);
  ctx.fillStyle = '#9db7d6'; for (let k = 0; k < 4; k++) ctx.fillRect(x + 12, y - 20 + k * 3, 14, 1);
  if (i % 2) { ctx.fillStyle = ['#e34b4b', '#3a7bd5', '#4caf7d'][i % 3]; ctx.fillRect(x + 50, y - 20, 16, 10); }
  ctx.fillStyle = '#2b2b33'; ctx.fillRect(x + 34, y - 16, 10, 2);
  silla(x + 25, y + 46, 30, '#3a6fb0');
}
function butacas(x, y, n) {
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(x, y + 20, n * 26, 6);
  for (let i = 0; i < n; i++) {
    const sx = x + i * 26;
    ctx.fillStyle = '#5a1420'; ctx.fillRect(sx + 2, y - 2, 20, 22);
    ctx.fillStyle = '#9c2333'; rr(sx, y - 26, 24, 30, 5); ctx.fill();
    ctx.fillStyle = '#b83244'; rr(sx + 3, y - 23, 18, 20, 4); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(sx + 5, y - 22, 10, 2);
    ctx.fillStyle = '#3a3a44'; ctx.fillRect(sx + 23, y - 10, 3, 26);
  }
}
function globo(x, y, color, k) {
  const fx = x + Math.sin(tiempo * 1.6 + k) * 3, fy = y + Math.sin(tiempo * 2 + k * 2) * 3;
  ctx.strokeStyle = 'rgba(80,60,70,.6)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(fx, fy + 14); ctx.quadraticCurveTo(fx + 4, fy + 30, x, y + 44); ctx.stroke();
  ctx.fillStyle = color; elipse(fx, fy, 11, 14);
  ctx.fillStyle = 'rgba(255,255,255,.45)'; elipse(fx - 4, fy - 5, 3, 4);
  ctx.fillStyle = color; ctx.fillRect(fx - 2, fy + 13, 4, 3);
}
function banderines(x0, x1, y, n) {
  ctx.strokeStyle = 'rgba(60,40,50,.7)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo((x0 + x1) / 2, y + 24, x1, y); ctx.stroke();
  const cols = ['#ff4f97', '#ffd23f', '#5ec8ff', '#7ee081', '#b388ff', '#ff9f5a'];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, x = x0 + (x1 - x0) * t, yy = y + 2 * t * (1 - t) * 24;
    ctx.fillStyle = cols[i % cols.length];
    ctx.beginPath(); ctx.moveTo(x - 9, yy); ctx.lineTo(x + 9, yy); ctx.lineTo(x, yy + 16); ctx.closePath(); ctx.fill();
  }
}
function ventanaPared(x, y, w, h) {
  ctx.fillStyle = '#cfc8ba'; ctx.fillRect(x - 5, y - 5, w + 10, h + 12);
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#8ecdf5'); g.addColorStop(1, '#d6efff');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  // montañas de Quito
  ctx.fillStyle = '#7d9c8a';
  ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x + w * 0.25, y + h * 0.45); ctx.lineTo(x + w * 0.45, y + h * 0.7); ctx.lineTo(x + w * 0.7, y + h * 0.35); ctx.lineTo(x + w, y + h * 0.8); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f4f4f4'; ctx.fillRect(x + w * 0.68, y + h * 0.36, 6, 3);
  ctx.fillStyle = '#fff'; elipse(x + w * 0.3, y + h * 0.2, 12, 4);
  ctx.fillStyle = '#cfc8ba'; ctx.fillRect(x + w / 2 - 2, y, 4, h); ctx.fillRect(x, y + h / 2 - 2, w, 4);
  ctx.fillStyle = '#eee8dc'; ctx.fillRect(x - 7, y + h + 4, w + 14, 4);
}

// ---------- Cuarto genérico ----------
function crearCuarto(c) {
  const A = c.alto || PARED;
  const esc = {
    id: c.id, nombre: c.nombre, w: c.w, h: c.h, fondo: '#1a1222', interior: true,
    limite: { x0: 30, y0: A + 14, x1: c.w - 30, y1: c.h - 12 },
    solidos: [], muebles: c.muebles, salidaX: c.salidaX,
    entrada: { x: c.salidaX, y: c.h - 46, dir: 'arriba' },
    puertas: [{ x: c.salidaX - 34, y: c.h - 26, w: 68, h: 30, baja: true, a: 'campus', desde: c.id }],
    suelo() {
      // Piso
      ctx.fillStyle = PAT[c.piso]; ctx.fillRect(0, A, c.w, c.h - A);
      if (c.alfombra) { ctx.fillStyle = PAT.alfombra; ctx.fillRect(c.alfombra[0], c.alfombra[1], c.alfombra[2], c.alfombra[3]); }
      if (c.decorarPiso) c.decorarPiso();
      // Luz del techo sobre el piso
      for (const [lx, ly] of c.luces || []) {
        const g = ctx.createRadialGradient(lx, ly, 10, lx, ly, 170);
        g.addColorStop(0, 'rgba(255,244,214,.22)'); g.addColorStop(1, 'rgba(255,244,214,0)');
        ctx.fillStyle = g; ctx.fillRect(lx - 170, ly - 170, 340, 340);
      }
      // Sombra junto a las paredes
      let g = ctx.createLinearGradient(0, A, 0, A + 30);
      g.addColorStop(0, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, A, c.w, 30);
      g = ctx.createLinearGradient(0, 0, 24, 0); g.addColorStop(0, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(0, A, 24, c.h - A);
      g = ctx.createLinearGradient(c.w, 0, c.w - 24, 0); g.addColorStop(0, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(c.w - 24, A, 24, c.h - A);
      // Pared del fondo
      ctx.fillStyle = c.pared; ctx.fillRect(0, 0, c.w, A);
      g = ctx.createLinearGradient(0, 0, 0, A);
      g.addColorStop(0, 'rgba(0,0,0,.14)'); g.addColorStop(0.3, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.06)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, c.w, A);
      ctx.fillStyle = c.zocalo; ctx.fillRect(0, A - 12, c.w, 12);
      ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(0, A - 12, c.w, 2);
      c.decorarPared();
      // Tapa de las paredes (vista desde arriba)
      ctx.fillStyle = c.tope; ctx.fillRect(-18, -18, c.w + 36, 18); ctx.fillRect(-18, -18, 18, c.h + 36); ctx.fillRect(c.w, -18, 18, c.h + 36);
      ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(-18, -18, c.w + 36, 2);
      // Tapete de la salida
      const sx = c.salidaX;
      ctx.fillStyle = '#6b2149'; ctx.fillRect(sx - 34, c.h - 30, 68, 26);
      ctx.fillStyle = '#ff8fb8'; ctx.fillRect(sx - 30, c.h - 26, 60, 18);
      ctx.fillStyle = '#6b2149'; ctx.fillRect(sx - 26, c.h - 22, 52, 10);
      corazon(sx, c.h - 17, 9, '#ff8fb8');
    },
    objetos(lista) {
      for (const m of c.muebles) lista.push([m.y + m.d, () => m.dibujar(m)]);
      lista.push([c.h + 999, () => {
        // Pared de adelante (solo se ve el borde) con el hueco de la puerta
        const sx = c.salidaX;
        ctx.fillStyle = c.tope;
        ctx.fillRect(-18, c.h, sx - 34 + 18, 18); ctx.fillRect(sx + 34, c.h, c.w - sx - 34 + 18, 18);
        ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(-18, c.h, sx - 34 + 18, 2); ctx.fillRect(sx + 34, c.h, c.w - sx - 34 + 18, 2);
        ctx.fillStyle = '#ffe7a8'; ctx.globalAlpha = 0.5 + Math.sin(tiempo * 3) * 0.2; ctx.fillRect(sx - 34, c.h + 2, 68, 14); ctx.globalAlpha = 1;
        ctx.fillStyle = '#2f9e57'; ctx.fillRect(sx - 30, c.h + 20, 60, 14);
        texto('SALIDA ▼', sx, c.h + 31, 10, '#fff');
      }]);
    },
    encima() { if (c.encima) c.encima(); },
  };
  for (const m of c.muebles) esc.solidos.push(m.solido || { x: m.x, y: m.y, w: m.w, h: m.d });
  // Paredes y hueco de la puerta
  esc.solidos.push({ x: -50, y: c.h, w: c.salidaX - 34 + 50, h: 60 }, { x: c.salidaX + 34, y: c.h, w: c.w, h: 60 });
  return esc;
}

// ---------- Bloque A: el aula de nivelación ----------
{
  const muebles = [
    { x: 300, y: 160, w: 150, d: 40, dibujar: (m) => {
      mesa(m.x, m.y, m.w, m.d, 34, '#9c6b43', '#7a4e2e', '#3e2716');
      ctx.fillStyle = '#fff'; ctx.fillRect(m.x + 18, m.y - 30, 26, 16); ctx.fillStyle = '#3a7bd5'; ctx.fillRect(m.x + 20, m.y - 28, 22, 2);
      ctx.fillStyle = '#2d2d33'; ctx.fillRect(m.x + 70, m.y - 32, 34, 22); ctx.fillStyle = '#8fd3ff'; ctx.fillRect(m.x + 72, m.y - 30, 30, 15);
      ctx.fillStyle = '#e34b4b'; ctx.fillRect(m.x + 118, m.y - 28, 6, 10); ctx.fillStyle = '#4caf7d'; ctx.fillRect(m.x + 126, m.y - 28, 6, 10);
    } },
  ];
  let i = 0;
  for (const y of [260, 360, 460]) for (const x of [90, 250, 450, 610]) {
    const k = i++;
    muebles.push({ x, y, w: 80, d: 30, dibujar: (m) => pupitre(m.x, m.y, k) });
    muebles.push({ x: x + 25, y: y + 36, w: 30, d: 16, dibujar: () => {} });
  }
  // Basurero y planta
  muebles.push({ x: 730, y: 160, w: 22, d: 18, dibujar: (m) => {
    ctx.fillStyle = 'rgba(0,0,0,.2)'; elipse(m.x + 12, m.y + 18, 14, 4);
    ctx.fillStyle = '#b9764a'; ctx.fillRect(m.x, m.y - 6, 22, 24); ctx.fillStyle = '#8a5434'; ctx.fillRect(m.x, m.y - 6, 22, 4);
    ctx.fillStyle = '#2f7d3c'; circulo(m.x + 11, m.y - 22, 14); ctx.fillStyle = '#4caf5d'; circulo(m.x + 6, m.y - 28, 8); circulo(m.x + 16, m.y - 26, 7);
  } });
  ESCENAS.aula = crearCuarto({
    id: 'aula', nombre: 'Aula de nivelación', w: 780, h: 600, salidaX: 390,
    pared: '#f3ead8', zocalo: '#b98b5e', tope: '#5b4636', piso: 'pisoAula',
    luces: [[200, 300], [580, 300], [390, 500]],
    muebles,
    decorarPared() {
      ventanaPared(40, 24, 130, 74);
      // Pizarra
      ctx.fillStyle = '#9aa3ad'; ctx.fillRect(222, 14, 336, 94);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(228, 20, 324, 80);
      ctx.fillStyle = 'rgba(0,0,0,.04)'; ctx.fillRect(228, 60, 324, 40);
      texto('NIVELACIÓN', 390, 52, 26, '#1f3f8c');
      texto('1er semestre · UPS Campus Sur', 390, 74, 12, '#3a7bd5', FUENTE);
      texto('¡Bienvenidos! :)', 300, 92, 11, '#4caf7d', FUENTE);
      corazon(500, 86, 16, '#ff4f97');
      texto('L', 482, 92, 11, '#ff4f97', FUENTE);
      ctx.fillStyle = '#9aa3ad'; ctx.fillRect(230, 106, 320, 5);
      ctx.fillStyle = '#e34b4b'; ctx.fillRect(260, 104, 10, 3); ctx.fillStyle = '#1f3f8c'; ctx.fillRect(276, 104, 10, 3);
      // Reloj
      ctx.fillStyle = '#3b2340'; circulo(612, 46, 17); ctx.fillStyle = '#fff'; circulo(612, 46, 14);
      ctx.strokeStyle = '#3b2340'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(612, 46); ctx.lineTo(612, 36); ctx.moveTo(612, 46);
      ctx.lineTo(612 + Math.cos(tiempo * 0.5) * 9, 46 + Math.sin(tiempo * 0.5) * 9); ctx.stroke();
      // Cartelera
      ctx.fillStyle = '#a4703f'; ctx.fillRect(650, 22, 104, 80); ctx.fillStyle = '#c99a62'; ctx.fillRect(654, 26, 96, 72);
      ctx.fillStyle = '#fff8a8'; ctx.fillRect(660, 32, 26, 22); ctx.fillStyle = '#ffd1e3'; ctx.fillRect(694, 30, 28, 26);
      ctx.fillStyle = '#d6f0ff'; ctx.fillRect(724, 36, 22, 28); ctx.fillStyle = '#fff'; ctx.fillRect(664, 62, 46, 30);
      ctx.fillStyle = '#e34b4b'; for (const [x, y] of [[673, 32], [708, 30], [735, 36], [687, 62]]) circulo(x, y, 2);
      texto('UPS', 687, 84, 12, '#1f3f8c');
      ctx.fillStyle = '#ff4f97'; corazon(708, 46, 10, '#ff4f97');
    },
  });
}

// ---------- Bloque de Computación: el laboratorio ----------
{
  const muebles = [];
  let k = 0;
  for (const y of [250, 360, 470]) for (const x of [60, 490]) {
    const s = k; k += 3;
    muebles.push({ x, y, w: 270, d: 36, dibujar: (m) => mesaPC(m.x, m.y, m.w, m.d, 30, 3, s) });
    muebles.push({ x, y: y + 42, w: 270, d: 14, dibujar: () => {} });
  }
  muebles.push({ x: 700, y: 150, w: 60, d: 34, dibujar: (m) => {
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(m.x + 4, m.y + m.d - 2, m.w, 6);
    caja(m.x, m.y, m.w, m.d, 110, '#3a3f4a', '#23272f');
    for (let i = 0; i < 8; i++) {
      const y = m.y + m.d - 104 + i * 12;
      ctx.fillStyle = '#2f343e'; ctx.fillRect(m.x + 6, y, m.w - 12, 9);
      ctx.fillStyle = Math.sin(tiempo * 6 + i * 1.7) > 0 ? '#6dff9c' : '#1f6b3a'; ctx.fillRect(m.x + 10, y + 3, 3, 3);
      ctx.fillStyle = Math.sin(tiempo * 4 + i) > 0.3 ? '#5ec8ff' : '#25506b'; ctx.fillRect(m.x + 16, y + 3, 3, 3);
      ctx.fillStyle = '#4a505c'; ctx.fillRect(m.x + 26, y + 3, 24, 2);
    }
  } });
  // Regalo junto a él
  muebles.push({ x: 452, y: 178, w: 34, d: 22, dibujar: (m) => {
    globo(m.x + 6, m.y - 70, '#ff4f97', 1); globo(m.x + 26, m.y - 80, '#ffd23f', 2); globo(m.x + 40, m.y - 64, '#5ec8ff', 3);
    caja(m.x, m.y, m.w, m.d, 26, '#ff8fb8', '#ff4f97');
    ctx.fillStyle = '#ffd23f'; ctx.fillRect(m.x + m.w / 2 - 3, m.y - 26, 6, m.d + 26); ctx.fillRect(m.x, m.y - 26 + m.d / 2 - 3, m.w, 6);
    ctx.fillStyle = '#ffd23f'; elipse(m.x + m.w / 2 - 6, m.y - 28, 6, 4); elipse(m.x + m.w / 2 + 6, m.y - 28, 6, 4);
  } });
  ESCENAS.lab = crearCuarto({
    id: 'lab', nombre: 'Laboratorio de Computación', w: 820, h: 640, salidaX: 410,
    pared: '#e2e9f1', zocalo: '#6f7b8a', tope: '#7a2f2b', piso: 'pisoLab',
    luces: [[200, 330], [620, 330], [410, 230], [410, 540]],
    muebles,
    decorarPared() {
      banderines(10, 250, 10, 9); banderines(570, 810, 10, 9);
      // Pantalla del proyector con el mensaje
      ctx.fillStyle = '#3b3f48'; ctx.fillRect(252, 6, 316, 8);
      ctx.fillStyle = '#f4f4f6'; ctx.fillRect(258, 14, 304, 96);
      const g = ctx.createLinearGradient(262, 18, 558, 106);
      g.addColorStop(0, '#ffd1e3'); g.addColorStop(1, '#ffb0d0');
      ctx.fillStyle = g; ctx.fillRect(262, 18, 296, 88);
      ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 8;
      texto('¡Feliz cumpleaños,', 410, 50, 22, '#c2185b', FUENTE, 800);
      texto(`${C.apodo}! 💖`, 410, 78, 24, '#c2185b', FUENTE, 800);
      ctx.restore();
      texto(`${C.edad} años · ${C.nombre}`, 410, 98, 11, '#8a1f4f', FUENTE);
      for (let i = 0; i < 5; i++) corazon(276 + i * 68 + Math.sin(tiempo * 2 + i) * 3, 32 + (i % 2) * 54, 8, 'rgba(255,79,151,.6)');
      ctx.fillStyle = '#3b3f48'; ctx.fillRect(256, 110, 308, 4);
      // Globos en la pared
      globo(214, 50, '#ff4f97', 4); globo(232, 40, '#b388ff', 5); globo(198, 64, '#ffd23f', 6);
      globo(606, 50, '#5ec8ff', 7); globo(590, 40, '#ff8fb8', 8); globo(624, 64, '#7ee081', 9);
      // Póster y aire acondicionado
      ctx.fillStyle = '#1f3f8c'; ctx.fillRect(40, 30, 110, 74); ctx.fillStyle = '#16306e'; ctx.fillRect(40, 30, 110, 16);
      texto('COMPUTACIÓN', 95, 42, 10, '#fff');
      ctx.fillStyle = '#6dff9c'; ctx.font = `700 12px monospace`; ctx.textAlign = 'left';
      ctx.fillText('if (ella)', 50, 62); ctx.fillText('  amor++;', 50, 76); ctx.fillText('// <3', 50, 92);
      ctx.fillStyle = '#f4f4f4'; ctx.fillRect(660, 26, 120, 30); ctx.fillStyle = '#d8d8d8'; ctx.fillRect(660, 48, 120, 8);
      ctx.fillStyle = '#6dd56d'; ctx.fillRect(764, 32, 4, 3);
      texto('LAB 3', 720, 88, 14, '#6f7b8a');
    },
    encima() {
      // Rayo de luz del proyector
      ctx.fillStyle = 'rgba(255,240,250,.05)';
      ctx.beginPath(); ctx.moveTo(410, 600); ctx.lineTo(262, 110); ctx.lineTo(558, 110); ctx.closePath(); ctx.fill();
    },
  });
}

// ---------- Auditorio (con el video en la pantalla grande) ----------
{
  const AA = 240, D = 110; // pared más alta para la pantalla; todo baja D píxeles
  const muebles = [
    { x: 110, y: 140 + D, w: 660, d: 90, dibujar: (m) => {
      // Escenario de madera
      ctx.fillStyle = PAT.madera; ctx.fillRect(m.x, m.y - 22, m.w, m.d);
      ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(m.x, m.y - 22, m.w, 6);
      ctx.fillStyle = '#5a3a22'; ctx.fillRect(m.x, m.y + m.d - 22, m.w, 22);
      ctx.fillStyle = '#7a5032'; ctx.fillRect(m.x, m.y + m.d - 22, m.w, 3);
      ctx.fillStyle = '#ffd23f'; for (let x = m.x + 20; x < m.x + m.w; x += 40) ctx.fillRect(x, m.y + m.d - 12, 6, 3);
      // Parlantes
      for (const sx of [m.x + 20, m.x + m.w - 60]) {
        caja(sx, m.y + 40, 40, 26, 50, '#2b2b33', '#1c1c22');
        const pulso = videoSonando() ? Math.abs(Math.sin(tiempo * 9)) * 2 : 0;
        ctx.fillStyle = '#3a3a44'; circulo(sx + 20, m.y + 34, 9 + pulso); circulo(sx + 20, m.y + 54, 6);
        ctx.fillStyle = '#555'; circulo(sx + 20, m.y + 34, 3);
      }
      // Notas musicales cuando suena el video
      if (videoSonando()) for (let i = 0; i < 4; i++) {
        const k = (tiempo * 0.6 + i / 4) % 1, sx = i % 2 ? m.x + m.w - 40 : m.x + 40;
        ctx.globalAlpha = 1 - k; texto(i % 2 ? '♪' : '♫', sx + Math.sin(k * 6 + i) * 10, m.y + 10 - k * 70, 16, '#ffd1e3', FUENTE);
      }
      ctx.globalAlpha = 1;
    } },
  ];
  for (const y of [400, 470, 540, 610]) for (const [x, n] of [[60, 12], [490, 12]]) {
    muebles.push({ x, y: y - 6, w: n * 26, d: 26, dibujar: (m) => butacas(m.x, m.y + 6, n) });
  }
  ESCENAS.auditorio = crearCuarto({
    id: 'auditorio', nombre: 'Auditorio', w: 880, h: 770, salidaX: 440, alto: AA,
    pared: '#4a2a3a', zocalo: '#2b1620', tope: '#4b3226', piso: 'maderaClara', alfombra: [395, 340, 90, 430],
    luces: [[300, 300], [580, 300], [440, 530]],
    muebles,
    decorarPared() {
      // Telón
      for (let x = 0; x < 880; x += 22) {
        ctx.fillStyle = '#9c1f30'; ctx.fillRect(x, 0, 22, AA - 12);
        ctx.fillStyle = '#c22f43'; ctx.fillRect(x + 4, 0, 8, AA - 12);
        ctx.fillStyle = '#6e1220'; ctx.fillRect(x + 18, 0, 4, AA - 12);
      }
      ctx.fillStyle = '#ffd23f'; ctx.fillRect(0, 0, 880, 8); ctx.fillStyle = '#c99a1e'; for (let x = 0; x < 880; x += 16) ctx.fillRect(x, 8, 8, 6);
      // Letreros a los lados
      for (const [x, t] of [[70, '¡FELIZ'], [590, 'CUMPLEAÑOS!']]) {
        ctx.fillStyle = '#2b1620'; ctx.fillRect(x, 60, 220, 54);
        ctx.fillStyle = '#fffaf3'; ctx.fillRect(x + 4, 64, 212, 46);
        for (let k = x + 12; k < x + 212; k += 14) { ctx.fillStyle = Math.sin(tiempo * 5 + k) > 0 ? '#ffd23f' : '#ff8fb8'; circulo(k, 68, 2); circulo(k, 106, 2); }
        texto(t, x + 110, 96, 22, '#c2185b', PIXEL);
      }
      banderines(30, 300, 130, 8); banderines(580, 850, 130, 8);
      // La pantalla grande con el video
      const sx = 352, sy = 16, sw = 176, sh = 204;
      ctx.save(); ctx.shadowColor = vidActivo ? '#ff8fb8' : 'transparent'; ctx.shadowBlur = 24;
      ctx.fillStyle = '#c99a1e'; ctx.fillRect(sx - 8, sy - 6, sw + 16, sh + 12); ctx.restore();
      ctx.fillStyle = '#ffd23f'; ctx.fillRect(sx - 5, sy - 3, sw + 10, sh + 6);
      dibujarVideo(ctx, sx, sy, sw, sh);
    },
    decorarPiso() {
      // Estrellita para ver el video en grande
      const y = CINE_POS.y + Math.sin(tiempo * 3) * 2;
      ctx.fillStyle = 'rgba(255,210,63,.35)'; elipse(CINE_POS.x, CINE_POS.y, 26, 9);
      texto('⭐', CINE_POS.x, y - 8, 22, '#ffd23f', FUENTE);
      texto('VER EN GRANDE', CINE_POS.x, y + 14, 9, '#fff');
    },
    encima() {
      // Reflectores sobre el escenario
      for (const [x, k] of [[260, 0], [620, 1]]) {
        const dx = Math.sin(tiempo * 0.8 + k * 2) * 40;
        const g = ctx.createRadialGradient(x + dx, 270, 4, x + dx, 270, 90);
        g.addColorStop(0, 'rgba(255,240,190,.3)'); g.addColorStop(1, 'rgba(255,240,190,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, -10); ctx.lineTo(x + dx - 80, 300); ctx.lineTo(x + dx + 80, 300); ctx.closePath(); ctx.fill();
      }
    },
  });
  ESCENAS.auditorio.sesgo = 90; // la cámara mira un poco más arriba para ver la pantalla
}

// ---------- Fotos de ustedes dibujadas dentro del juego ----------
const ALBUM_IMGS = ((C.album && C.album.fotos) || []).map((f) => { const i = new Image(); i.src = f.src; return i; });
function fotoRecortada(img, x, y, w, h) {
  if (img && img.complete && img.naturalWidth) {
    const r = w / h, iw = img.naturalWidth, ih = img.naturalHeight;
    let sw = iw, sh = ih, sx = 0, sy = 0;
    if (iw / ih > r) { sw = ih * r; sx = (iw - sw) / 2; } else { sh = iw / r; sy = (ih - sh) * 0.3; }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  } else { ctx.fillStyle = '#ffc6dc'; ctx.fillRect(x, y, w, h); }
}
function polaroidMini(img, cx, cy, w, h, rot) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-w / 2 - 1, -h / 2 - 1, w + 6, h + 12);
  ctx.fillStyle = '#fffdf8'; ctx.fillRect(-w / 2 - 3, -h / 2 - 3, w + 6, h + 11);
  fotoRecortada(img, -w / 2, -h / 2, w, h);
  ctx.restore();
}

// ---------- Biblioteca y cafetería ----------
{
  const muebles = [
    { x: 50, y: 220, w: 140, d: 28, dibujar: (m) => estante(m.x, m.y, m.w, m.d, 84) },
    { x: 50, y: 360, w: 140, d: 28, dibujar: (m) => estante(m.x, m.y, m.w, m.d, 84) },
  ];
  for (const [x, y] of [[250, 250], [250, 420], [500, 250], [500, 420]]) {
    muebles.push({ x: x - 18, y, w: 136, d: 46, dibujar: () => {
      silla(x - 16, y + 30, 14, '#8a5a35'); silla(x + 102, y + 30, 14, '#8a5a35');
      mesa(x, y, 100, 46, 28, '#c48b55', '#9a6535', '#5a3a22');
      libroColores(x + 12, y - 26, 22, 10, x + y);
      ctx.fillStyle = '#fff'; ctx.fillRect(x + 50, y - 22, 20, 14); ctx.fillStyle = '#ccc'; ctx.fillRect(x + 59, y - 22, 2, 14);
      ctx.fillStyle = '#f4f4f4'; ctx.fillRect(x + 80, y - 24, 8, 8); ctx.fillStyle = '#6b3a1e'; ctx.fillRect(x + 81, y - 23, 6, 3);
    } });
  }
  muebles.push({ x: 640, y: 190, w: 150, d: 56, dibujar: (m) => {
    caja(m.x, m.y, m.w, m.d, 44, '#d9c3a5', '#8a5a35');
    ctx.fillStyle = '#6b4428'; for (let x = m.x + 10; x < m.x + m.w; x += 20) ctx.fillRect(x, m.y + m.d - 40, 2, 36);
    // Cafetera, tazas y pasteles
    caja(m.x + 14, m.y + 6, 30, 18, 30, '#c9ccd1', '#4a4f58');
    ctx.fillStyle = '#e34b4b'; ctx.fillRect(m.x + 22, m.y - 34, 4, 3);
    for (let i = 0; i < 3; i++) { ctx.fillStyle = '#fff'; ctx.fillRect(m.x + 56 + i * 12, m.y - 30, 8, 8); ctx.fillStyle = '#6b3a1e'; ctx.fillRect(m.x + 57 + i * 12, m.y - 29, 6, 2); }
    ctx.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 3; i++) ctx.fillRect(m.x + 59 + i * 12, m.y - 38 - ((tiempo * 10 + i * 4) % 8), 2, 3);
    ctx.fillStyle = '#d0f0ff'; ctx.globalAlpha = 0.6; ctx.fillRect(m.x + 100, m.y - 42, 40, 22); ctx.globalAlpha = 1;
    ctx.fillStyle = '#ff8fb8'; ctx.fillRect(m.x + 106, m.y - 30, 12, 8); ctx.fillStyle = '#fff'; ctx.fillRect(m.x + 106, m.y - 32, 12, 3);
    ctx.fillStyle = '#c98e58'; ctx.fillRect(m.x + 122, m.y - 30, 12, 8);
  } });
  ESCENAS.biblioteca = crearCuarto({
    id: 'biblioteca', nombre: 'Biblioteca y cafetería', w: 820, h: 600, salidaX: 410,
    pared: '#efe4d2', zocalo: '#5a3a22', tope: '#2b2b33', piso: 'maderaClara',
    luces: [[300, 330], [560, 330], [720, 300], [140, 450]],
    muebles,
    decorarPared() {
      // Libreros empotrados
      ctx.fillStyle = '#6b4428'; ctx.fillRect(16, 10, 340, 108);
      for (let i = 0; i < 4; i++) { ctx.fillStyle = '#3e2716'; ctx.fillRect(22, 16 + i * 25, 328, 20); libroColores(24, 17 + i * 25, 324, 19, 90 + i); ctx.fillStyle = '#7a4e2e'; ctx.fillRect(18, 36 + i * 25, 336, 4); }
      // Letrero
      ctx.fillStyle = '#2b2b33'; ctx.fillRect(380, 30, 196, 44);
      texto('BIBLIOTECA', 478, 58, 18, '#ffd23f');
      // Tendedero con fotos de ustedes
      ctx.strokeStyle = '#8a5a35'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(384, 82); ctx.quadraticCurveTo(478, 94, 572, 82); ctx.stroke();
      [[412, 3, -0.08], [478, 1, 0.04], [544, 7, -0.03]].forEach(([fx, k, r]) => {
        polaroidMini(ALBUM_IMGS[k], fx, 101, 36, 26, r);
        ctx.fillStyle = '#d98a4a'; ctx.fillRect(fx - 2, 84, 4, 8);
      });
      corazon(445, 88, 8, '#ff4f97'); corazon(511, 88, 8, '#ff4f97');
      // Pizarra del café
      ctx.fillStyle = '#8a5a35'; ctx.fillRect(612, 14, 184, 96); ctx.fillStyle = '#2f3b33'; ctx.fillRect(618, 20, 172, 84);
      texto('CAFETERÍA ☕', 704, 40, 14, '#fff');
      ctx.font = `600 12px ${FUENTE}`; ctx.textAlign = 'left'; ctx.fillStyle = '#e8e8e8';
      ctx.fillText('Café ........ $1.00', 630, 60); ctx.fillText('Humita ...... $1.25', 630, 76);
      ctx.fillStyle = '#ff8fb8'; ctx.fillText('Pastel 🎂 ... ¡hoy gratis!', 630, 94);
    },
  });
}
