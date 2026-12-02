'use strict';
// =====================================================================
//  PERSONAJES: Chivi, él (imágenes) y estudiantes en pixel art
// =====================================================================

const IMG = {};
for (const quien of ['chivi', 'novio'])
  for (const dir of ['abajo', 'arriba', 'izquierda', 'derecha']) {
    const im = new Image(); im.src = `sprites/${quien}_${dir}.png`; IMG[`${quien}_${dir}`] = im;
  }

// ---------- Generador de estudiantes ----------
function lienzo(w, h) {
  const g = Array.from({ length: h }, () => Array(w).fill('.'));
  const L = {
    p(x, y, c) { if (x >= 0 && y >= 0 && x < w && y < h) g[y][x] = c; },
    rect(x0, y0, x1, y1, c) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) L.p(x, y, c); },
    elip(cx, cy, rx, ry, c) {
      for (let y = Math.floor(cy - ry) - 1; y <= Math.ceil(cy + ry); y++)
        for (let x = Math.floor(cx - rx) - 1; x <= Math.ceil(cx + rx); x++) {
          const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry;
          if (dx * dx + dy * dy <= 1) L.p(x, y, c);
        }
    },
    fila(y, x0, s) { for (let i = 0; i < s.length; i++) if (s[i] !== ' ') L.p(x0 + i, y, s[i]); },
    filas() { return g.map((r) => r.join('')); },
  };
  return L;
}
function aCanvas(filas, pal, borde = '#2a1d22') {
  const w = filas[0].length + 2, h = filas.length + 2;
  const lleno = (x, y) => x >= 0 && y >= 0 && y < filas.length && x < filas[y].length && !!pal[filas[y][x]];
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  for (let y = -1; y <= filas.length; y++)
    for (let x = -1; x <= filas[0].length; x++) {
      if (lleno(x, y)) g.fillStyle = pal[filas[y][x]];
      else if (lleno(x - 1, y) || lleno(x + 1, y) || lleno(x, y - 1) || lleno(x, y + 1)) g.fillStyle = borde;
      else continue;
      g.fillRect(x + 1, y + 1, 1, 1);
    }
  return c;
}
function construirNPC(c, dir) {
  const L = lienzo(40, 78);
  const largo = c.pelo === 'largo', cola = c.pelo === 'cola', gorra = c.pelo === 'gorra';
  if (dir === 'abajo' || dir === 'arriba') {
    const espalda = dir === 'arriba';
    if (largo && !espalda) L.rect(9, 14, 31, 42, 'H');
    L.rect(10, 30, 30, 57, 'R'); L.rect(27, 31, 30, 57, 'r'); L.rect(10, 55, 30, 57, 'r');
    L.rect(6, 32, 9, 52, 'R'); L.rect(31, 32, 34, 52, 'r');
    L.elip(7.5, 54.5, 2.2, 2.2, 'S'); L.elip(32.5, 54.5, 2.2, 2.2, 'S');
    L.rect(11, 58, 29, 64, 'J'); L.rect(11, 65, 19, 73, 'J'); L.rect(21, 65, 29, 73, 'J');
    L.rect(17, 66, 19, 73, 'j'); L.rect(27, 66, 29, 73, 'j');
    L.rect(10, 74, 19, 77, 'Z'); L.rect(21, 74, 30, 77, 'Z');
    L.rect(17, 27, 23, 30, 'S');
    if (espalda) {
      if (c.mochila) { L.rect(12, 33, 28, 53, 'K'); L.rect(12, 33, 28, 36, 'k'); L.rect(14, 44, 26, 45, 'k'); }
      if (largo) L.rect(9, 16, 31, 44, 'H');
      L.elip(20, 16, 11, 12.5, 'H');
      if (cola) L.elip(20, 33, 3.5, 7, 'H');
      L.fila(7, 15, 'hhh'); L.fila(9, 24, 'hh');
      if (gorra) L.elip(20, 9, 11.5, 6.5, 'G');
    } else {
      if (c.mochila) { L.rect(13, 31, 14, 46, 'K'); L.rect(26, 31, 27, 46, 'K'); }
      if (c.mandil) { L.rect(13, 36, 27, 57, 'A'); L.rect(13, 36, 27, 37, 'a'); }
      L.elip(20, 17, 10.5, 11.5, 'S');
      L.elip(20, 9.5, 11.5, 6.5, 'H');
      L.rect(9, 10, 10, 20, 'H'); L.rect(30, 10, 31, 20, 'H');
      L.fila(6, 15, 'hhh');
      L.rect(15, 19, 16, 21, 'E'); L.rect(24, 19, 25, 21, 'E'); L.p(15, 19, 'W'); L.p(24, 19, 'W');
      if (c.lentes) { L.fila(18, 13, 'OOOOO'); L.fila(18, 22, 'OOOOO'); L.p(13, 19, 'O'); L.p(17, 19, 'O'); L.p(22, 19, 'O'); L.p(26, 19, 'O'); L.fila(18, 18, 'OOOO'); }
      L.fila(23, 13, 'BB'); L.fila(23, 26, 'BB');
      L.fila(25, 19, 'MM');
      if (gorra) { L.elip(20, 8, 11.5, 5.5, 'G'); L.rect(9, 11, 31, 12, 'g'); }
    }
  } else {
    if (largo) L.rect(10, 12, 19, 42, 'H');
    if (cola) L.elip(9, 22, 3.2, 8, 'H');
    if (c.mochila) { L.rect(7, 33, 13, 53, 'K'); L.rect(7, 33, 13, 35, 'k'); }
    L.rect(13, 30, 27, 57, 'R'); L.rect(13, 55, 27, 57, 'r');
    if (c.mandil) L.rect(21, 36, 27, 57, 'A');
    L.rect(14, 58, 26, 64, 'J'); L.rect(15, 65, 24, 73, 'J'); L.rect(15, 66, 17, 73, 'j');
    L.rect(15, 74, 28, 77, 'Z');
    L.rect(18, 27, 23, 30, 'S');
    L.rect(17, 32, 22, 52, 'r'); L.elip(19.5, 54.5, 2.4, 2.2, 'S');
    L.elip(21, 17, 10, 11.5, 'S');
    L.p(31, 19, 'S'); L.p(31, 20, 'S');
    L.elip(19, 10, 11, 7, 'H'); L.rect(10, 10, 17, 24, 'H');
    L.p(18, 19, 's'); L.p(18, 20, 's');
    L.rect(25, 19, 26, 21, 'E'); L.p(25, 19, 'W');
    if (c.lentes) { L.fila(18, 23, 'OOOOO'); L.p(23, 19, 'O'); L.p(27, 19, 'O'); }
    L.fila(23, 27, 'BB'); L.fila(25, 26, 'MM');
    if (gorra) { L.elip(19, 8, 11, 5.5, 'G'); L.rect(24, 11, 34, 12, 'g'); }
  }
  let filas = L.filas();
  if (dir === 'izquierda') filas = filas.map((f) => f.split('').reverse().join(''));
  const pal = {
    S: c.piel, s: oscurecer(c.piel, 0.85), H: c.cabello, h: oscurecer(c.cabello, 1.35), E: '#1c1410', W: '#ffffff',
    B: 'rgba(240,120,140,.55)', M: '#a8455a', R: c.ropa, r: oscurecer(c.ropa), K: c.mochila || '#000', k: oscurecer(c.mochila || '#000000'),
    J: c.pantalon, j: oscurecer(c.pantalon), Z: c.zapatos, G: c.gorra, g: oscurecer(c.gorra, 0.7), O: '#2b2b33',
    A: '#f4efe6', a: '#d8cfc0',
  };
  return aCanvas(filas, pal);
}

const PIEL = ['#f1c9a5', '#e0ac85', '#c68b62', '#8d5a3b', '#f6d7c3', '#d9a27c'];
const CABELLO = ['#2b1b15', '#5e3e2a', '#a0703f', '#151515', '#d9b36c', '#7a2f22'];
const ROPA = ['#3a7bd5', '#e34b4b', '#4caf7d', '#f2c14e', '#8e5bd6', '#2d2d33', '#f2f2f2', '#ff8fb8', '#1f3f8c', '#ff9f5a'];
const PANT = ['#3b4a6b', '#2d2d33', '#6b5b4b', '#4a5371', '#1e2a44', '#8a8a8a'];
function estudianteAlAzar(r, extra = {}) {
  const elige = (a) => a[(r() * a.length) | 0];
  const c = { piel: elige(PIEL), cabello: elige(CABELLO), ropa: elige(ROPA), pantalon: elige(PANT), zapatos: elige(['#f4f4f4', '#2b2b2b', '#8a4b3c']),
    mochila: elige(['#2d2d33', '#c0392b', '#2b6cb0', '#6b5b4b', '#4caf7d']), gorra: elige(['#e34b4b', '#1f3f8c', '#2d2d33']),
    pelo: elige(['corto', 'corto', 'largo', 'cola', 'gorra']), lentes: r() < 0.25, ...extra };
  const sp = {}; for (const d of ['abajo', 'arriba', 'izquierda', 'derecha']) sp[d] = construirNPC(c, d);
  return sp;
}

// ---------- Dibujo de personajes con pasos animados ----------
function dibujarSprite(img, x, y, dir, andando, fase, escala = 1) {
  ctx.fillStyle = 'rgba(0,0,0,.22)'; elipse(x, y, 16 * escala, 5 * escala);
  const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
  if (!iw || (img.complete === false)) return;
  const s = Math.sin(fase * 11);
  const bob = andando ? Math.round(Math.abs(s) * 2) : (Math.sin(tiempo * 2.4 + x * 0.01) > 0.8 ? 1 : 0);
  const ly = Math.round(ih * 0.82), lh = ih - ly;
  const w = iw * escala, x0 = Math.round(x - w / 2), y0 = Math.round(y - ih * escala + 2);
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  if (!andando) {
    ctx.drawImage(img, 0, 0, iw, ly, x0, y0 - bob * escala, w, ly * escala);
    ctx.drawImage(img, 0, ly, iw, lh, x0, y0 + ly * escala, w, lh * escala);
  } else if (dir === 'abajo' || dir === 'arriba') {
    const mitad = Math.floor(iw / 2);
    const a = Math.round(Math.max(0, s) * 3), b = Math.round(Math.max(0, -s) * 3);
    ctx.drawImage(img, 0, ly, mitad, lh, x0, y0 + (ly - a) * escala, mitad * escala, lh * escala);
    ctx.drawImage(img, mitad, ly, iw - mitad, lh, x0 + mitad * escala, y0 + (ly - b) * escala, (iw - mitad) * escala, lh * escala);
    ctx.drawImage(img, 0, 0, iw, ly, x0, y0 - bob * escala, w, ly * escala);
  } else {
    for (const sentido of [-1, 1]) {
      if (sentido === -1) ctx.globalAlpha = 0.85;
      for (let r = 0; r < lh; r++) {
        const off = Math.round(s * 4 * sentido * ((r + 1) / lh));
        ctx.drawImage(img, 0, ly + r, iw, 1, x0 + off * escala, y0 + (ly + r) * escala, w, escala);
      }
      ctx.globalAlpha = 1;
    }
    ctx.drawImage(img, 0, 0, iw, ly, x0, y0 - bob * escala, w, ly * escala);
  }
  ctx.restore();
}
function dibujarPersonaje(quien, dir, x, y, andando, escala = 1) {
  dibujarSprite(IMG[`${quien}_${dir}`], x, y, dir, andando, quien === 'chivi' ? P.paso : 0, escala);
}

// Globito de diálogo estilo pixel
function dibujarBocadillo(x, y, txt, chico = false, nombre = null) {
  ctx.font = `700 ${chico ? 13 : 15}px ${FUENTE}`;
  const lineas = partir(txt, chico ? 170 : 230);
  const lh = chico ? 17 : 20;
  const w = Math.max(...lineas.map((l) => ctx.measureText(l).width), nombre ? 60 : 0) + 24, h = lineas.length * lh + 14;
  const bx = Math.round(x - w / 2), by = Math.round(y - h - 14);
  ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(bx + 3, by + 4, w, h);
  ctx.fillStyle = '#3b2340'; ctx.fillRect(bx - 2, by, w + 4, h); ctx.fillRect(bx, by - 2, w, h + 4);
  ctx.fillStyle = '#fffaf3'; ctx.fillRect(bx, by, w, h);
  ctx.fillStyle = '#f3e3d6'; ctx.fillRect(bx, by + h - 3, w, 3);
  ctx.fillStyle = '#3b2340'; ctx.fillRect(x - 6, by + h + 2, 12, 2); ctx.fillRect(x - 4, by + h + 4, 8, 3); ctx.fillRect(x - 2, by + h + 7, 4, 3);
  ctx.fillStyle = '#fffaf3'; ctx.fillRect(x - 4, by + h, 8, 3); ctx.fillRect(x - 2, by + h + 3, 4, 3);
  if (nombre) {
    ctx.font = `700 11px ${PIXEL}`; const nw = ctx.measureText(nombre).width + 12;
    ctx.fillStyle = '#ff4f97'; ctx.fillRect(bx + 8, by - 10, nw, 14);
    ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(nombre, bx + 14, by + 1);
    ctx.font = `700 ${chico ? 13 : 15}px ${FUENTE}`;
  }
  ctx.fillStyle = '#6b2149'; ctx.textAlign = 'center';
  lineas.forEach((l, i) => ctx.fillText(l, x, by + (chico ? 19 : 23) + i * lh));
}
function partir(txt, max) {
  const palabras = txt.split(' '), out = []; let l = '';
  for (const p of palabras) { const t = l ? l + ' ' + p : p; if (ctx.measureText(t).width > max && l) { out.push(l); l = p; } else l = t; }
  if (l) out.push(l);
  return out;
}
