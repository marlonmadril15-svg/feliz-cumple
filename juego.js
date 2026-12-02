'use strict';
// =====================================================================
//  Chivi en la Salesiana: lógica del juego, escenas, cartas y final
// =====================================================================

// ---------- Dónde está cada cosa (lugar, x, y) ----------
const VELAS_POS = [
  ['campus', 2000, 700], ['campus', 1900, 1150], ['campus', 2100, 1500], ['campus', 1300, 380], ['campus', 900, 250],
  ['campus', 720, 600], ['campus', 1400, 845], ['campus', 400, 1100], ['campus', 150, 1750], ['campus', 950, 1720],
  ['quiz', 0, 0], // esta vela se gana respondiendo el quiz
  ['aula', 720, 330], ['aula', 60, 560], ['lab', 300, 575], ['lab', 775, 330],
  ['auditorio', 330, 368], ['auditorio', 836, 510], ['biblioteca', 720, 470], ['memoria', 0, 0], // esta vela se gana en el juego de memoria
];
const NOTAS_POS = [
  ['campus', 1820, 880], ['aula', 390, 420], ['campus', 1350, 200], ['campus', 780, 430], ['lab', 44, 420],
  ['campus', 1500, 440], ['campus', 880, 1020], ['auditorio', 300, 720], ['campus', 300, 1200], ['campus', 1600, 1600],
  ['biblioteca', 220, 330], ['campus', 2000, 1400], ['campus', 150, 1450], ['campus', 2150, 700],
  ['campus', 1050, 1662], ['aula', 720, 205], ['campus', 1250, 690], ['lab', 560, 600], ['campus', 1100, 1100], ['campus', 1700, 1060],
];
const RECUERDOS_POS = [
  ['aula', 200, 205], ['biblioteca', 425, 340], ['campus', 1020, 360], ['auditorio', 440, 690],
  ['campus', 290, 1590], ['campus', 2050, 1250], ['campus', 1250, 1150], ['campus', 700, 820],
].slice(0, C.recuerdos.length);
const CARTA_POS = { lugar: 'aula', x: 580, y: 200 };
const NOVIO_POS = { lugar: 'lab', x: 410, y: 200 };
const QUIZ_POS = { lugar: 'campus', x: 1900, y: 905 };
const SECRETO_POS = { lugar: 'campus', x: 2050, y: 112 }; // detrás de las Aulas de Nivelación
const SECRETO_BANCO = { x: 1972, y: 92 };
const MEMORIA_POS = { lugar: 'biblioteca', x: 125, y: 530 };
const ALBUM_POS = { lugar: 'biblioteca', x: 720, y: 380 }; // tablero de corcho con fotos
const INICIO = { x: 2110, y: 880 };
const TOTAL_VELAS = VELAS_POS.length;
ESCENAS.lab.solidos.push({ x: NOVIO_POS.x - 14, y: NOVIO_POS.y - 10, w: 28, h: 12 });
ESCENAS[QUIZ_POS.lugar].solidos.push({ x: QUIZ_POS.x - 14, y: QUIZ_POS.y - 10, w: 28, h: 12 });
ESCENAS.campus.solidos.push({ x: SECRETO_BANCO.x - 22, y: SECRETO_BANCO.y - 12, w: 44, h: 12 });
ESCENAS[MEMORIA_POS.lugar].solidos.push({ x: MEMORIA_POS.x - 30, y: MEMORIA_POS.y - 14, w: 60, h: 16 });
ESCENAS[ALBUM_POS.lugar].solidos.push({ x: ALBUM_POS.x - 60, y: ALBUM_POS.y - 14, w: 120, h: 16 });

// ---------- Estado ----------
let estado = 'inicio';
let tiempo = 0, camX = 0, camY = 0;
let escena = ESCENAS.campus;
const P = { x: INICIO.x, y: INICIO.y, vx: 0, vy: 0, dir: 'izquierda', andando: false, paso: 0 };
let velas = [], recuerdos = [], notas = [], particulas = [];
let velasTomadas = 0, recuerdosVistos = 0, notasTomadas = 0;
let carta = { ...CARTA_POS, leida: false };
let bocadillo = null;
const novio = { dir: 'abajo' };
let trans = null;
const secreto = { visto: false };
const album = { visto: false, fuera: true, i: 0 };
const memoria = { hecho: false, fuera: true, abiertas: [], bloqueo: false, pares: 0 };
const quiz = { hecho: false, fuera: true, dir: 'abajo', i: 0, sp: estudianteAlAzar(rng(19), { lentes: true, pelo: 'largo', ropa: '#8e5bd6', cabello: '#5e3e2a' }) };

// ---------- Gente ----------
const FRASES_CAMPUS = [
  '¡Feliz cumpleaños! 🎉', '¡Qué linda te ves hoy! ✨', 'Tu novio te anda buscando… 👀',
  'Vi unas velas por la cancha 🕯️', '¿19 años? ¡Felicidades! 🎂', 'Alguien dejó notitas de amor por el campus 💌',
  'El Laboratorio de Computación es el del techo rojo 💻', '¡Que todos tus sueños se cumplan! 🌟',
  'Ese chico del buzo gris no deja de hablar de ti 😄', 'Dicen que en la loma hay un recuerdo 💕',
  'Las puertas de los bloques están abiertas, ¡entra! 🚪', 'Dicen que hay un rincón secreto detrás de un bloque… 🤫', '¡Que tengas un día precioso! ☀️',
  'Creo que también hay velas dentro de los bloques 🕯️', 'En el aula de nivelación hay una carta 💌',
  'Tienes una sonrisa muy bonita 😊',
];
const GENTE_ADENTRO = [
  { lugar: 'aula', x: 480, y: 152, dir: 'abajo', lentes: true, mandil: true, frase: '¡Bienvenida a nivelación! Hoy la tarea es… ser feliz 🎉' },
  { lugar: 'aula', x: 210, y: 340, dir: 'abajo', frase: 'Aquí era la clase de nivelación 📚' },
  { lugar: 'aula', x: 570, y: 430, dir: 'izquierda', frase: 'Dicen que aquí se conocieron dos personitas 💕' },
  { lugar: 'aula', x: 720, y: 480, dir: 'arriba', frase: 'Hay una carta especial cerca de la pizarra 💌' },
  { lugar: 'lab', x: 200, y: 335, dir: 'arriba', lentes: true, frase: 'Este es el laboratorio de Computación 💻' },
  { lugar: 'lab', x: 630, y: 445, dir: 'izquierda', frase: 'Alguien preparó algo bonito aquí… 🎈' },
  { lugar: 'lab', x: 150, y: 600, dir: 'derecha', frase: 'Él lleva horas esperándote 😄' },
  { lugar: 'auditorio', x: 150, y: 455, dir: 'arriba', frase: 'Aquí hacen las ceremonias de graduación 🎓' },
  { lugar: 'auditorio', x: 700, y: 525, dir: 'arriba', frase: 'Pusieron un video especial para ti en la pantalla 🎬' },
  { lugar: 'auditorio', x: 600, y: 695, dir: 'abajo', frase: 'Me encantan los eventos del auditorio ✨' },
  { lugar: 'biblioteca', x: 715, y: 168, dir: 'abajo', mandil: true, frase: '¿Un cafecito? ☕ Hoy invita la casa por tu cumple 🎂' },
  { lugar: 'biblioteca', x: 300, y: 340, dir: 'derecha', frase: 'Encontré algo bonito entre los libros 💕' },
  { lugar: 'biblioteca', x: 130, y: 300, dir: 'abajo', lentes: true, frase: 'Shhh… 🤫 aquí se viene a leer… y a buscar velas' },
  { lugar: 'biblioteca', x: 560, y: 520, dir: 'arriba', frase: 'Las humitas de aquí son las mejores 😋' },
];
const CHARLA = ['😂', '📚', '☕', '🎶', '💬', '🤣', '📱', '🍕'];
let npcs = [];
let ultimaCharla = -99;
function crearNPCs() {
  const r = rng(2024);
  const lista = [];
  const base = (sp, extra) => ({ sp, x: 0, y: 0, dir: 'abajo', fase: r() * 10, andando: false, meta: null, espera: r() * 2,
    vel: 55 + r() * 30, hablo: -99, burbuja: null, lugar: 'campus', ...extra });
  for (let i = 0; i < 16; i++) {
    const n = base(estudianteAlAzar(r), { frase: FRASES_CAMPUS[i % FRASES_CAMPUS.length] });
    do { n.x = 600 + r() * 1580; n.y = 560 + r() * 1300; } while (!libre(n.x, n.y, 6, ESCENAS.campus));
    lista.push(n);
  }
  const grupos = [[1860, 760, 1904, 760], [1150, 600, 1194, 600], [260, 1470, 304, 1470]];
  for (let i = 0; i < 6; i++) {
    const g = grupos[i >> 1], a = i % 2 === 0;
    lista.push(base(estudianteAlAzar(r), { quieto: true, frase: '¡Feliz cumple! 🎉', x: a ? g[0] : g[2], y: g[1],
      dir: a ? 'derecha' : 'izquierda', base: a ? 'derecha' : 'izquierda', charla: true }));
  }
  for (const g of GENTE_ADENTRO) {
    const extra = { lentes: !!g.lentes, mandil: !!g.mandil };
    if (g.mandil) extra.mochila = null;
    lista.push(base(estudianteAlAzar(r, extra), { quieto: true, frase: g.frase, x: g.x, y: g.y, dir: g.dir, base: g.dir, lugar: g.lugar }));
  }
  npcs = lista;
}
function nuevaMeta(n) {
  for (let k = 0; k < 30; k++) {
    const a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 380;
    const x = n.x + Math.cos(a) * d, y = n.y + Math.sin(a) * d;
    if (x > 600 && libre(x, y, 6, ESCENAS.campus) && camino(n.x, n.y, x, y)) { n.meta = { x, y }; return; }
  }
  n.meta = null; n.espera = 1;
}
function camino(x0, y0, x1, y1) {
  const pasos = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 20);
  for (let i = 1; i <= pasos; i++) if (!libre(x0 + (x1 - x0) * i / pasos, y0 + (y1 - y0) * i / pasos, 4, ESCENAS.campus)) return false;
  return true;
}
const mirar = (dx, dy) => Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'derecha' : 'izquierda') : (dy > 0 ? 'abajo' : 'arriba');
function actualizarNPCs(dt) {
  for (const n of npcs) {
    if (n.lugar !== escena.id) continue;
    const dP = Math.hypot(P.x - n.x, P.y - n.y);
    if (dP < 75 && tiempo - n.hablo > 12 && tiempo - ultimaCharla > 2.2) {
      n.hablo = tiempo; ultimaCharla = tiempo; n.burbuja = { texto: n.frase, hasta: tiempo + 3.8 };
      n.espera = Math.max(n.espera, 2.5); sonido('hablar');
    }
    if (n.burbuja && tiempo > n.burbuja.hasta) n.burbuja = null;
    if (dP < 75) { n.dir = mirar(P.x - n.x, P.y - n.y); n.andando = false; continue; }
    if (n.quieto) {
      n.dir = n.base; n.andando = false;
      if (n.charla && !n.burbuja && Math.random() < dt * 0.25) n.burbuja = { texto: CHARLA[(Math.random() * CHARLA.length) | 0], hasta: tiempo + 2 };
      continue;
    }
    if (n.espera > 0) { n.espera -= dt; n.andando = false; continue; }
    if (!n.meta) { nuevaMeta(n); continue; }
    const dx = n.meta.x - n.x, dy = n.meta.y - n.y, d = Math.hypot(dx, dy);
    if (d < 6) { n.meta = null; n.espera = 1 + Math.random() * 4; n.andando = false; continue; }
    const vx = dx / d * n.vel * dt, vy = dy / d * n.vel * dt;
    if (!libre(n.x + vx, n.y + vy, 2, ESCENAS.campus)) { n.meta = null; n.espera = 0.5; continue; }
    n.x += vx; n.y += vy; n.andando = true; n.fase += dt * (n.vel / VEL);
    n.dir = mirar(dx, dy);
  }
}

// ---------- Reinicio y HUD ----------
function reiniciar() {
  if (typeof videoSalir === 'function') videoSalir();
  escena = ESCENAS.campus;
  Object.assign(P, { x: INICIO.x, y: INICIO.y, vx: 0, vy: 0, dir: 'izquierda' });
  velas = VELAS_POS.map(([lugar, x, y]) => ({ lugar, x, y, tomada: false }));
  notas = NOTAS_POS.slice(0, C.notas.length).map(([lugar, x, y], i) => ({ lugar, x, y, texto: C.notas[i], tomada: false }));
  recuerdos = RECUERDOS_POS.map(([lugar, x, y], i) => ({ lugar, x, y, i, visto: false }));
  carta = { ...CARTA_POS, leida: false };
  quiz.hecho = false; quiz.fuera = true; secreto.visto = false; album.visto = false; album.fuera = true; memoria.hecho = false; memoria.fuera = true;
  velasTomadas = 0; recuerdosVistos = 0; notasTomadas = 0; particulas = []; bocadillo = null; trans = null;
  actualizarHUD();
}
function setEstado(e) { estado = e; document.body.classList.toggle('jugando', e === 'jugando'); }
function actualizarHUD() {
  $('h-velas').innerHTML = `<i>🕯️</i>${velasTomadas}<small>/${TOTAL_VELAS}</small>`;
  $('h-recuerdos').innerHTML = `<i>📸</i>${recuerdosVistos}<small>/${RECUERDOS_POS.length}</small>`;
  $('h-notas').innerHTML = `<i>💌</i>${notasTomadas}<small>/${notas.length}</small>`;
  $('h-lugar').textContent = `📍 ${escena.nombre}`;
}
let avisoTimer = null;
function aviso(txt, ms = 2500) {
  const el = $('aviso'); el.textContent = txt; el.classList.remove('oculto');
  el.classList.remove('entrar'); void el.offsetWidth; el.classList.add('entrar');
  clearTimeout(avisoTimer); avisoTimer = setTimeout(() => el.classList.add('oculto'), ms);
}

// ---------- Movimiento ----------
const VEL = 200;
function mover(dx, dy) {
  if (libre(P.x + dx, P.y)) P.x += dx;
  else if (dx && libre(P.x + dx, P.y - 4)) { P.x += dx; P.y -= 1.5; }
  else if (dx && libre(P.x + dx, P.y + 4)) { P.x += dx; P.y += 1.5; }
  if (libre(P.x, P.y + dy)) P.y += dy;
  else if (dy && libre(P.x - 4, P.y + dy)) { P.y += dy; P.x -= 1.5; }
  else if (dy && libre(P.x + 4, P.y + dy)) { P.y += dy; P.x += 1.5; }
}
function chispas(x, y, tipo, n, vel) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    particulas.push({ tipo, lugar: escena.id, x, y, vx: Math.cos(a) * vel, vy: Math.sin(a) * vel - 35, vida: 0.7, max: 0.7 });
  }
}

function irAEscena(id, x, y, dir) {
  trans = { t: 0, id, x, y, dir, cambiado: false };
  sonido('puerta');
}
function actualizarTransicion(dt) {
  trans.t += dt;
  if (!trans.cambiado && trans.t >= 0.28) {
    const antes = escena.id;
    escena = ESCENAS[trans.id];
    if (escena.id === 'auditorio') { videoEntrar(); cineFuera = true; }
    else if (antes === 'auditorio') videoSalir();
    Object.assign(P, { x: trans.x, y: trans.y, vx: 0, vy: 0, dir: trans.dir });
    trans.cambiado = true; bocadillo = null;
    seguirCamara(0); actualizarHUD();
    aviso(`📍 ${escena.nombre}`, 2200);
  }
  if (trans.t >= 0.6) trans = null;
}

function actualizar(dt) {
  if (trans) { actualizarTransicion(dt); escena.actualizar?.(dt); actualizarNPCs(dt); return; }
  let ix = (teclas.der ? 1 : 0) - (teclas.izq ? 1 : 0) + joy.dx;
  let iy = (teclas.aba ? 1 : 0) - (teclas.arr ? 1 : 0) + joy.dy;
  const m = Math.hypot(ix, iy);
  if (m > 1) { ix /= m; iy /= m; }
  const k = Math.min(1, dt * (m > 0.15 ? 10 : 14));
  P.vx += (ix * VEL - P.vx) * k;
  P.vy += (iy * VEL - P.vy) * k;
  if (m <= 0.15 && Math.hypot(P.vx, P.vy) < 8) { P.vx = 0; P.vy = 0; }
  const rapidez = Math.hypot(P.vx, P.vy);
  P.andando = rapidez > 25;
  if (rapidez > 0) mover(P.vx * dt, P.vy * dt);
  if (P.andando) P.paso += dt * (rapidez / VEL);
  if (m > 0.15) P.dir = mirar(ix, iy);

  const aqui = (o) => o.lugar === escena.id;
  for (const v of velas) {
    if (v.tomada || !aqui(v) || Math.hypot(v.x - P.x, v.y - P.y) > 30) continue;
    v.tomada = true; velasTomadas++; sonido('vela'); actualizarHUD();
    chispas(v.x, v.y - 20, 'chispa', 10, 90);
    const faltan = TOTAL_VELAS - velasTomadas;
    aviso(faltan ? `🕯️ ¡Una vela! Faltan ${faltan}` : '🕯️ ¡Tienes las 19 velas! Ve al Laboratorio de Computación 💻', 3000);
  }
  for (const n of notas) {
    if (n.tomada || !aqui(n) || Math.hypot(n.x - P.x, n.y - P.y) > 30) continue;
    n.tomada = true; notasTomadas++; sonido('nota'); actualizarHUD();
    chispas(n.x, n.y - 24, 'corazon', 8, 80);
    mostrarNota(n.texto);
  }
  for (const r of recuerdos) {
    if (r.visto || !aqui(r) || Math.hypot(r.x - P.x, r.y - P.y) > 34) continue;
    r.visto = true; recuerdosVistos++; actualizarHUD(); sonido('recuerdo');
    P.vx = P.vy = 0; mostrarRecuerdo(r.i); return;
  }
  if (!carta.leida && aqui(carta) && Math.hypot(carta.x - P.x, carta.y - P.y) < 34) {
    carta.leida = true; P.vx = P.vy = 0; sonido('sobre');
    soltarControles(); setEstado('sobre');
    abrirSobre(C.cartaEspecial, 'Seguir explorando ➜', () => setEstado('jugando'));
    return;
  }
  // Rincón secreto
  if (!secreto.visto && aqui(SECRETO_POS) && Math.hypot(SECRETO_POS.x - P.x, SECRETO_POS.y - P.y) < 36) {
    secreto.visto = true; P.vx = P.vy = 0; sonido('recuerdo');
    chispas(SECRETO_POS.x, SECRETO_POS.y - 40, 'chispa', 16, 120); chispas(SECRETO_POS.x, SECRETO_POS.y - 40, 'corazon', 10, 90);
    soltarControles(); setEstado('sobre');
    abrirSobre(C.rincon, 'Seguir explorando ➜', () => { setEstado('jugando'); aviso('🤫 ¡Encontraste el rincón secreto!', 3000); });
    return;
  }
  // Mesa del juego de memoria
  if (escena.id === MEMORIA_POS.lugar) {
    const dM = Math.hypot(MEMORIA_POS.x - P.x, MEMORIA_POS.y - P.y);
    if (!memoria.hecho && dM < 50 && memoria.fuera) { memoria.fuera = false; P.vx = P.vy = 0; abrirMemoria(); return; }
    if (dM > 100) memoria.fuera = true;
  }
  // Tablero con el álbum de fotos
  if (escena.id === ALBUM_POS.lugar) {
    const dA = Math.hypot(ALBUM_POS.x - P.x, ALBUM_POS.y + 10 - P.y);
    if (dA < 46 && album.fuera) { album.fuera = false; P.vx = P.vy = 0; abrirAlbum(); return; }
    if (dA > 95) album.fuera = true;
  }
  // Compañera del quiz
  if (escena.id === QUIZ_POS.lugar) {
    const dQ = Math.hypot(QUIZ_POS.x - P.x, QUIZ_POS.y - P.y);
    quiz.dir = dQ < 260 ? mirar(P.x - QUIZ_POS.x, P.y - QUIZ_POS.y) : 'abajo';
    if (!quiz.hecho && dQ < 60 && quiz.fuera) { quiz.fuera = false; P.vx = P.vy = 0; abrirQuiz(); return; }
    if (dQ > 110) quiz.fuera = true;
  }
  // Pantalla grande del auditorio
  if (escena.id === 'auditorio') {
    const dC = Math.hypot(P.x - CINE_POS.x, P.y - CINE_POS.y);
    if (dC < 24 && cineFuera) { cineFuera = false; abrirCine(); return; }
    if (dC > 48) cineFuera = true;
  }
  // Puertas
  for (const d of escena.puertas) {
    if (P.x < d.x || P.x > d.x + d.w || P.y < d.y - 4 || P.y > d.y + d.h) continue;
    if (d.sube && P.vy < -5) { const e = ESCENAS[d.a].entrada; irAEscena(d.a, e.x, e.y, e.dir); return; }
    if (d.baja && P.vy > 5) {
      const v = ESCENAS.campus.puertas.find((p) => p.a === d.desde).vuelta;
      irAEscena('campus', v.x, v.y, v.dir); return;
    }
  }
  // Él, en el laboratorio
  if (escena.id === NOVIO_POS.lugar) {
    const dN = Math.hypot(NOVIO_POS.x - P.x, NOVIO_POS.y - P.y);
    novio.dir = dN < 260 ? mirar(P.x - NOVIO_POS.x, P.y - NOVIO_POS.y) : 'abajo';
    if (dN < 85) {
      const faltan = TOTAL_VELAS - velasTomadas;
      if (faltan === 0) { empezarFinal(); return; }
      const txt = `¡Hola, ${C.apodo}! 💕 Te faltan ${faltan} vela${faltan > 1 ? 's' : ''} para tu pastel. Hay en el campus y dentro de los bloques 🕯️`;
      if (!bocadillo || bocadillo.texto !== txt) { bocadillo = { texto: txt }; sonido('hablar'); }
    } else if (dN > 130) bocadillo = null;
  }
  actualizarNPCs(dt);
  escena.actualizar?.(dt);
  seguirCamara(dt);
}

function seguirCamara(dt) {
  const vw = SW / zoom, vh = SH / zoom;
  const ajusta = (t, tam, vista) => tam + 60 < vista ? (tam - vista) / 2 : Math.max(escena.interior ? -60 : 0, Math.min(t, tam - vista + (escena.interior ? 50 : 0)));
  const tx = ajusta(P.x + P.vx * 0.25 - vw / 2, escena.w, vw);
  const ty = ajusta(P.y - 40 - (escena.sesgo || 0) + P.vy * 0.25 - vh / 2, escena.h, vh);
  if (dt === 0) { camX = tx; camY = ty; return; }
  const k = Math.min(1, dt * 5);
  camX += (tx - camX) * k; camY += (ty - camY) * k;
}
function actualizarParticulas(dt) {
  for (const p of particulas) { p.vy += (p.g || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.vr) p.rot += p.vr * dt; p.vida -= dt; }
  particulas = particulas.filter((p) => p.vida > 0);
}

// ---------- Dibujo de objetos ----------
function dibujarVela(x, y) {
  const flot = Math.sin(tiempo * 3 + x) * 3;
  ctx.fillStyle = 'rgba(0,0,0,.18)'; elipse(x, y, 9, 3);
  const g = ctx.createRadialGradient(x, y - 34 + flot, 0, x, y - 34 + flot, 28);
  g.addColorStop(0, 'rgba(255,215,120,.75)'); g.addColorStop(1, 'rgba(255,215,120,0)');
  ctx.fillStyle = g; circulo(x, y - 34 + flot, 28);
  ctx.fillStyle = '#3b2340'; ctx.fillRect(x - 5, y - 27 + flot, 10, 20);
  ctx.fillStyle = '#fff3c4'; ctx.fillRect(x - 4, y - 26 + flot, 8, 18);
  ctx.fillStyle = '#ff8fb8'; ctx.fillRect(x - 4, y - 21 + flot, 8, 3); ctx.fillRect(x - 4, y - 14 + flot, 8, 3);
  ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(x - 3, y - 25 + flot, 2, 16);
  const f = 1 + Math.sin(tiempo * 18 + x) * 0.15;
  ctx.fillStyle = '#ffa52e'; elipse(x, y - 33 + flot, 4 * f, 7 * f);
  ctx.fillStyle = '#fff6a8'; elipse(x, y - 32 + flot, 2, 4);
}
function dibujarRecuerdo(r) {
  const flot = Math.sin(tiempo * 2.5 + r.i) * 5;
  ctx.fillStyle = 'rgba(0,0,0,.18)'; elipse(r.x, r.y, 18, 5);
  ctx.save(); ctx.shadowColor = '#ff7ab6'; ctx.shadowBlur = 24;
  corazon(r.x, r.y - 40 + flot, 46, '#ff4f97'); ctx.restore();
  corazon(r.x - 6, r.y - 46 + flot, 12, 'rgba(255,255,255,.35)');
  ctx.font = `700 18px ${FUENTE}`; ctx.textAlign = 'center'; ctx.fillStyle = '#fff';
  ctx.fillText('📸', r.x, r.y - 34 + flot);
}
function dibujarNota(n) {
  const flot = Math.sin(tiempo * 3 + n.x) * 3;
  ctx.fillStyle = 'rgba(0,0,0,.18)'; elipse(n.x, n.y, 12, 4);
  const y = n.y - 26 + flot;
  ctx.save(); ctx.shadowColor = '#ffb3d1'; ctx.shadowBlur = 14;
  ctx.fillStyle = '#fff5f8'; ctx.fillRect(n.x - 13, y - 9, 26, 18); ctx.restore();
  ctx.strokeStyle = '#e78aab'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(n.x - 13, y - 9); ctx.lineTo(n.x, y + 2); ctx.lineTo(n.x + 13, y - 9); ctx.stroke();
  ctx.strokeRect(n.x - 13, y - 9, 26, 18);
  corazon(n.x, y + 1, 9, '#ff4f97');
}
function dibujarCartaEspecial(c) {
  const flot = Math.sin(tiempo * 2.2) * 4, y = c.y - 34 + flot;
  ctx.fillStyle = 'rgba(0,0,0,.2)'; elipse(c.x, c.y, 20, 6);
  const g = ctx.createRadialGradient(c.x, y, 4, c.x, y, 48);
  g.addColorStop(0, 'rgba(255,230,150,.6)'); g.addColorStop(1, 'rgba(255,230,150,0)');
  ctx.fillStyle = g; circulo(c.x, y, 48);
  ctx.save(); ctx.translate(c.x, y); ctx.rotate(Math.sin(tiempo * 1.5) * 0.08);
  ctx.fillStyle = '#3b2340'; ctx.fillRect(-21, -15, 42, 30);
  ctx.fillStyle = '#fff1e0'; ctx.fillRect(-19, -13, 38, 26);
  ctx.fillStyle = '#f5d9c4'; ctx.beginPath(); ctx.moveTo(-19, 13); ctx.lineTo(0, -1); ctx.lineTo(19, 13); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffe9d6'; ctx.beginPath(); ctx.moveTo(-19, -13); ctx.lineTo(0, 4); ctx.lineTo(19, -13); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d8b49a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-19, -13); ctx.lineTo(0, 4); ctx.lineTo(19, -13); ctx.stroke();
  ctx.fillStyle = '#b3123e'; circulo(0, 3, 6); corazon(0, 3, 8, '#ff6f9f');
  ctx.restore();
  for (let i = 0; i < 4; i++) {
    const a = tiempo * 1.5 + i * Math.PI / 2;
    ctx.fillStyle = '#fff6a8'; ctx.fillRect(c.x + Math.cos(a) * 30 - 1, y + Math.sin(a) * 16 - 1, 3, 3);
  }
}
function letreroPuerta(d) {
  const dist = Math.hypot(P.x - d.px, P.y - d.py - 20);
  if (dist > 140) return;
  const dentro = velas.filter((v) => !v.tomada && (v.lugar === d.a || (v.lugar === 'memoria' && MEMORIA_POS.lugar === d.a))).length;
  const txt = `▲ Entrar${dentro ? ` · 🕯️${dentro}` : ''}`;
  const y = d.py - 116 + Math.sin(tiempo * 5) * 3;
  ctx.font = `700 12px ${PIXEL}`; const w = ctx.measureText(txt).width + 16;
  ctx.globalAlpha = Math.min(1, (140 - dist) / 40);
  ctx.fillStyle = '#3b2340'; ctx.fillRect(d.px - w / 2 - 2, y - 14, w + 4, 22);
  ctx.fillStyle = '#ffd23f'; ctx.fillRect(d.px - w / 2, y - 12, w, 18);
  texto(txt, d.px, y + 2, 12, '#3b2340');
  ctx.globalAlpha = 1;
}

// Rincón secreto: corazón de flores en el pasto y una estrellita de los deseos
const FLORES_CORAZON = (() => {
  const pts = [];
  for (let i = 0; i < 34; i++) {
    const t = (i / 34) * Math.PI * 2;
    pts.push([16 * Math.sin(t) ** 3 * 2.4, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 2.1]);
  }
  return pts;
})();
function dibujarFloresCorazon() {
  const cx = SECRETO_POS.x, cy = SECRETO_POS.y - 4;
  const cols = ['#ff7ab6', '#fff3f8', '#ffd23f', '#ff4f97'];
  FLORES_CORAZON.forEach(([dx, dy], i) => {
    const x = cx + dx, y = cy + dy;
    ctx.fillStyle = '#3f7a35'; ctx.fillRect(x - 1, y, 2, 4);
    ctx.fillStyle = cols[i % cols.length];
    ctx.fillRect(x - 3, y - 2, 2, 2); ctx.fillRect(x + 1, y - 2, 2, 2); ctx.fillRect(x - 1, y - 4, 2, 2); ctx.fillRect(x - 1, y, 2, 2);
    ctx.fillStyle = '#fff6a8'; ctx.fillRect(x - 1, y - 2, 2, 2);
  });
}
function estrella(x, y, r, color) {
  ctx.fillStyle = color; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r;
    ctx.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2);
  }
  ctx.closePath(); ctx.fill();
}
function dibujarEstrellaSecreta() {
  const x = SECRETO_POS.x, flot = Math.sin(tiempo * 2.4) * 5, y = SECRETO_POS.y - 40 + flot;
  ctx.fillStyle = 'rgba(0,0,0,.18)'; elipse(x, SECRETO_POS.y, 14, 4);
  const g = ctx.createRadialGradient(x, y, 2, x, y, 40);
  g.addColorStop(0, 'rgba(255,240,150,.75)'); g.addColorStop(1, 'rgba(255,240,150,0)');
  ctx.fillStyle = g; circulo(x, y, 40);
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(tiempo * 1.6) * 0.15);
  estrella(0, 0, 17, '#3b2340'); estrella(0, 0, 14, '#ffd23f'); estrella(-2, -2, 6, '#fff6c8');
  ctx.restore();
  for (let i = 0; i < 5; i++) {
    const a = tiempo * 1.3 + i * Math.PI * 0.4, d = 24 + Math.sin(tiempo * 3 + i) * 4;
    ctx.fillStyle = i % 2 ? '#fff6a8' : '#ffb3d1'; ctx.fillRect(x + Math.cos(a) * d - 1.5, y + Math.sin(a) * d * 0.6 - 1.5, 3, 3);
  }
}

// Mesa con cartas boca abajo (juego de memoria)
function dibujarMesaMemoria() {
  const x = MEMORIA_POS.x, y = MEMORIA_POS.y;
  ctx.fillStyle = 'rgba(0,0,0,.2)'; elipse(x, y + 2, 36, 6);
  ctx.fillStyle = '#6b4226'; ctx.fillRect(x - 28, y - 16, 4, 18); ctx.fillRect(x + 24, y - 16, 4, 18);
  ctx.fillStyle = '#3b2340'; ctx.fillRect(x - 34, y - 34, 68, 22);
  ctx.fillStyle = '#b07a4a'; ctx.fillRect(x - 32, y - 32, 64, 18);
  ctx.fillStyle = '#c99262'; ctx.fillRect(x - 32, y - 32, 64, 4);
  const flot = memoria.hecho ? 0 : Math.sin(tiempo * 3) * 1.5;
  [[-20, -2], [-5, 1], [10, -1], [-13, 4], [3, 5], [18, 3]].forEach(([dx, r], i) => {
    const cx = x + dx, cy = y - 28 + (i > 2 ? 7 : 0) + (i % 2 ? flot : -flot);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(r * 0.04);
    ctx.fillStyle = '#3b2340'; ctx.fillRect(-6, -5, 12, 10);
    ctx.fillStyle = memoria.hecho ? '#fff3f8' : '#ff7ab6'; ctx.fillRect(-5, -4, 10, 8);
    if (!memoria.hecho) corazon(0, 0, 5, '#fff3f8');
    ctx.restore();
  });
}
// Tablero de corcho con fotos de ustedes (álbum)
function dibujarCorcho() {
  const x = ALBUM_POS.x, y = ALBUM_POS.y;
  ctx.fillStyle = 'rgba(0,0,0,.2)'; elipse(x, y + 2, 62, 7);
  // Patas del caballete
  ctx.fillStyle = '#6b4226'; ctx.fillRect(x - 52, y - 40, 6, 42); ctx.fillRect(x + 46, y - 40, 6, 42);
  // Marco y corcho
  ctx.fillStyle = '#3b2340'; ctx.fillRect(x - 64, y - 134, 128, 98);
  ctx.fillStyle = '#8a5a35'; ctx.fillRect(x - 62, y - 132, 124, 94);
  ctx.fillStyle = '#c9965f'; ctx.fillRect(x - 56, y - 126, 112, 82);
  ctx.fillStyle = 'rgba(120,70,30,.25)';
  for (let i = 0; i < 40; i++) ctx.fillRect(x - 54 + ((i * 37) % 106), y - 124 + ((i * 53) % 78), 2, 2);
  // 6 fotitos con chinches
  const pos = [[-36, -110, -0.1], [0, -112, 0.06], [36, -109, -0.04], [-36, -72, 0.07], [0, -70, -0.06], [36, -73, 0.09]];
  pos.forEach(([dx, dy, r], i) => {
    polaroidMini(ALBUM_IMGS[[0, 2, 5, 6, 8, 9][i]], x + dx, y + dy + 6, 24, 22, r);
    ctx.fillStyle = ['#ff4f97', '#ffd23f', '#5ec8ff'][i % 3]; circulo(x + dx, y + dy - 6, 2.5);
  });
  corazon(x + 50, y - 50, 9, '#ff4f97');
  // Repisa
  ctx.fillStyle = '#3b2340'; ctx.fillRect(x - 66, y - 40, 132, 8);
  ctx.fillStyle = '#b07a4a'; ctx.fillRect(x - 64, y - 39, 128, 5);
}
function letrero(x, y, txt) {
  y += Math.sin(tiempo * 4) * 3;
  const dist = Math.hypot(P.x - x, P.y - y - 50);
  if (dist > 220) return;
  ctx.font = `700 12px ${PIXEL}`; const w = ctx.measureText(txt).width + 16;
  ctx.globalAlpha = Math.min(1, (220 - dist) / 50);
  ctx.fillStyle = '#3b2340'; ctx.fillRect(x - w / 2 - 2, y - 14, w + 4, 22);
  ctx.fillStyle = '#ffd23f'; ctx.fillRect(x - w / 2, y - 12, w, 18);
  texto(txt, x, y + 2, 12, '#3b2340');
  ctx.globalAlpha = 1;
}

function letreroQuiz() {
  const x = QUIZ_POS.x, y = QUIZ_POS.y - 92 + Math.sin(tiempo * 4) * 4;
  ctx.fillStyle = '#3b2340'; circulo(x, y, 16);
  ctx.fillStyle = '#ffd23f'; circulo(x, y, 13);
  texto('?', x, y + 7, 20, '#3b2340');
  const dist = Math.hypot(P.x - x, P.y - QUIZ_POS.y);
  if (dist > 200) return;
  const txt = '💭 Quiz · 🕯️1';
  ctx.font = `700 12px ${PIXEL}`; const w = ctx.measureText(txt).width + 16;
  ctx.globalAlpha = Math.min(1, (200 - dist) / 50);
  ctx.fillStyle = '#3b2340'; ctx.fillRect(x - w / 2 - 2, y - 46, w + 4, 22);
  ctx.fillStyle = '#ffd23f'; ctx.fillRect(x - w / 2, y - 44, w, 18);
  texto(txt, x, y - 30, 12, '#3b2340');
  ctx.globalAlpha = 1;
}

function dibujarMundo() {
  ctx.fillStyle = escena.fondo; ctx.fillRect(0, 0, SW, SH);
  ctx.save();
  ctx.scale(zoom, zoom);
  ctx.translate(-Math.round(camX), -Math.round(camY));
  escena.suelo();

  const lista = [];
  const vx0 = camX - 300, vx1 = camX + SW / zoom + 300, vy0 = camY - 100, vy1 = camY + SH / zoom + 300;
  const visible = (x, y) => x > vx0 && x < vx1 && y > vy0 && y < vy1;
  escena.objetos(lista, visible);
  const aqui = (o) => o.lugar === escena.id;
  for (const v of velas) if (!v.tomada && aqui(v)) lista.push([v.y, () => dibujarVela(v.x, v.y)]);
  for (const n of notas) if (!n.tomada && aqui(n)) lista.push([n.y, () => dibujarNota(n)]);
  for (const r of recuerdos) if (!r.visto && aqui(r)) lista.push([r.y, () => dibujarRecuerdo(r)]);
  if (!carta.leida && aqui(carta)) lista.push([carta.y, () => dibujarCartaEspecial(carta)]);
  for (const n of npcs) if (aqui(n) && visible(n.x, n.y)) lista.push([n.y, () => dibujarSprite(n.sp[n.dir], n.x, n.y, n.dir, n.andando, n.fase)]);
  if (escena.id === NOVIO_POS.lugar) lista.push([NOVIO_POS.y, () => dibujarPersonaje('novio', novio.dir, NOVIO_POS.x, NOVIO_POS.y, false)]);
  if (aqui(MEMORIA_POS)) lista.push([MEMORIA_POS.y, dibujarMesaMemoria]);
  if (aqui(ALBUM_POS)) lista.push([ALBUM_POS.y, dibujarCorcho]);
  if (aqui(SECRETO_POS) && visible(SECRETO_POS.x, SECRETO_POS.y)) {
    lista.push([SECRETO_POS.y - 70, dibujarFloresCorazon]);
    lista.push([SECRETO_BANCO.y, () => dibujarBanco(SECRETO_BANCO.x, SECRETO_BANCO.y)]);
    if (!secreto.visto) lista.push([SECRETO_POS.y, dibujarEstrellaSecreta]);
  }
  if (escena.id === QUIZ_POS.lugar && visible(QUIZ_POS.x, QUIZ_POS.y)) lista.push([QUIZ_POS.y, () => dibujarSprite(quiz.sp[quiz.dir], QUIZ_POS.x, QUIZ_POS.y, quiz.dir, false, 0)]);
  lista.push([P.y, () => dibujarPersonaje('chivi', P.dir, P.x, P.y, P.andando)]);
  lista.sort((a, b) => a[0] - b[0]);
  for (const [, f] of lista) f();

  escena.encima();
  for (const p of particulas) {
    if (p.lugar !== escena.id) continue;
    ctx.globalAlpha = Math.max(0, p.vida / p.max);
    if (p.tipo === 'chispa') { ctx.fillStyle = '#ffd23f'; ctx.fillRect(p.x - 2, p.y - 2, 4, 4); }
    if (p.tipo === 'corazon') corazon(p.x, p.y, 10, '#ff4f97');
    ctx.globalAlpha = 1;
  }
  if (escena.exterior) for (const d of escena.puertas) letreroPuerta(d);
  if (!quiz.hecho && escena.id === QUIZ_POS.lugar) letreroQuiz();
  if (!memoria.hecho && escena.id === MEMORIA_POS.lugar) letrero(MEMORIA_POS.x, MEMORIA_POS.y - 50, '🃏 Memoria · 🕯️1');
  if (!album.visto && escena.id === ALBUM_POS.lugar) letrero(ALBUM_POS.x, ALBUM_POS.y - 150, '📷 Nuestro álbum');
  for (const n of npcs) if (n.burbuja && aqui(n) && visible(n.x, n.y)) dibujarBocadillo(n.x, n.y - 84, n.burbuja.texto, true);
  if (bocadillo && escena.id === NOVIO_POS.lugar) dibujarBocadillo(NOVIO_POS.x, NOVIO_POS.y - 86, bocadillo.texto, false, 'Tu amor 💙');
  ctx.restore();

  // Luz cálida y viñeta
  ctx.fillStyle = escena.exterior ? 'rgba(255,190,120,.06)' : 'rgba(255,200,140,.05)'; ctx.fillRect(0, 0, SW, SH);
  const v = ctx.createRadialGradient(SW / 2, SH / 2, Math.min(SW, SH) * 0.35, SW / 2, SH / 2, Math.hypot(SW, SH) * 0.6);
  v.addColorStop(0, 'rgba(30,10,40,0)'); v.addColorStop(1, escena.exterior ? 'rgba(30,10,40,.32)' : 'rgba(20,6,26,.5)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, SW, SH);
  escena.hud?.();
  if (trans) {
    const a = trans.t < 0.28 ? trans.t / 0.28 : Math.max(0, 1 - (trans.t - 0.28) / 0.32);
    ctx.fillStyle = `rgba(26,14,34,${a})`; ctx.fillRect(0, 0, SW, SH);
  }
}

// ---------- Recuerdos y notitas ----------
function mostrarRecuerdo(i) {
  setEstado('tarjeta'); soltarControles();
  const rec = C.recuerdos[i];
  $('t-etiqueta').textContent = `Recuerdo ${recuerdosVistos} de ${RECUERDOS_POS.length}`;
  $('t-titulo').textContent = rec.titulo;
  $('t-texto').textContent = rec.texto;
  const img = $('t-foto');
  img.classList.add('oculto'); $('t-sinfoto').classList.remove('oculto');
  img.onload = () => { img.classList.remove('oculto'); $('t-sinfoto').classList.add('oculto'); };
  img.src = rec.foto;
  $('tarjeta').classList.remove('oculto');
}
$('t-boton').addEventListener('click', () => { $('tarjeta').classList.add('oculto'); setEstado('jugando'); });

let notaTimer = null;
function mostrarNota(txt) {
  const el = $('nota'); $('n-texto').textContent = txt;
  el.classList.remove('oculto'); el.classList.remove('entrar'); void el.offsetWidth; el.classList.add('entrar');
  clearTimeout(notaTimer); notaTimer = setTimeout(() => el.classList.add('oculto'), 5500);
}

// ---------- Quiz: ¿Cuánto lo conoces? ----------
function abrirQuiz() {
  setEstado('quiz'); soltarControles(); sonido('hablar');
  $('q-etiqueta').textContent = '💭 Quiz';
  $('q-titulo').textContent = '¿Cuánto lo conoces?';
  $('q-texto').textContent = C.quiz.intro;
  $('q-opciones').innerHTML = '';
  $('q-boton').textContent = '¡Vamos! ✨';
  $('q-boton').classList.remove('oculto'); $('q-no').classList.remove('oculto');
  $('q-boton').onclick = () => preguntaQuiz(0);
  $('quiz').classList.remove('oculto');
}
function preguntaQuiz(i) {
  const lista = C.quiz.preguntas, q = lista[i];
  quiz.i = i;
  $('q-etiqueta').textContent = `Pregunta ${i + 1} de ${lista.length}`;
  $('q-titulo').textContent = q.pregunta;
  $('q-texto').textContent = '';
  $('q-boton').classList.add('oculto'); $('q-no').classList.add('oculto');
  const caja = $('q-opciones'); caja.innerHTML = '';
  const orden = q.opciones.map((_, k) => k).sort(() => Math.random() - 0.5);
  for (const k of orden) {
    const b = document.createElement('button');
    b.className = 'opcion'; b.textContent = q.opciones[k];
    b.onclick = () => {
      if (k === q.correcta) {
        b.classList.add('bien'); sonido('nota');
        caja.querySelectorAll('button').forEach((o) => (o.disabled = true));
        $('q-texto').textContent = q.siAcierta;
        const ultima = i === lista.length - 1;
        $('q-boton').textContent = ultima ? 'Ver mi premio 🎁' : 'Siguiente ➜';
        $('q-boton').onclick = () => (ultima ? premioQuiz() : preguntaQuiz(i + 1));
        $('q-boton').classList.remove('oculto');
      } else {
        b.classList.add('mal'); b.disabled = true; sonido('hablar');
        $('q-texto').textContent = C.quiz.siFalla;
      }
    };
    caja.appendChild(b);
  }
}
function premioQuiz() {
  sonido('recuerdo');
  $('q-etiqueta').textContent = '¡Completado! 🎉';
  $('q-titulo').textContent = '🕯️ ¡Ganaste una vela!';
  $('q-opciones').innerHTML = '';
  $('q-texto').textContent = C.quiz.premio;
  $('q-boton').textContent = 'Seguir explorando ➜';
  $('q-boton').onclick = () => {
    cerrarQuiz();
    quiz.hecho = true;
    const v = velas.find((x) => x.lugar === 'quiz' && !x.tomada);
    if (v) {
      v.tomada = true; velasTomadas++; sonido('vela'); actualizarHUD();
      chispas(P.x, P.y - 40, 'chispa', 14, 110); chispas(P.x, P.y - 40, 'corazon', 8, 80);
      const faltan = TOTAL_VELAS - velasTomadas;
      aviso(faltan ? `🕯️ ¡Una vela! Faltan ${faltan}` : '🕯️ ¡Tienes las 19 velas! Ve al Laboratorio de Computación 💻', 3000);
    }
  };
}
function cerrarQuiz() { $('quiz').classList.add('oculto'); setEstado('jugando'); }
$('q-no').addEventListener('click', cerrarQuiz);

// ---------- Juego de memoria con fotos ----------
function abrirMemoria() {
  setEstado('memoria'); soltarControles(); sonido('hablar');
  C.memoria.fotos.forEach((f) => { const i = new Image(); i.src = f; }); // precarga
  $('m-etiqueta').textContent = '🃏 Memoria';
  $('m-titulo').textContent = 'Nuestras fotos';
  $('m-texto').textContent = C.memoria.intro;
  $('m-tablero').innerHTML = ''; $('m-tablero').classList.add('oculto');
  $('m-boton').textContent = '¡Jugar! 🃏'; $('m-boton').classList.remove('oculto'); $('m-no').classList.remove('oculto');
  $('m-boton').onclick = empezarMemoria;
  $('memoria').classList.remove('oculto');
}
function empezarMemoria() {
  Object.assign(memoria, { abiertas: [], bloqueo: false, pares: 0 });
  const fotos = C.memoria.fotos;
  const cartas = [...fotos, ...fotos].map((f, k) => ({ f, id: k % fotos.length })).sort(() => Math.random() - 0.5);
  $('m-titulo').textContent = 'Encuentra los pares';
  $('m-texto').textContent = `Pares: 0 de ${fotos.length}`;
  $('m-boton').classList.add('oculto');
  const t = $('m-tablero'); t.innerHTML = ''; t.classList.remove('oculto');
  t.style.setProperty('--cols', cartas.length > 12 ? 4 : cartas.length > 8 ? 4 : 3);
  for (const c of cartas) {
    const el = document.createElement('button');
    el.className = 'carta-m';
    el.innerHTML = `<span class="cara atras">💗</span><span class="cara frente" style="background-image:url('${c.f}')"></span>`;
    el.onclick = () => voltearCarta(el, c);
    t.appendChild(el);
  }
}
function voltearCarta(el, c) {
  if (memoria.bloqueo || el.classList.contains('vuelta')) return;
  el.classList.add('vuelta'); sonido('hablar');
  memoria.abiertas.push({ el, c });
  if (memoria.abiertas.length < 2) return;
  const [a, b] = memoria.abiertas; memoria.abiertas = [];
  if (a.c.id === b.c.id) {
    a.el.classList.add('par'); b.el.classList.add('par'); sonido('nota');
    memoria.pares++;
    $('m-texto').textContent = `Pares: ${memoria.pares} de ${C.memoria.fotos.length} 💕`;
    if (memoria.pares === C.memoria.fotos.length) setTimeout(premioMemoria, 700);
  } else {
    memoria.bloqueo = true;
    setTimeout(() => { a.el.classList.remove('vuelta'); b.el.classList.remove('vuelta'); memoria.bloqueo = false; }, 850);
  }
}
function premioMemoria() {
  sonido('recuerdo');
  $('m-etiqueta').textContent = '¡Completado! 🎉';
  $('m-titulo').textContent = '🕯️ ¡Ganaste una vela!';
  $('m-texto').textContent = C.memoria.premio;
  $('m-tablero').classList.add('oculto');
  $('m-no').classList.add('oculto');
  $('m-boton').textContent = 'Seguir explorando ➜'; $('m-boton').classList.remove('oculto');
  $('m-boton').onclick = () => {
    cerrarMemoria(); memoria.hecho = true;
    const v = velas.find((x) => x.lugar === 'memoria' && !x.tomada);
    if (v) {
      v.tomada = true; velasTomadas++; sonido('vela'); actualizarHUD();
      chispas(P.x, P.y - 40, 'chispa', 14, 110); chispas(P.x, P.y - 40, 'corazon', 8, 80);
      const faltan = TOTAL_VELAS - velasTomadas;
      aviso(faltan ? `🕯️ ¡Una vela! Faltan ${faltan}` : '🕯️ ¡Tienes las 19 velas! Ve al Laboratorio de Computación 💻', 3000);
    }
  };
}
function cerrarMemoria() { $('memoria').classList.add('oculto'); setEstado('jugando'); }
$('m-no').addEventListener('click', cerrarMemoria);

// ---------- Álbum de fotos (biblioteca) ----------
function abrirAlbum() {
  setEstado('album'); soltarControles(); sonido('recuerdo');
  album.i = 0; mostrarFotoAlbum();
  $('album').classList.remove('oculto');
}
function mostrarFotoAlbum() {
  const fotos = C.album.fotos, n = fotos.length, i = album.i;
  const f = fotos[i];
  $('a-etiqueta').textContent = `${C.album.titulo} · ${i + 1}/${n}`;
  $('a-foto').src = f.src;
  $('a-texto').textContent = i === n - 1 ? `${f.texto} ${C.album.cierre}` : f.texto;
  const pol = $('a-polaroid'); pol.classList.remove('cambia'); void pol.offsetWidth; pol.classList.add('cambia');
  pol.style.transform = `rotate(${i % 2 ? 1.5 : -1.5}deg)`;
  if (i === n - 1) album.visto = true;
}
function pasarAlbum(d) { const n = C.album.fotos.length; album.i = (album.i + d + n) % n; sonido('hablar'); mostrarFotoAlbum(); }
function cerrarAlbum() {
  $('album').classList.add('oculto'); setEstado('jugando');
  if (album.visto) aviso('📷 ¡Viste todo el álbum! 💕', 2500);
}
$('a-ant').addEventListener('click', () => pasarAlbum(-1));
$('a-sig').addEventListener('click', () => pasarAlbum(1));
$('a-cerrar').addEventListener('click', cerrarAlbum);
addEventListener('keydown', (e) => {
  if (estado !== 'album') return;
  if (e.code === 'ArrowLeft') pasarAlbum(-1); else if (e.code === 'ArrowRight') pasarAlbum(1); else if (e.code === 'Escape') cerrarAlbum();
});

// ---------- Cartas: sobre que se abre y hoja escrita a mano ----------
let alCerrarCarta = null;
function abrirSobre(c, boton, alCerrar) {
  alCerrarCarta = alCerrar;
  $('sobre-para').textContent = c.sobre;
  $('sobre-caja').classList.remove('abierto');
  $('sobre').classList.remove('oculto');
  $('sobre-caja').onclick = () => {
    if ($('sobre-caja').classList.contains('abierto')) return;
    $('sobre-caja').classList.add('abierto'); sonido('sobre');
    setTimeout(() => { $('sobre').classList.add('oculto'); mostrarHoja(c, boton); }, 1300);
  };
}
function mostrarHoja(c, boton) {
  $('c-titulo').textContent = c.titulo;
  $('c-polaroid').classList.toggle('oculto', !c.foto);
  if (c.foto) $('c-foto').src = c.foto;
  const caja = $('c-texto'); caja.innerHTML = '';
  c.parrafos.forEach((txt, i) => { const p = document.createElement('p'); p.textContent = txt; p.style.animationDelay = `${0.5 + i * 0.9}s`; caja.appendChild(p); });
  const extra = 0.5 + c.parrafos.length * 0.9;
  $('c-firma').textContent = c.firma; $('c-firma').style.animationDelay = `${extra}s`;
  $('c-boton').textContent = boton;
  $('c-pie').style.animationDelay = `${extra + 0.6}s`;
  $('carta').classList.remove('oculto');
  $('c-hoja').scrollTop = 0;
}
$('c-boton').addEventListener('click', () => { $('carta').classList.add('oculto'); const f = alCerrarCarta; alCerrarCarta = null; f && f(); });
// Tocar la hoja muestra todo de una vez
$('c-hoja').addEventListener('click', (e) => { if (e.target.id !== 'c-boton') $('c-hoja').classList.add('ya'); });

// =====================================================================
//  FINAL: la tarta
// =====================================================================
const fin = { apagadas: 0, soplando: false, acum: 0, listo: false, fundido: 0, tf: 0, teamo: false, fotos: [], fugaces: [], tFoto: 0, iFoto: 0, cancion: false, boton: false };
// Fotos que suben como farolitos al final: las del álbum y las de los recuerdos
const cargarImg = (src) => { const i = new Image(); i.src = src; return i; };
const FOTOS_FINAL = [...ALBUM_IMGS, ...C.recuerdos.filter((r) => r.foto).map((r) => cargarImg(r.foto)),
  ...C.memoria.fotos.map(cargarImg), ...(C.fotosFinal || []).map(cargarImg)]
  .map((im, i, a) => a[(i * 7) % a.length]); // mezcladas para que no salgan seguidas las del mismo tipo
const LLEGAN = 15, CARTA_T = 19; // segundos (desde que se apagan las velas) en que se juntan y aparece la carta
const COLORES = ['#ff4f97', '#ffd23f', '#5ec8ff', '#7ee081', '#b388ff', '#ff9f5a'];
let FW = 960, FHV = 540, fesc = 1;
const FH = 540;

// En pantallas altas (celular vertical) la escena queda un poco más arriba del borde, no pegada abajo
function cieloArriba() { return -(FHV - FH) * 0.55; }
function empezarFinal() {
  setEstado('saludo');
  bocadillo = { texto: C.saludoFinal };
  sonido('hablar'); soltarControles();
  setTimeout(() => {
    setEstado('final');
    Object.assign(fin, { apagadas: 0, soplando: false, acum: 0, listo: false, fundido: 1, tf: 0, teamo: false, fotos: [], fugaces: [], tFoto: 0, iFoto: 0, cancion: false, boton: false });
    $('leer-caja').classList.add('oculto');
    particulas = [];
    $('soplar-caja').classList.remove('oculto');
  }, 2600);
}
function posVelas(cx) {
  const v = [];
  for (let i = 0; i < 10; i++) v.push({ x: cx - 72 + i * 16, y: 276 });
  for (let i = 0; i < 9; i++) v.push({ x: cx - 64 + i * 16, y: 288 });
  return v;
}
function lanzarConfeti(n) {
  for (let i = 0; i < n; i++)
    particulas.push({ tipo: Math.random() < 0.25 ? 'corazon' : 'confeti', x: Math.random() * FW, y: cieloArriba() - 20 - Math.random() * 200,
      vx: (Math.random() - 0.5) * 80, vy: 60 + Math.random() * 120, g: 40, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 8,
      vida: 7, max: 7, color: COLORES[(Math.random() * COLORES.length) | 0] });
}
function actualizarFinal(dt) {
  fin.fundido = Math.max(0, fin.fundido - dt * 1.5);
  if (fin.soplando && fin.apagadas < 19) {
    fin.acum += dt;
    while (fin.acum > 0.07 && fin.apagadas < 19) {
      fin.acum -= 0.07;
      const v = posVelas(FW / 2)[fin.apagadas];
      particulas.push({ tipo: 'humo', x: v.x, y: v.y - 30, vx: (Math.random() - 0.5) * 20, vy: -40, vida: 1.2, max: 1.2 });
      fin.apagadas++; sonido('apagar');
      if (fin.apagadas === 19) { fin.listo = true; cancion(); lanzarConfeti(160); }
    }
  }
  if (fin.listo && Math.random() < dt * 12) lanzarConfeti(1);
  // Fuegos artificiales y "Te amo" en el cielo
  if (fin.listo) {
    fin.tf += dt;
    if (fin.tf > 0.5 && Math.random() < dt * 2.4) cohete(false);
    if (!fin.teamo && fin.tf > 1.4) { fin.teamo = true; cohete(true); }
    const s = Math.min(FW * 0.72, 470) / 600, k = Math.min(1, dt * 2.6);
    for (const p of particulas) {
      if (p.tipo === 'cohete' && p.vida <= dt) explotar(p);
      // cada chispa va a su lugar en el texto, siempre centrado aunque cambie el tamaño de la pantalla
      if (p.tipo === 'letra') { p.x += (FW / 2 + p.ox * s - p.x) * k; p.y += (CIELO_Y + p.oy * s - p.y) * k; p.vida = p.max; }
    }
    // La canción entra cuando termina el "Happy birthday"
    if (!fin.cancion && fin.tf > 9.4) { fin.cancion = true; sonarCancion(); }
    // Estrellas fugaces
    if (Math.random() < dt * 0.35) {
      const arriba = cieloArriba();
      fin.fugaces.push({ x: FW * (0.3 + Math.random() * 0.8), y: arriba + 20 + Math.random() * Math.max(40, -arriba + 40), vida: 0.9, max: 0.9 });
    }
    for (const e of fin.fugaces) { e.x -= 520 * dt; e.y += 230 * dt; e.vida -= dt; }
    fin.fugaces = fin.fugaces.filter((e) => e.vida > 0);
    // Pétalos de rosa cayendo
    if (Math.random() < dt * 5) particulas.push({ tipo: 'petalo', x: Math.random() * FW, y: cieloArriba() - 10, vx: 20 + Math.random() * 30, vy: 40 + Math.random() * 40,
      g: 0, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 4, vida: 12, max: 12, color: ['#ff8fb8', '#ffb3d1', '#ff6fa6', '#ffd1e3'][(Math.random() * 4) | 0] });
    // Jigglypuff canta: notitas musicales
    if (fin.tf > 3 && Math.random() < dt * 2.2) { const j = posJiggly(); particulas.push({ tipo: 'nota', x: j.x + 18, y: j.y - 70, vx: 10 + Math.random() * 20, vy: -45, vida: 2.4, max: 2.4,
      color: COLORES[(Math.random() * COLORES.length) | 0], s: Math.random() < 0.5 ? '♪' : '♫' }); }
    // Corazoncitos que suben cuando ya están juntos
    if (fin.tf > LLEGAN + 3 && Math.random() < dt * 3)
      particulas.push({ tipo: 'corazon', x: FW / 2 + (Math.random() - 0.5) * 60, y: 430, vx: (Math.random() - 0.5) * 30, vy: -70, vida: 2.6, max: 2.6, color: '#ff7ab6' });
    if (!fin.boton && fin.tf > CARTA_T) { fin.boton = true; mostrarBotonCarta(false); }
  }
}
const TEXTO_CIELO = 'Te amo';
const CIELO_Y = 140; // altura del "Te amo" en el cielo
let puntosCielo = null;
function puntosTexto() {
  if (puntosCielo) return puntosCielo;
  const c = document.createElement('canvas'); c.width = 600; c.height = 170;
  const x = c.getContext('2d');
  x.font = `800 150px ${FUENTE}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff';
  x.fillText(TEXTO_CIELO, 300, 90, 580);
  const d = x.getImageData(0, 0, 600, 170).data, pts = [];
  for (let py = 0; py < 170; py += 6) for (let px = 0; px < 600; px += 6) if (d[(py * 600 + px) * 4 + 3] > 140) pts.push([px - 300, py - 90]);
  return (puntosCielo = pts);
}
function cohete(grande) {
  const arriba = cieloArriba();
  const x = grande ? FW / 2 : FW * 0.1 + Math.random() * FW * 0.8;
  const ty = grande ? CIELO_Y : arriba + 50 + Math.random() * (230 - arriba - 50);
  const vy = -560, vida = (470 - ty) / -vy;
  particulas.push({ tipo: 'cohete', grande, x, y: 470, vx: grande ? 0 : (Math.random() - 0.5) * 40, vy, vida, max: vida,
    color: COLORES[(Math.random() * COLORES.length) | 0] });
}
function explotar(p) {
  sonido('boom');
  const n = p.grande ? 60 : 38;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, v = (p.grande ? 170 : 110) + Math.random() * 70;
    particulas.push({ tipo: 'fuego', x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 110, vida: 1.4, max: 1.4,
      color: p.grande ? (i % 2 ? '#ffd23f' : '#ff7ab6') : p.color });
  }
  if (!p.grande) return;
  puntosTexto().forEach(([dx, dy], i) => particulas.push({ tipo: 'letra', x: p.x, y: p.y, ox: dx, oy: dy,
    vx: 0, vy: 0, vida: 60, max: 60, fase: Math.random() * 6, color: i % 3 ? '#ffb3d1' : '#fff3a8' }));
}
function velaTarta(x, y, encendida) {
  const alto = 24, top = y - alto;
  ctx.fillStyle = '#fff3c4'; ctx.fillRect(x - 3, top, 7, alto);
  ctx.fillStyle = '#ff8fb8'; ctx.fillRect(x - 3, top + 5, 7, 3); ctx.fillRect(x - 3, top + 13, 7, 3);
  if (!encendida) return;
  const f = 1 + Math.sin(tiempo * 18 + x) * 0.15;
  const g = ctx.createRadialGradient(x, top - 8, 0, x, top - 8, 20);
  g.addColorStop(0, 'rgba(255,210,120,.6)'); g.addColorStop(1, 'rgba(255,210,120,0)');
  ctx.fillStyle = g; circulo(x, top - 8, 20);
  ctx.fillStyle = '#ffa52e'; elipse(x, top - 8, 4 * f, 7 * f);
  ctx.fillStyle = '#fff6a8'; elipse(x, top - 7, 2, 4);
}
function piso(cx, ytop, rx, alto, color, colorTop) {
  ctx.fillStyle = color; ctx.fillRect(cx - rx, ytop, rx * 2, alto); elipse(cx, ytop + alto, rx, rx * 0.12);
  ctx.fillStyle = colorTop; elipse(cx, ytop, rx, rx * 0.15);
  for (let x = cx - rx + 8; x < cx + rx - 4; x += 16) { rr(x - 5, ytop, 10, 10 + ((x * 13) % 10), 5); ctx.fill(); }
}
function dibujarFinal() {
  fesc = Math.min(SH / FH, SW / 640); FW = SW / fesc; FHV = SH / fesc;
  ctx.save();
  ctx.scale(fesc, fesc);
  ctx.translate(0, -cieloArriba());
  const arriba = cieloArriba();
  const g = ctx.createLinearGradient(0, arriba, 0, FH);
  g.addColorStop(0, '#24164a'); g.addColorStop(1, '#8a3f8f');
  ctx.fillStyle = g; ctx.fillRect(0, arriba, FW, FHV);
  const r = rng(7);
  for (let i = 0; i < 90; i++) {
    const x = r() * FW, y = arriba + r() * (FHV - 120), f = r() * 6;
    ctx.fillStyle = `rgba(255,255,255,${0.35 + (Math.sin(tiempo * 2 + f) * 0.5 + 0.5) * 0.6})`; circulo(x, y, 0.8 + r() * 1.4);
  }
  const yb = Math.max(arriba + 10, -60) + 18;
  ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, yb); ctx.quadraticCurveTo(FW / 2, yb + 40, FW, yb); ctx.stroke();
  for (let x = 20, i = 0; x < FW; x += 44, i++) {
    const t = x / FW, y = yb + 2 * t * (1 - t) * 40;
    ctx.fillStyle = COLORES[i % COLORES.length];
    ctx.beginPath(); ctx.moveTo(x - 13, y); ctx.lineTo(x + 13, y); ctx.lineTo(x, y + 26); ctx.closePath(); ctx.fill();
  }
  // Estrellas fugaces
  for (const e of fin.fugaces) {
    const a = e.vida / e.max, gr = ctx.createLinearGradient(e.x, e.y, e.x + 90, e.y - 40);
    gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = gr; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(e.x + 90, e.y - 40); ctx.stroke();
    ctx.fillStyle = `rgba(255,255,255,${a})`; circulo(e.x, e.y, 2);
  }
  ctx.textAlign = 'center'; ctx.font = `800 46px ${FUENTE}`; ctx.fillStyle = '#ffe3ef';
  ctx.shadowColor = '#ff4f97'; ctx.shadowBlur = 18;
  ctx.globalAlpha = fin.listo ? Math.max(0, 1 - fin.tf / 1.2) : 1; // el título se apaga para dejar ver el "Te amo"
  ctx.fillText(`¡Feliz cumpleaños, ${C.apodo}!`, FW / 2, 118, FW - 40); ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;
  ctx.font = `700 22px ${FUENTE}`; ctx.fillStyle = '#fff';
  if (!fin.listo) ctx.fillText(fin.soplando ? '¡Sopla, sopla!' : `Sopla las ${C.edad} velas 🎂`, FW / 2, 158);
  else if (fin.tf > 2.5) {
    // Frases que aparecen y se desvanecen una tras otra
    const fr = C.frasesFinal || ['Pide un deseo… 💫'], dur = 4.2, t = fin.tf - 2.5, i = Math.floor(t / dur) % fr.length, u = (t % dur) / dur;
    ctx.globalAlpha = Math.min(1, u * 5, (1 - u) * 5); ctx.shadowColor = '#ff4f97'; ctx.shadowBlur = 10;
    ctx.fillText(fr[i], FW / 2, 228 - u * 6, FW - 30); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  }
  dibujarMantel();
  dibujarRosas(FW / 2);
  const cx = FW / 2;
  ctx.fillStyle = 'rgba(0,0,0,.2)'; elipse(cx, 472, 175, 14);
  ctx.fillStyle = '#f2f2f7'; elipse(cx, 468, 172, 14);
  piso(cx, 390, 150, 76, '#ff8fb8', '#ffe1ec');
  for (let i = -2; i <= 2; i++) corazon(cx + i * 56, 438, 18, '#ff4f97');
  piso(cx, 330, 115, 60, '#fff0f5', '#ffffff');
  ctx.font = `800 34px ${FUENTE}`; ctx.fillStyle = '#ff4f97'; ctx.fillText(String(C.edad), cx, 378);
  piso(cx, 280, 90, 50, '#ff8fb8', '#ffe1ec');
  // Rosas sobre el pastel
  for (let i = -2; i <= 2; i++) rosa(cx + i * 42, 336 + Math.abs(i) * 2, 7, i % 2 ? '#ff6fa6' : '#ff8fb8');
  for (let i = -3; i <= 3; i++) rosa(cx + i * 46, 396 + Math.abs(i) * 2, 8, i % 2 ? '#ff8fb8' : '#e84d8a');
  posVelas(cx).forEach((v, i) => velaTarta(v.x, v.y, i >= fin.apagadas));
  dibujarPortarretratos(cx);
  // Los dos saltan de alegría y luego caminan para juntarse frente al pastel
  const u = fin.listo ? Math.min(1, Math.max(0, (fin.tf - LLEGAN) / 3)) : 0, andan = u > 0 && u < 1;
  const sv = u * u * (3 - 2 * u), dx = 240 - sv * 205, py = 468 + sv * 38;
  const salto = fin.listo && u === 0 ? Math.abs(Math.sin(tiempo * 6)) * 10 : 0;
  dibujarSprite(IMG.novio_derecha, cx - dx, py - salto, 'derecha', andan, tiempo * 0.9, 1.6);
  dibujarSprite(IMG.chivi_izquierda, cx + dx, py - salto, 'izquierda', andan, tiempo * 0.9 + 0.3, 1.6);
  const j = posJiggly(); jigglypuff(j.x, j.y, fin.listo);
  if (u === 1) {
    const lat = 1 + Math.sin(tiempo * 5) * 0.08, hy = py - 118;
    const gl = ctx.createRadialGradient(cx, hy, 0, cx, hy, 60);
    gl.addColorStop(0, 'rgba(255,120,180,.55)'); gl.addColorStop(1, 'rgba(255,120,180,0)');
    ctx.fillStyle = gl; circulo(cx, hy, 60);
    corazon(cx, hy, 30 * lat, '#ff4f97');
  }
  for (const p of particulas) {
    ctx.globalAlpha = Math.max(0, p.vida / p.max);
    if (p.tipo === 'corazon') corazon(p.x, p.y, 10, p.color);
    else if (p.tipo === 'confeti') { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.color; ctx.fillRect(-4, -2.5, 8, 5); ctx.restore(); }
    else if (p.tipo === 'humo') { ctx.fillStyle = 'rgba(220,220,230,.6)'; circulo(p.x, p.y, 3 + (1 - ctx.globalAlpha) * 8); }
    else if (p.tipo === 'cohete') { ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(255,210,120,.45)'; circulo(p.x, p.y + 10, 2); circulo(p.x, p.y + 18, 1.4); ctx.fillStyle = '#fff6c8'; circulo(p.x, p.y, 3); }
    else if (p.tipo === 'fuego') { ctx.fillStyle = p.color; circulo(p.x, p.y, 2.4); }
    else if (p.tipo === 'petalo') { ctx.save(); ctx.translate(p.x + Math.sin(tiempo * 2 + p.rot) * 8, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.color; elipse(0, 0, 5, 3); ctx.fillStyle = 'rgba(255,255,255,.4)'; elipse(-1.5, -1, 2, 1); ctx.restore(); }
    else if (p.tipo === 'nota') { ctx.font = `800 20px ${FUENTE}`; ctx.fillStyle = p.color; ctx.fillText(p.s, p.x + Math.sin(tiempo * 4 + p.y * 0.05) * 6, p.y); }
    else if (p.tipo === 'letra') {
      const b = 0.7 + 0.3 * Math.sin(tiempo * 6 + p.fase);
      ctx.fillStyle = p.color; ctx.globalAlpha = b * 0.28; circulo(p.x, p.y, 5); ctx.globalAlpha = b; circulo(p.x, p.y, 2);
    }
  }
  ctx.globalAlpha = 1;
  ctx.restore();
  if (fin.fundido > 0) { ctx.fillStyle = `rgba(255,255,255,${fin.fundido})`; ctx.fillRect(0, 0, SW, SH); }
}
// Mantel rosado con encaje y corazoncitos (en vez del piso)
function dibujarMantel() {
  ctx.fillStyle = '#ffc9dd'; ctx.fillRect(0, 470, FW, FHV);
  ctx.fillStyle = 'rgba(255,255,255,.35)';
  for (let y = 500, k = 0; y < 470 + FHV; y += 34, k++) for (let x = (k % 2) * 30 + 15; x < FW; x += 60) corazon(x, y, 8, 'rgba(255,111,166,.28)');
  ctx.fillStyle = '#fff4f8'; ctx.fillRect(0, 464, FW, 8);
  for (let x = 0; x < FW + 12; x += 12) { ctx.fillStyle = '#fff4f8'; circulo(x, 472, 6); ctx.fillStyle = '#ffc9dd'; circulo(x, 474, 2); }
}
// Una rosa vista desde arriba: pétalos en espiral
function rosa(x, y, r, color) {
  ctx.fillStyle = '#3f8a4a'; elipse(x - r * 0.9, y + r * 0.6, r * 0.7, r * 0.35); elipse(x + r * 0.9, y + r * 0.6, r * 0.7, r * 0.35);
  ctx.fillStyle = color; circulo(x, y, r);
  ctx.fillStyle = 'rgba(120,0,50,.22)'; circulo(x + r * 0.15, y + r * 0.1, r * 0.72);
  ctx.fillStyle = color; circulo(x - r * 0.1, y - r * 0.05, r * 0.6);
  ctx.fillStyle = 'rgba(120,0,50,.28)'; circulo(x, y, r * 0.35);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; circulo(x - r * 0.4, y - r * 0.45, r * 0.25);
}
// Rosales a los lados del pastel
function dibujarRosas(cx) {
  const cols = ['#ff6fa6', '#ff8fb8', '#e84d8a', '#ffb3d1'];
  for (let fila = 0; fila < 2; fila++)
    for (let x = 14 + fila * 22; x < FW; x += 44) {
      if (Math.abs(x - cx) < 190) continue;
      const y = 486 + fila * 16 + Math.sin(x) * 3;
      ctx.fillStyle = '#2f7a3c'; elipse(x, y + 4, 16, 7);
      rosa(x, y, 9 + (x % 3), cols[(x / 22 | 0) % cols.length]);
    }
  // En pantallas altas sobra mantel abajo: ramitos de rosas esparcidos
  const fondo = FH + (FHV - FH) * 0.45 - 30;
  if (fondo > 600) {
    const r = rng(11);
    for (let i = 0; i < 26; i++) {
      const x = 20 + r() * (FW - 40), y = 570 + r() * (fondo - 570);
      if (y < 620 && Math.abs(x - cx) < 120) continue;
      ctx.fillStyle = '#2f7a3c'; elipse(x, y + 4, 13, 5);
      rosa(x, y, 7 + r() * 4, cols[i % cols.length]);
    }
  }
}
// Jigglypuff cantando al lado del pastel
function posJiggly() { return { x: FW / 2 + 152, y: 522 }; }
function jigglypuff(x, y, canta) {
  const bote = canta ? Math.abs(Math.sin(tiempo * 4)) * 5 : 0, r = 30, cy = y - r - bote;
  ctx.save(); ctx.translate(x, cy); ctx.rotate(canta ? Math.sin(tiempo * 2) * 0.08 : 0);
  ctx.fillStyle = 'rgba(0,0,0,.15)'; ctx.restore(); elipse(x, y, 24, 5);
  ctx.save(); ctx.translate(x, cy); ctx.rotate(canta ? Math.sin(tiempo * 2) * 0.08 : 0);
  // patitas y orejas
  ctx.fillStyle = '#f7a6c4'; elipse(-13, r - 2, 9, 5); elipse(13, r - 2, 9, 5);
  ctx.fillStyle = '#ffbcd6';
  ctx.beginPath(); ctx.moveTo(-24, -14); ctx.lineTo(-20, -40); ctx.lineTo(-6, -24); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(24, -14); ctx.lineTo(20, -40); ctx.lineTo(6, -24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3b2340';
  ctx.beginPath(); ctx.moveTo(-19, -24); ctx.lineTo(-19, -36); ctx.lineTo(-12, -27); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(19, -24); ctx.lineTo(19, -36); ctx.lineTo(12, -27); ctx.closePath(); ctx.fill();
  // cuerpo redondo
  ctx.fillStyle = '#ffbcd6'; circulo(0, 0, r);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; circulo(-10, -12, 9);
  // rulito en la frente
  ctx.strokeStyle = '#f48cb6'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, -22, 8, Math.PI * 0.9, Math.PI * 2.3); ctx.stroke();
  // ojos grandes
  for (const s of [-1, 1]) {
    ctx.fillStyle = '#fff'; circulo(s * 11, -2, 9);
    ctx.fillStyle = '#2f8fa0'; circulo(s * 11 + s, 0, 6.5);
    ctx.fillStyle = '#123a44'; circulo(s * 11 + s, 1, 3.5);
    ctx.fillStyle = '#fff'; circulo(s * 11 - 2, -4, 2.6);
  }
  // cachetes y boca (canta: boca abierta)
  ctx.fillStyle = 'rgba(255,100,150,.45)'; elipse(-20, 10, 5, 3); elipse(20, 10, 5, 3);
  ctx.fillStyle = '#b8325f';
  if (canta) elipse(0, 15, 4, 3 + Math.abs(Math.sin(tiempo * 6)) * 3); else { ctx.fillRect(-3, 13, 6, 2); }
  // brazitos con micrófono
  ctx.fillStyle = '#ffbcd6'; elipse(-r + 2, 8, 6, 5);
  if (canta) { ctx.fillStyle = '#3b2340'; ctx.fillRect(r - 6, 4, 4, 16); ctx.fillStyle = '#6b6b78'; circulo(r - 4, 2, 5); ctx.fillStyle = '#ffbcd6'; elipse(r - 4, 14, 6, 5); }
  else elipse(r - 2, 8, 6, 5);
  ctx.restore();
}
// Portarretratos alrededor del pastel, sin tapar a los personajes ni el "Te amo".
// Cuántos caben depende de la pantalla; las fotos van cambiando solas con un fundido suave.
function lugaresFotos(cx) {
  const L = [], half = FW / 2;
  const texto = 290 * Math.min(FW * 0.72, 470) / 600; // medio ancho del "Te amo"
  const sep = half > 540 ? Math.min(390, half - 175) : Math.min(250, half - 64);
  L.push([cx - sep, 248, 100], [cx + sep, 248, 100]);               // a los lados, sobre las cabezas
  if (half - 62 - 48 > texto + 8) L.push([cx - half + 62, 118, 84], [cx + half - 62, 118, 84]); // junto al "Te amo"
  if (half - 50 - 40 > 275) L.push([cx - half + 50, 392, 72], [cx + half - 50, 392, 72]);       // afuera de los personajes
  if (half - 60 - 50 > 300) L.push([cx - half + 60, 262, 84], [cx + half - 60, 262, 84]);       // pantallas muy anchas
  // Celular vertical: mucho cielo arriba de los banderines
  const arriba = cieloArriba();
  for (let fila = 0, y = -150; y - 70 > arriba; fila++, y -= 185)
    for (let c = 0; c < 3; c++) L.push([FW * (0.2 + c * 0.3) + (fila % 2 ? 26 : -26) * (c - 1 || 1), y + (c === 1 ? -30 : 0), 108]);
  // Y abajo, sobre el mantel (también en celular vertical)
  const fondo = FH + (FHV - FH) * 0.45;
  for (let fila = 0, y = 640; y + 90 < fondo - 70; fila++, y += 175)
    for (let c = 0; c < 3; c++) L.push([FW * (0.2 + c * 0.3), y + (c === 1 ? 24 : 0) * (fila % 2 ? -1 : 1), 100]);
  return L;
}
function dibujarPortarretratos(cx) {
  const F = FOTOS_FINAL.length; if (!F) return;
  const aparece = fin.listo ? 1 : Math.min(1, Math.max(0, 1 - fin.fundido)), per = 4.5;
  const lugares = lugaresFotos(cx), S = lugares.length;
  lugares.forEach(([x0, y0, w], k) => {
    const h = w * 0.96, lado = x0 < cx ? -1 : 1;
    const x = x0, y = y0 + Math.sin(tiempo * 1.2 + k * 1.7) * 3;
    // cada marco cambia en un momento distinto; todos muestran fotos diferentes
    const fase = tiempo / per + k / S, n = Math.floor(fase), m = Math.min(1, Math.max(0, (fase - n - 0.85) / 0.15));
    const a = FOTOS_FINAL[(n * S + k) % F], b = FOTOS_FINAL[((n + 1) * S + k) % F];
    ctx.save(); ctx.globalAlpha = aparece; ctx.translate(x, y);
    ctx.rotate(lado * -0.06 + ((k * 37) % 7 - 3) * 0.012 + Math.sin(tiempo * 0.9 + k) * 0.015);
    const gl = ctx.createRadialGradient(0, 0, 10, 0, 0, w * 0.95);
    gl.addColorStop(0, 'rgba(255,190,220,.4)'); gl.addColorStop(1, 'rgba(255,190,220,0)');
    ctx.fillStyle = gl; circulo(0, 0, w * 0.95);
    const p = w * 0.08, pie = w * 0.28;
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-w / 2 - p + 2, -h / 2 - p + 4, w + p * 2, h + p + pie);
    ctx.fillStyle = '#fffdf8'; ctx.fillRect(-w / 2 - p, -h / 2 - p, w + p * 2, h + p + pie);
    fotoRecortada(a, -w / 2, -h / 2, w, h);
    if (m > 0) { ctx.globalAlpha = aparece * m; fotoRecortada(b, -w / 2, -h / 2, w, h); ctx.globalAlpha = aparece; }
    ctx.fillStyle = 'rgba(255,170,205,.85)'; ctx.save(); ctx.rotate(lado * 0.08); ctx.fillRect(-w * 0.22, -h / 2 - p - 7, w * 0.44, 13); ctx.restore();
    corazon(0, h / 2 + pie * 0.5, w * 0.11, '#ff4f97');
    rosa(lado * (w / 2 + 2), h / 2 + pie * 0.7, w * 0.08, '#ff6fa6');
    ctx.restore();
  });
}
function mostrarBotonCarta(yaLeida) {
  $('b-leer').textContent = yaLeida ? '💌 Leer otra vez' : '💌 Tienes una carta';
  $('b-leer').classList.toggle('brilla', !yaLeida);
  $('b-campus').classList.toggle('oculto', !yaLeida);
  $('leer-caja').classList.remove('oculto');
}
function mostrarCarta() {
  setEstado('carta');
  $('leer-caja').classList.add('oculto');
  abrirSobre(C.cartaFinal, 'Ver el cielo otra vez ✨', () => { setEstado('final'); mostrarBotonCarta(true); });
}
function volverAlCampus() {
  $('leer-caja').classList.add('oculto'); fin.listo = false;
  pararCancion(); reiniciar(); seguirCamara(0); setEstado('jugando'); iniciarMusica();
}
$('b-leer').addEventListener('click', () => { sonido('sobre'); mostrarCarta(); });
$('b-campus').addEventListener('click', volverAlCampus);

// ---------- Botones ----------
$('b-empezar').addEventListener('click', () => {  desbloquearVideos(); if (esTactil) pantallaGrande();
  audio(); iniciarMusica(); $('inicio').classList.add('oculto'); setEstado('jugando');
  aviso('🕯️ Busca las 19 velas: en el campus y dentro de los bloques', 4000);
});
$('b-soplar').addEventListener('click', () => { audio(); prepararCancion(); pararMusica(); fin.soplando = true; $('soplar-caja').classList.add('oculto'); });
$('h-musica').addEventListener('click', () => { musica.on = !musica.on; $('h-musica').textContent = musica.on ? '🔊' : '🔇'; videoSilencio(); silenciarCancion(); });
$('i-texto').innerHTML = `Un juego hecho con amor para <b>${C.nombre}</b>, la mujer más hermosa de este mundo. 💕`;

// ---------- Pantalla grande ----------
// El navegador solo deja ponerla después de un toque: al girar, se activa con el primer toque
const esTactil = navigator.maxTouchPoints > 0;
const raiz = document.documentElement;
const pedirGrande = raiz.requestFullscreen || raiz.webkitRequestFullscreen;
const puedeGrande = !!pedirGrande && (document.fullscreenEnabled || document.webkitFullscreenEnabled);
const enGrande = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
const appInstalada = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
let grandePendiente = false;
async function pantallaGrande() {
  grandePendiente = false;
  if (!puedeGrande) return;
  try {
    if (!enGrande()) await pedirGrande.call(raiz, { navigationUI: 'hide' });
    if (esTactil) await screen.orientation?.lock?.('landscape');
  } catch (e) { /* el celular no lo permite: se sigue jugando normal */ }
}
function alternarGrande() {
  if (enGrande()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  else pantallaGrande();
}
function verGrande() { $('h-grande').textContent = enGrande() ? '✕ ⛶' : '⛶'; }
document.addEventListener('fullscreenchange', verGrande);
document.addEventListener('webkitfullscreenchange', verGrande);
addEventListener('touchend', (e) => {
  if (grandePendiente && !girando && !enGrande() && !e.target.closest?.('#h-grande, #b-empezar')) pantallaGrande();
}, true);
$('h-grande').addEventListener('click', alternarGrande);
$('g-grande').addEventListener('click', pantallaGrande);
if (puedeGrande) {
  $('h-grande').classList.remove('oculto'); $('g-grande').classList.toggle('oculto', !esTactil);
  $('i-grande').textContent = 'Para verlo mejor, toca ⛶ y se pone en pantalla grande.';
} else if (esTactil && !appInstalada) {
  $('i-grande').textContent = 'En iPhone, para verlo en grande: Compartir → Agregar a inicio, y ábrelo desde ahí.';
}

// ---------- Bucle principal ----------
let ultimoT = performance.now();
let ultimoError = null;
let girando = false;
function bucle(ahora) {
  requestAnimationFrame(bucle); // siempre sigue, aunque un cuadro falle
  const dt = Math.max(0, Math.min(((ahora - ultimoT) / 1000) || 0, 1 / 30));
  ultimoT = ahora; tiempo += dt;
  // Teléfono parado: todo queda en pausa hasta que lo giren
  const parado = telefonoParado();
  if (parado !== girando) {
    girando = parado; soltarControles(); P.vx = P.vy = 0;
    $('girar').classList.toggle('oculto', !girando);
    if (!girando) grandePendiente = true;
    vigilarVideos();
    const it = itemActual();
    if (!girando && it && it.el && debeSonar(it)) it.el.play().catch(() => {});
  }
  if (girando) { tiempo -= dt; return; }
  try {
    if (canvas.width !== Math.round((innerWidth || 960) * dpr) || canvas.height !== Math.round((innerHeight || 540) * dpr)) ajustar();
    if (estado === 'jugando') actualizar(dt);
    else if (estado !== 'final' && estado !== 'carta') { escena.actualizar?.(dt); actualizarNPCs(dt); }
    if (estado === 'final' || estado === 'carta') actualizarFinal(dt);
    actualizarParticulas(dt);
    videoActualizar();
    // Si algo dejó la posición inválida, vuelve a un lugar seguro
    if (!Number.isFinite(P.x + P.y + P.vx + P.vy)) { const e = escena.entrada || INICIO; Object.assign(P, { x: e.x, y: e.y, vx: 0, vy: 0 }); seguirCamara(0); }
    if (!Number.isFinite(camX + camY)) seguirCamara(0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, SW, SH);
    if (estado === 'final' || estado === 'carta') dibujarFinal();
    else {
      if (estado === 'inicio') seguirCamara(0);
      dibujarMundo();
      if (estado === 'cine') dibujarCine();
    }
  } catch (err) {
    if (!ultimoError) console.error(err);
    ultimoError = err;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.restore?.();
    ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillRect(0, SH - 40, SW, 40);
    ctx.fillStyle = '#ffd23f'; ctx.font = '14px monospace'; ctx.textAlign = 'left';
    ctx.fillText('Error: ' + (err && err.message), 10, SH - 15);
  }
}

crearNPCs();
reiniciar();
seguirCamara(0);
requestAnimationFrame(bucle);

// Atajos para probar: ?esc=lab  ?pos=790,1700  ?velas  ?final  ?carta  ?quiz
const prueba = new URLSearchParams(location.search);
if (['pos', 'velas', 'final', 'esc', 'carta', 'quiz', 'memoria', 'album'].some((k) => prueba.has(k))) {
  $('inicio').classList.add('oculto'); setEstado('jugando');
  if (prueba.has('esc')) { escena = ESCENAS[prueba.get('esc')]; Object.assign(P, escena.entrada || {}); actualizarHUD(); if (escena.id === 'auditorio') videoEntrar(); }
  if (prueba.has('pos')) { const [x, y] = prueba.get('pos').split(',').map(Number); P.x = x; P.y = y; }
  seguirCamara(0);
  if (prueba.has('velas')) { velas.forEach((v) => (v.tomada = true)); velasTomadas = velas.length; actualizarHUD(); }
  if (prueba.has('final')) empezarFinal();
  if (prueba.has('memoria')) { escena = ESCENAS[MEMORIA_POS.lugar]; P.x = MEMORIA_POS.x + 90; P.y = MEMORIA_POS.y; P.dir = 'izquierda'; actualizarHUD(); seguirCamara(0); }
  if (prueba.has('album')) { escena = ESCENAS[ALBUM_POS.lugar]; P.x = ALBUM_POS.x; P.y = ALBUM_POS.y + 110; P.dir = 'arriba'; actualizarHUD(); seguirCamara(0); }
  if (prueba.has('quiz')) { P.x = QUIZ_POS.x + 70; P.y = QUIZ_POS.y; P.dir = 'izquierda'; seguirCamara(0); }
  if (prueba.has('carta')) { setEstado('sobre'); abrirSobre(C.cartaFinal, 'Cerrar', () => setEstado('jugando')); }
}
