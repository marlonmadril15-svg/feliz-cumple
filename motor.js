'use strict';
// =====================================================================
//  MOTOR: pantalla, utilidades de dibujo, texturas, sonido y controles
// =====================================================================

const C = window.CONFIG;
const canvas = document.getElementById('juego');
const ctx = canvas.getContext('2d');
const $ = (id) => document.getElementById(id);
const FUENTE = "'Baloo 2', 'Segoe UI', system-ui, sans-serif";
const PIXEL = "'Baloo 2', 'Segoe UI', sans-serif"; // letra clara (la pixel confundía la C con la O)

// ---------- Pantalla ----------
let SW = 960, SH = 540, dpr = 1, zoom = 1;
function ajustar() {
  SW = innerWidth || 960; SH = innerHeight || 540;
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(SW * dpr); canvas.height = Math.round(SH * dpr);
  canvas.style.width = SW + 'px'; canvas.style.height = SH + 'px';
  zoom = Math.max(0.6, Math.min(SH / 680, SW / 540));
}
// En celular o tablet el juego solo funciona en horizontal
function telefonoParado() { return navigator.maxTouchPoints > 0 && innerHeight > innerWidth; }
addEventListener('resize', ajustar);
ajustar();

// ---------- Utilidades de dibujo ----------
function rr(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function circulo(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
function elipse(x, y, rx, ry) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); }
function corazon(x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 32, s / 32); ctx.translate(0, -3);
  ctx.beginPath();
  ctx.moveTo(0, -4);
  ctx.bezierCurveTo(-4, -12, -16, -10, -16, -1); ctx.bezierCurveTo(-16, 8, -6, 12, 0, 18);
  ctx.bezierCurveTo(6, 12, 16, 8, 16, -1); ctx.bezierCurveTo(16, -10, 4, -12, 0, -4);
  ctx.fillStyle = color; ctx.fill(); ctx.restore();
}
function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }
const choca = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
function oscurecer(hex, f = 0.78) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, Math.round(v * f)));
  return `rgb(${c(n >> 16 & 255)},${c(n >> 8 & 255)},${c(n & 255)})`;
}
function texto(t, x, y, tam, color, fuente = PIXEL, peso = 800, alin = 'center') {
  ctx.font = `${peso} ${tam}px ${fuente}`; ctx.textAlign = alin; ctx.fillStyle = color; ctx.fillText(t, x, y);
}
// Caja vista en 3/4: huella en el suelo (x, y, w, d) y altura h
function caja(x, y, w, d, h, arriba, frente, borde = 'rgba(0,0,0,.25)') {
  ctx.fillStyle = frente; ctx.fillRect(x, y + d - h, w, h);
  ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(x, y + d - 3, w, 3);
  ctx.fillStyle = arriba; ctx.fillRect(x, y - h, w, d);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x, y - h, w, 2);
  ctx.strokeStyle = borde; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y - h + 0.5, w - 1, d + h - 1);
}

// ---------- Texturas hechas con píxeles ----------
function textura(base, motas, n, seed, tam = 64, t = 2) {
  const c = document.createElement('canvas'); c.width = c.height = tam;
  const g = c.getContext('2d'); const r = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, tam, tam);
  for (let i = 0; i < n; i++) { g.fillStyle = motas[(r() * motas.length) | 0]; g.fillRect((r() * tam) | 0, (r() * tam) | 0, t, t); }
  return c;
}
function pasto() {
  const c = textura('#6db357', ['#62a64f', '#79c063', '#5e9e4a', '#84c86c'], 140, 3, 64);
  const g = c.getContext('2d'); const r = rng(31);
  for (let i = 0; i < 26; i++) { const x = (r() * 62) | 0, y = (r() * 60) | 0; g.fillStyle = '#4f9640'; g.fillRect(x, y, 1, 3); g.fillRect(x + 2, y + 1, 1, 2); g.fillStyle = '#8fd174'; g.fillRect(x + 1, y - 1, 1, 2); }
  return c;
}
function baldosas(base, junta, tam = 32, brillo = true) {
  const c = document.createElement('canvas'); c.width = c.height = tam;
  const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, tam, tam);
  g.fillStyle = junta; g.fillRect(0, 0, tam, 2); g.fillRect(0, 0, 2, tam);
  if (brillo) { g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(4, 4, 10, 2); }
  return c;
}
function madera(base, linea) {
  const c = document.createElement('canvas'); c.width = 64; c.height = 32;
  const g = c.getContext('2d'); const r = rng(13);
  g.fillStyle = base; g.fillRect(0, 0, 64, 32);
  for (let y = 0; y < 32; y += 8) {
    g.fillStyle = linea; g.fillRect(0, y, 64, 1);
    const corte = (r() * 60) | 0; g.fillRect(corte, y, 1, 8);
    g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(0, y + 2, 64, 1);
    g.fillStyle = 'rgba(0,0,0,.05)'; g.fillRect((r() * 50) | 0, y + 4, 10, 1);
  }
  return c;
}
function alfombra(base, dibujo) {
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, 32, 32);
  g.fillStyle = dibujo;
  g.fillRect(15, 6, 2, 2); g.fillRect(13, 8, 6, 2); g.fillRect(15, 10, 2, 2);
  g.fillRect(0, 0, 32, 1);
  return c;
}
const PAT = {};
function patrones() {
  const P = (c) => ctx.createPattern(c, 'repeat');
  PAT.pasto = P(pasto());
  PAT.loma = P(textura('#7cc266', ['#70b65b', '#89cd72', '#68ab54', '#93d47c'], 120, 5));
  PAT.cancha = P(textura('#4fa24a', ['#46963f', '#5aae52'], 70, 7));
  PAT.asfalto = P(textura('#5a5c63', ['#515359', '#64666d', '#4b4d53', '#6c6e75'], 160, 9, 64, 1));
  PAT.plaza = P(baldosas('#dcd5c6', '#c6bdab'));
  PAT.vereda = P(baldosas('#cbc8c1', '#b4b0a7', 24));
  PAT.tierra = P(textura('#b89a72', ['#a88a63', '#c6a982'], 60, 15));
  PAT.pisoAula = P(baldosas('#e8e3d8', '#d3ccbe', 40));
  PAT.pisoLab = P(baldosas('#cfd6df', '#b7c0cc', 40));
  PAT.madera = P(madera('#b98b5e', '#9c7149'));
  PAT.maderaClara = P(madera('#d4ab7a', '#b98e5e'));
  PAT.alfombra = P(alfombra('#9c2f3a', '#b8434f'));
  PAT.techoPlano = P(textura('#cfcfc8', ['#c4c4bc', '#d8d8d1', '#bdbdb5'], 80, 21, 64, 2));
}
patrones();

// ---------- Sonido ----------
let actx = null;
function audio() {
  if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
  if (actx.state === 'suspended') actx.resume();
  return actx;
}
function nota(f, t0, dur, tipo = 'triangle', vol = 0.15) {
  const a = audio(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = tipo; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + dur + 0.05);
}
function sonido(n) {
  const a = audio(); if (!a) return; const t = a.currentTime;
  if (n === 'vela') { nota(988, t, 0.1, 'triangle', 0.12); nota(1319, t + 0.07, 0.18, 'triangle', 0.12); }
  if (n === 'recuerdo') [523, 659, 784, 1047].forEach((f, i) => nota(f, t + i * 0.1, 0.35, 'triangle', 0.13));
  if (n === 'nota') [784, 988, 1175].forEach((f, i) => nota(f, t + i * 0.08, 0.3, 'sine', 0.12));
  if (n === 'hablar') { nota(660, t, 0.06, 'square', 0.03); nota(880, t + 0.06, 0.06, 'square', 0.03); }
  if (n === 'puerta') { nota(330, t, 0.08, 'triangle', 0.1); nota(440, t + 0.08, 0.12, 'triangle', 0.1); }
  if (n === 'apagar') nota(200 + Math.random() * 80, t, 0.08, 'sine', 0.05);
  if (n === 'sobre') [523, 784].forEach((f, i) => nota(f, t + i * 0.12, 0.4, 'sine', 0.12));
  if (n === 'boom') {
    nota(70 + Math.random() * 30, t, 0.45, 'sine', 0.16); nota(150, t, 0.15, 'triangle', 0.05);
    for (let i = 0; i < 5; i++) nota(1600 + Math.random() * 1200, t + 0.12 + i * 0.06, 0.04, 'square', 0.012);
  }
}
function cancion() {
  const a = audio(); if (!a) return;
  const G4 = 392, A4 = 440, B4 = 493.88, C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99;
  const m = [[G4, .75], [G4, .25], [A4, 1], [G4, 1], [C5, 1], [B4, 2], [G4, .75], [G4, .25], [A4, 1], [G4, 1], [D5, 1], [C5, 2],
    [G4, .75], [G4, .25], [G5, 1], [E5, 1], [C5, 1], [B4, 1], [A4, 2], [F5, .75], [F5, .25], [E5, 1], [C5, 1], [D5, 1], [C5, 3]];
  let t = a.currentTime + 0.2;
  for (const [f, d] of m) { nota(f, t, d * 0.34, 'triangle', 0.16); nota(f / 2, t, d * 0.34, 'sine', 0.06); t += d * 0.36; }
}
const PROG = [[261.63, 329.63, 392, 523.25], [220, 261.63, 329.63, 440], [174.61, 220, 261.63, 349.23], [196, 246.94, 293.66, 392]];
const musica = { on: true, sig: 0, paso: 0, timer: null };
function iniciarMusica() {
  const a = audio(); if (!a || musica.timer) return;
  musica.sig = a.currentTime + 0.1;
  musica.timer = setInterval(() => {
    while (musica.sig < a.currentTime + 0.4) {
      if (musica.on) {
        const ac = PROG[Math.floor(musica.paso / 8) % 4];
        nota(ac[[0, 1, 2, 3, 2, 1, 2, 1][musica.paso % 8]], musica.sig, 0.5, 'sine', 0.04);
        if (musica.paso % 8 === 0) nota(ac[0] / 2, musica.sig, 2.3, 'triangle', 0.05);
      }
      musica.sig += 0.3; musica.paso++;
    }
  }, 100);
}
function pararMusica() { clearInterval(musica.timer); musica.timer = null; }

// ---------- Canción del final (archivo mp3) ----------
// Pasa por el AudioContext para poder subir/bajar el volumen también en iPhone.
const pista = { el: null, gain: null, sonando: false };
function prepararCancion() {
  if (pista.el || !C.cancion) return;
  pista.el = new Audio(C.cancion.src); pista.el.preload = 'auto'; pista.el.loop = true;
  const a = audio();
  if (a) { try { const s = a.createMediaElementSource(pista.el); pista.gain = a.createGain(); pista.gain.gain.value = 0; s.connect(pista.gain).connect(a.destination); } catch (e) { pista.gain = null; } }
  // Desbloquea el audio en celulares (debe llamarse desde un toque del usuario)
  const p = pista.el.play(); if (p) p.then(() => { if (!pista.sonando) pista.el.pause(); }).catch(() => {});
}
function volumenCancion(v, seg) {
  if (pista.gain) { const g = pista.gain.gain, t = actx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + seg); }
  else if (pista.el) pista.el.volume = Math.min(1, v);
}
function sonarCancion() {
  prepararCancion(); if (!pista.el) return;
  pista.sonando = true;
  try { pista.el.currentTime = C.cancion.inicio || 0; } catch (e) {}
  pista.el.play().catch(() => {});
  volumenCancion(musica.on ? C.cancion.volumen || 0.85 : 0, 3);
}
function pararCancion() {
  if (!pista.el || !pista.sonando) return;
  pista.sonando = false; volumenCancion(0, 1.2);
  setTimeout(() => { if (!pista.sonando) pista.el.pause(); }, 1300);
}
function silenciarCancion() { if (pista.sonando) volumenCancion(musica.on ? C.cancion.volumen || 0.85 : 0, 0.3); }

// ---------- Controles: teclado y joystick táctil ----------
const teclas = {};
const MAPA_T = { ArrowLeft: 'izq', KeyA: 'izq', ArrowRight: 'der', KeyD: 'der', ArrowUp: 'arr', KeyW: 'arr', ArrowDown: 'aba', KeyS: 'aba' };
addEventListener('keydown', (e) => { const k = MAPA_T[e.code]; if (k) { teclas[k] = true; e.preventDefault(); } });
addEventListener('keyup', (e) => { const k = MAPA_T[e.code]; if (k) teclas[k] = false; });
addEventListener('blur', () => soltarControles());

const joy = { id: null, ox: 0, oy: 0, dx: 0, dy: 0 };
canvas.addEventListener('pointerdown', (e) => {
  if (estado !== 'jugando' || joy.id !== null) return;
  audio();
  joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.dx = joy.dy = 0;
  const j = $('joystick'); j.style.left = e.clientX + 'px'; j.style.top = e.clientY + 'px'; j.classList.add('activo');
  $('palanca').style.transform = '';
});
addEventListener('pointermove', (e) => {
  if (e.pointerId !== joy.id) return;
  let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy;
  const d = Math.hypot(dx, dy), max = 46;
  if (d > max) { dx = dx / d * max; dy = dy / d * max; }
  joy.dx = dx / max; joy.dy = dy / max;
  $('palanca').style.transform = `translate(${dx}px, ${dy}px)`;
});
const soltarJoy = (e) => { if (e.pointerId !== joy.id) return; joy.id = null; joy.dx = joy.dy = 0; $('joystick').classList.remove('activo'); };
addEventListener('pointerup', soltarJoy);
addEventListener('pointercancel', soltarJoy);
function soltarControles() {
  for (const k in teclas) teclas[k] = false;
  joy.id = null; joy.dx = joy.dy = 0; $('joystick').classList.remove('activo');
}

// ---------- Colisiones (según la escena) ----------
// El pie del personaje es una cajita de 26x10 alrededor de (x, y)
function libre(x, y, margen = 0, esc = escena) {
  const L = esc.limite;
  if (x < L.x0 || y < L.y0 || y > L.y1 || x > L.x1) return false;
  const c = { x: x - 13 - margen, y: y - 8 - margen, w: 26 + margen * 2, h: 10 + margen * 2 };
  return !esc.solidos.some((s) => choca(c, s));
}
