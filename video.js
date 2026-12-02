'use strict';
// =====================================================================
//  PANTALLA DEL AUDITORIO: lista de videos (y un video hecho con fotos)
//  Los videos se configuran en config.js → videos
// =====================================================================
const CINE_POS = { x: 440, y: 368 };
const FINAL_SEG = 5; // segundos del cierre "Te amo, mi Chivi" al terminar la lista

let LISTA_N = 0;
const LISTA = (C.videos || []).map((v) => {
  const it = { ...v, tipo: v.fotos ? 'fotos' : 'video' };
  if (it.tipo === 'video') {
    const el = document.createElement('video');
    el.src = v.src; el.preload = LISTA_N++ === 0 ? 'auto' : 'metadata'; el.playsInline = true; el.setAttribute('playsinline', '');
    it.el = el;
  } else {
    it.imgs = v.fotos.map((src) => { const im = new Image(); im.src = src; return im; });
    it.seg = v.seg || 4.5;
  }
  return it;
});

let vidActivo = false, vidI = 0, vidFase = 'item', vidT0 = 0;

function itemActual() { return LISTA[vidI]; }
function detenerItems() { for (const it of LISTA) if (it.el) it.el.pause(); }
function empezarItem(i) {
  if (!LISTA.length) return;
  detenerItems();
  vidI = (i + LISTA.length) % LISTA.length; vidFase = 'item'; vidT0 = tiempo;
  const it = itemActual();
  if (it.tipo === 'fotos') { if (musica.on) iniciarMusica(); return; }
  pararMusica();
  const v = it.el;
  try { v.currentTime = 0; } catch (e) { /* sin soporte para saltar */ }
  if (v.currentTime > 0.5) v.load(); // el servidor local no deja retroceder: se recarga
  v.muted = !musica.on;
  const yo = vidI;
  v.play().catch(() => {
    // Solo reintenta (sin sonido) si este video todavía debe sonar
    if (vidActivo && vidI === yo && vidFase === 'item' && escena.id === 'auditorio' && !document.hidden) { v.muted = true; v.play().catch(() => {}); }
  });
}
function siguienteItem() {
  if (vidI + 1 < LISTA.length) empezarItem(vidI + 1);
  else { detenerItems(); pararMusica(); vidFase = 'cierre'; vidT0 = tiempo; }
}
function videoEntrar() { vidActivo = true; pararMusica(); empezarItem(0); }
function videoSalir() {
  if (!vidActivo) return;
  vidActivo = false; detenerItems(); cerrarCine();
  if (estado === 'jugando' || estado === 'cine') iniciarMusica();
}
// En celular el sonido solo se permite tras un toque: se "desbloquea" cada video al empezar
function desbloquearVideos() {
  for (const it of LISTA) if (it.el && it.el.paused) { try { const p = it.el.play(); if (p) p.catch(() => {}); it.el.pause(); } catch (e) {} }
}
function videoSilencio() { for (const it of LISTA) if (it.el) it.el.muted = !musica.on; }
function videoSonando() { const it = itemActual(); return vidActivo && vidFase === 'item' && it && (it.tipo === 'fotos' || !it.el.paused); }
// Vigilante: cualquier video que no deba sonar se pausa, pase lo que pase
function debeSonar(it) { return vidActivo && escena.id === 'auditorio' && vidFase === 'item' && itemActual() === it && !document.hidden && !girando; }
function vigilarVideos() {
  if (vidActivo && escena.id !== 'auditorio') videoSalir();
  for (const it of LISTA) if (it.el && !it.el.paused && !debeSonar(it)) it.el.pause();
}
document.addEventListener('visibilitychange', () => {
  vigilarVideos();
  const it = itemActual();
  if (!document.hidden && it && it.el && debeSonar(it)) it.el.play().catch(() => {});
});
function videoActualizar() {
  vigilarVideos();
  if (!vidActivo || !LISTA.length) return;
  const it = itemActual();
  if (vidFase === 'item') {
    if (it.tipo === 'video') {
      const fin = it.fin || (it.el.duration ? it.el.duration - 0.05 : Infinity);
      if (it.el.currentTime >= fin || it.el.ended) siguienteItem();
    } else if (tiempo - vidT0 >= it.imgs.length * it.seg) siguienteItem();
  } else if (tiempo - vidT0 > FINAL_SEG) empezarItem(0);
}

// Dibuja una imagen o video llenando el rectángulo (como "cover")
function cubrir(g, src, sw, sh, x, y, w, h, zoomK = 1, px = 0, py = 0) {
  const k = Math.max(w / sw, h / sh) * zoomK;
  const dw = sw * k, dh = sh * k;
  g.drawImage(src, x + (w - dw) / 2 + px * (dw - w) / 2, y + (h - dh) / 2 + py * (dh - h) / 2, dw, dh);
}

// Tapa las letras del video y escribe tus pensamientos encima
function pensamientos(g, it, x, y, w, h, s) {
  const y0 = y + h * it.taparTexto.desde, y1 = y + h * it.taparTexto.hasta, bh = y1 - y0;
  const gr = g.createLinearGradient(0, y0 - 10 * s, 0, y1 + 14 * s);
  gr.addColorStop(0, 'rgba(46,14,48,0)'); gr.addColorStop(0.12, 'rgba(46,14,48,.985)');
  gr.addColorStop(0.85, 'rgba(46,14,48,.985)'); gr.addColorStop(1, 'rgba(46,14,48,0)');
  g.fillStyle = gr; g.fillRect(x, y0 - 10 * s, w, bh + 24 * s);
  const fin = it.fin || it.el.duration || 30, lista = it.pensamientos;
  const tv = it.el.currentTime, dur = fin / lista.length;
  const i = Math.min(lista.length - 1, Math.floor(tv / dur)), p = (tv - i * dur) / dur;
  const a = Math.max(0, Math.min(1, p * 5, (1 - p) * 5));
  // Partir la frase en renglones que quepan
  g.font = `800 ${17 * s}px ${FUENTE}`; g.textAlign = 'center';
  const palabras = lista[i].split(' '), lineas = []; let l = '';
  for (const pa of palabras) { const tt = l ? l + ' ' + pa : pa; if (g.measureText(tt).width > w - 28 * s && l) { lineas.push(l); l = pa; } else l = tt; }
  if (l) lineas.push(l);
  const lh = 22 * s, cy = (y0 + y1) / 2 - ((lineas.length - 1) * lh) / 2 + 6 * s;
  g.globalAlpha = a;
  const cols = ['#ff9cc9', '#ffffff', '#ffe08a'];
  lineas.forEach((ln, k) => {
    g.shadowColor = 'rgba(255,79,151,.8)'; g.shadowBlur = 10 * s;
    g.fillStyle = cols[(i + k) % cols.length]; g.fillText(ln, x + w / 2, cy + k * lh + (1 - a) * 6 * s);
  });
  g.shadowBlur = 0;
  g.font = `700 ${9 * s}px ${FUENTE}`; g.fillStyle = 'rgba(255,209,227,.8)';
  g.fillText('mis pensamientos hacia ti', x + w / 2, y0 + 12 * s);
  g.globalAlpha = 1;
}

// Dibuja la pantalla (video, fotos o cierre) en un rectángulo de cualquier lienzo
function dibujarVideo(g, x, y, w, h) {
  g.save();
  g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = '#120a18'; g.fillRect(x, y, w, h);
  const s = w / 200;
  const t = (txt, tx, ty, tam, color, peso = 800) => {
    g.font = `${peso} ${tam * s}px ${FUENTE}`; g.textAlign = 'center'; g.fillStyle = color; g.fillText(txt, tx, ty);
  };
  const cinta = (txt) => {
    const bh = 20 * s;
    g.fillStyle = 'rgba(30,8,30,.6)'; g.fillRect(x, y + h - bh, w, bh);
    t(txt, x + w / 2, y + h - 6 * s, 10, '#ffd1e3');
  };
  const it = itemActual();
  g.imageSmoothingEnabled = true;
  if (vidActivo && vidFase === 'cierre') {
    const k = Math.min(1, (tiempo - vidT0) / 0.8);
    const gr = g.createLinearGradient(x, y, x, y + h);
    gr.addColorStop(0, '#ff9cc9'); gr.addColorStop(1, '#7a2a8a');
    g.fillStyle = gr; g.fillRect(x, y, w, h);
    g.globalAlpha = k;
    for (let i = 0; i < 10; i++) {
      const hx = x + ((i * 53) % 190) * s + 5 * s, hy = y + h - ((tiempo * 30 + i * 40) % (h + 20));
      g.fillStyle = 'rgba(255,255,255,.35)'; g.font = `${12 * s}px ${FUENTE}`; g.fillText('♥', hx, hy);
    }
    g.shadowColor = '#ff4f97'; g.shadowBlur = 12 * s;
    t('Te amo,', x + w / 2, y + h * 0.38, 26, '#fff');
    t(`mi ${C.apodo} 💖`, x + w / 2, y + h * 0.55, 26, '#fff');
    g.shadowBlur = 0;
    t(`Feliz cumpleaños ${C.edad}`, x + w / 2, y + h * 0.75, 12, '#ffe3ef');
    t(`para ${C.nombre}, de tu novio`, x + w / 2, y + h * 0.86, 9, '#ffe3ef', 700);
    g.globalAlpha = 1;
  } else if (vidActivo && it && it.tipo === 'fotos') {
    // Video hecho con sus fotos: zoom suave, fundidos y frases
    const el = tiempo - vidT0, n = it.imgs.length;
    const i = Math.min(n - 1, Math.floor(el / it.seg)), p = (el - i * it.seg) / it.seg;
    const foto = (j, pp, alfa) => {
      const im = it.imgs[j]; if (!im.complete || !im.naturalWidth) return;
      g.globalAlpha = alfa;
      const dir = j % 2 ? -1 : 1;
      cubrir(g, im, im.naturalWidth, im.naturalHeight, x, y, w, h, 1.04 + pp * 0.12, dir * (pp - 0.5) * 0.8, -0.2 + pp * 0.3);
      g.globalAlpha = 1;
    };
    foto(i, p, 1);
    const fundido = 0.6 / it.seg;
    if (p > 1 - fundido && i + 1 < n) foto(i + 1, 0, (p - (1 - fundido)) / fundido);
    // Viñeta suave
    const vg = g.createRadialGradient(x + w / 2, y + h / 2, w * 0.3, x + w / 2, y + h / 2, w * 0.85);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(40,0,30,.45)');
    g.fillStyle = vg; g.fillRect(x, y, w, h);
    // Título al inicio
    if (el < 2.2) {
      g.globalAlpha = Math.min(1, (2.2 - el) / 0.6);
      g.fillStyle = 'rgba(40,8,40,.55)'; g.fillRect(x, y + h * 0.38, w, h * 0.2);
      t(it.titulo || '', x + w / 2, y + h * 0.5, 16, '#fff');
      g.globalAlpha = 1;
    }
    const frase = (it.frases || [])[i];
    if (frase) {
      const a = Math.min(1, p * 4, (1 - p) * 4);
      g.globalAlpha = a; cinta(frase); g.globalAlpha = 1;
    }
  } else if (vidActivo && it && it.el.readyState >= 2) {
    const R = it.recorte || { x: 0, y: 0, w: it.el.videoWidth, h: it.el.videoHeight };
    if (it.ajuste === 'contener') {
      // Se ve completo, con fondo suave arriba y abajo
      const gr = g.createLinearGradient(x, y, x, y + h);
      gr.addColorStop(0, '#2e0e30'); gr.addColorStop(0.5, '#120a18'); gr.addColorStop(1, '#2e0e30');
      g.fillStyle = gr; g.fillRect(x, y, w, h);
      const k = Math.min(w / R.w, h / R.h), dw = R.w * k, dh = R.h * k;
      g.drawImage(it.el, R.x, R.y, R.w, R.h, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    } else {
      // Llena la pantalla sin estirar (recorta lo que sobre por los lados)
      const k = Math.max(w / R.w, h / R.h), sw = w / k, sh = h / k;
      g.drawImage(it.el, R.x + (R.w - sw) / 2, R.y + (R.h - sh) / 2, sw, sh, x, y, w, h);
    }
    if (it.taparTexto && it.pensamientos) pensamientos(g, it, x, y, w, h, s);
    cinta(`para ${C.nombre} 💖`);
  } else {
    t('🎬', x + w / 2, y + h * 0.48, 30, '#fff');
    t(vidActivo ? 'Cargando…' : 'Proyección especial', x + w / 2, y + h * 0.66, 11, '#ffd1e3');
  }
  g.imageSmoothingEnabled = false;
  // Contador de la lista
  if (vidActivo && LISTA.length > 1 && vidFase === 'item') {
    g.fillStyle = 'rgba(30,8,30,.6)'; g.fillRect(x + w - 34 * s, y + 4 * s, 30 * s, 14 * s);
    t(`${vidI + 1}/${LISTA.length}`, x + w - 19 * s, y + 15 * s, 9, '#fff');
  }
  g.strokeStyle = 'rgba(255,143,184,.9)'; g.lineWidth = 3 * s; g.strokeRect(x + 1.5 * s, y + 1.5 * s, w - 3 * s, h - 3 * s);
  g.restore();
}

// ---------- Verlo en grande ----------
let cineFuera = true;
function abrirCine() {
  setEstado('cine'); soltarControles(); P.vx = P.vy = 0;
  $('cine').classList.remove('oculto');
}
function cerrarCine() {
  if ($('cine').classList.contains('oculto')) return;
  $('cine').classList.add('oculto');
  if (estado === 'cine') setEstado('jugando');
}
$('cine-cerrar').addEventListener('click', cerrarCine);
$('cine-ant').addEventListener('click', () => empezarItem(vidFase === 'cierre' ? LISTA.length - 1 : vidI - 1));
$('cine-sig').addEventListener('click', () => (vidFase === 'cierre' ? empezarItem(0) : siguienteItem()));
let cineTituloPrevio = '';
function dibujarCine() {
  const c = $('cine-lienzo'), g = c.getContext('2d');
  dibujarVideo(g, 0, 0, c.width, c.height);
  const it = itemActual();
  const tit = vidFase === 'cierre' ? '💖 Para ti, mi amor' : `🎬 ${vidI + 1}/${LISTA.length} · ${it ? it.titulo : ''}`;
  if (tit !== cineTituloPrevio) { $('cine-titulo').textContent = tit; cineTituloPrevio = tit; }
}
