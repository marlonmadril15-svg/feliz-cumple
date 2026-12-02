// =====================================================================
//  CONFIGURACIÓN DEL JUEGO: aquí puedes cambiar todos los textos.
//  Edita solo lo que está entre comillas "..." y guarda el archivo.
// =====================================================================

window.CONFIG = {
  nombre: "Lisbeth",
  apodo: "Chivi",
  edad: 19,

  // Lo que él dice cuando ella llega con todas las velas
  saludoFinal: "¡Feliz cumpleaños, mi amor! 💖 Ven, tengo algo para ti…",
  // Frases que van apareciendo en el cielo al final (una tras otra)
  frasesFinal: [
    "Pide un deseo… 💫", "19 años de ti 🌸", "Eres mi lugar seguro 🏡",
    "Me encanta tu risa, es mi sonido favorito 😊", "Tú eres mi Jirachi ⭐",
    "Mil mini aventuras contigo… y quiero mil más 🗺️", "Gracias por existir 💖",
    "Todas las canciones de amor me suenan a ti 🎶", "Eres el amor de mi vida 💕",
    "Te robas mi mirada cada vez que te veo 👀", "Gracias a ti todo tiene más color 🌈",
    "Gracias por llevarme a donde tú vayas 🫶", "Eres mi lazo: puede enredarse, pero no romperse 🎀",
    "Tenerte en mi vida es el mayor regalo 🎁", "Por muchos cumpleaños más juntos 🥂",
  ],
  // Más fotos que suben como farolitos en el final (además del álbum, recuerdos y memoria)
  fotosFinal: ["fotos/f1.jpg", "fotos/f2.jpg", "fotos/f3.jpg", "fotos/f4.jpg", "fotos/f5.jpg", "fotos/f6.jpg", "fotos/f7.jpg", "fotos/f8.jpg", "fotos/f9.jpg", "fotos/carta.jpg"],

  // Recuerdos con foto (hay 8 lugares listos: agrega más cuando tengas fotos)
  //  1º en el aula de nivelación (Aulas de Nivelación), 2º en la biblioteca (Biblioteca),
  //  3º en la loma, 4º en el auditorio, y los demás por el campus.
  recuerdos: [
    {
      titulo: "📚 Nivelación, primer semestre",
      texto: "Ahí empezó todo, en esta misma aula de la Salesiana del Sur. Entre clases nuevas, caras nuevas y nervios de universidad, apareciste tú. Ese día no lo sabía, pero estaba conociendo a la persona más importante de mi vida.",
      foto: "fotos/1.jpg",
    },
    {
      titulo: "🤝 Desde ahí, juntos",
      texto: "Desde nivelación no nos hemos soltado. Clases, exámenes, risas, días difíciles y mil mini aventuras… y contigo todo se siente más bonito.",
      foto: "fotos/2.jpg",
    },
    {
      titulo: "🌸 19 años de ti",
      texto: "Diecinueve años de la mujer más hermosa de este mundo. Gracias por existir y por dejarme caminar a tu lado.",
      foto: "fotos/3.jpg",
    },
    {
      titulo: "🦭 Focasio",
      texto: "El 13 de febrero, en mi cumpleaños, me regalaste a Focasio, nuestro hijo jaja. Ese día me hiciste sentir especial en un día que para mí se había vuelto normal. Gracias por tus detalles tan lindos.",
      foto: "fotos/4.jpg",
    },
    {
      titulo: "📚 Compañeros de aula",
      texto: "Clases, deberes y bancas de la Salesiana… pero contigo al lado, hasta el aula más aburrida se vuelve mi lugar favorito.",
      foto: "fotos/5.jpg",
    },
    {
      titulo: "🥸 Nuestras tonterías",
      texto: "Compartimos casi el mismo humor y eso me encanta. Contigo hasta las fotos más tontas se vuelven mis favoritas 😂",
      foto: "fotos/6.jpg",
    },
    {
      titulo: "💋 Mi lugar favorito",
      texto: "Tus besitos, tus abrazos y tenerte cerca. Gracias por hacerme sentir como nunca nadie me había hecho sentir.",
      foto: "fotos/7.jpg",
    },
    {
      titulo: "🌿 Contigo todo vale la pena",
      texto: "Tirados en el pasto, sin planes y sin prisa… así de simple y así de bonito es estar contigo. No necesito que todo sea perfecto: me basta con tenerte.",
      foto: "fotos/8.jpg",
    },
  ],

  // Notitas de amor escondidas por el campus y dentro de los bloques (hasta 20)
  notas: [
    "Mil mini aventuras contigo… y quiero mil más 🗺️",
    "Me encanta tu cabello y tus ojos cuando miras algo que te gusta 👀💕",
    "Escucho canciones de amor y todas me suenan a ti 🎶",
    "Me encanta lo tímida que te pones cuando no sabes qué hacer 🙈",
    "Algo tan simple como un juego se vuelve divertido con la persona correcta 🎮",
    "Me encanta la forma en que me miras cuando crees que no te veo 👀",
    "Contigo hasta las clases de nivelación valieron la pena 📚",
    "Ese viaje contigo fue el viaje de mi vida 🚌💕",
    "Tus ojitos detrás de esos lentes son lo más lindo del mundo 👓✨",
    "Contigo encontré la felicidad en los pequeños momentos y la paz en los días difíciles 🤍",
    "Eres la mujer más hermosa de este mundo 🌍💖",
    "Verte y abrazarte es una de las mejores cosas de la vida 🤗",
    "Gracias a ti empecé a disfrutar cosas que antes me parecían insignificantes 🌈",
    "Te amo más de lo que este juego puede decir 💌",
    "Para mí eres mi Jirachi: mi estrellita de los deseos ⭐",
    "Me encanta que ahora también te guste Pokémon 🎮💖",
    "Si pudiera darte algo, te daría mis ojos para que veas lo especial que eres 💖",
    "Me encanta tu lado sarcástico, aunque me molestes jaja 😏",
    "Eres el amor de mi vida. ¿Te quedas conmigo? 💖",
    "Tu familia ya es mi familia (aunque me molesten mucho jaja) 🏡",
  ],

  // Pantalla del auditorio: se reproducen en orden y al final sale "Te amo, mi Chivi".
  //  - Video: pon el archivo en la carpeta videos/ (fin = segundo donde cortarlo; recorte = parte del video a mostrar)
  //  - Video de fotos: lista de fotos con una frase para cada una (se cambian por las fotos nuevas)
  videos: [
    {
      titulo: "Me enamoré de ti",
      src: "videos/teatro.mp4",
      fin: 27.2,
      recorte: { x: 118, y: 215, w: 442, h: 545 },
      // Tapa las letras del video y en su lugar salen tus pensamientos (uno cada pocos segundos)
      taparTexto: { desde: 0.03, hasta: 0.5 },
      pensamientos: [
        "Desde que llegaste a mi vida…",
        "…te volviste mi pilar gigantesco 🤍",
        "No me imagino un mundo sin ti",
        "Compartimos casi el mismo humor 😂",
        "Siempre me apoyas, incluso cuando no estoy bien",
        "Nunca me dejas solo",
        "Escucho canciones de amor y pienso en ti 🎶",
        "Qué suerte tuve al tenerte",
        "Te amo, mi chiquita 💖",
      ],
    },
    {
      titulo: "Nuestra historia 🎨",
      src: "videos/v4.mp4", fin: 22.5,
      recorte: { x: 95, y: 0, w: 430, h: 1024 },
    },
    {
      titulo: "Llegaste tú 🐶",
      src: "videos/v2.mp4", fin: 44.3, ajuste: "contener",
      recorte: { x: 76, y: 348, w: 484, h: 432 },
    },
    {
      titulo: "Disfruto tenerte cerca 🌅",
      src: "videos/v5.mp4", fin: 51.4,
      recorte: { x: 76, y: 288, w: 416, h: 492 },
    },
    {
      titulo: "Bailar contigo 💃",
      src: "videos/v7.mp4", fin: 30.0,
      recorte: { x: 40, y: 330, w: 350, h: 430 },
    },
    {
      titulo: "Lo que siento por ti 🌹",
      src: "videos/v3.mp4", fin: 55.7, ajuste: "contener",
      recorte: { x: 112, y: 270, w: 440, h: 350 },
    },
    {
      titulo: "Me haces sentir vivo ✨",
      src: "videos/v6.mp4", fin: 46.3, ajuste: "contener",
      recorte: { x: 70, y: 0, w: 410, h: 588 },
    },
    {
      titulo: "Nuestros momentos 💞",
      fotos: ["fotos/2.jpg", "fotos/1.jpg", "fotos/5.jpg", "fotos/a2.jpg", "fotos/6.jpg", "fotos/m4.jpg", "fotos/a11.jpg", "fotos/7.jpg", "fotos/m5.jpg", "fotos/m3.jpg", "fotos/3.jpg", "fotos/f6.jpg", "fotos/8.jpg", "fotos/carta.jpg"],
      frases: ["Tú y yo 💞", "Desde nivelación, juntos 📚", "Compañeros de aula ✏️", "Siempre a tu lado 🤍", "Nuestras tonterías 😂", "Contigo me río de todo 😄", "Un ratito de sol contigo ☀️", "Mi lugar favorito 🥰", "Un besito para ti 💋", "Compartiendo canciones 🎧", "Mi chiquita hermosa 🌸", "Qué linda eres 💗", "Contigo todo vale la pena 🌿", "Te amo 💖"],
      seg: 4.5,
    },
  ],

  // Quiz "¿Cuánto lo conoces?": una compañera en el campus le hace estas preguntas.
  //  - opciones: las respuestas que se muestran (se mezclan solas)
  //  - correcta: cuál es la buena, contando desde 0 (0 = la primera, 1 = la segunda, 2 = la tercera)
  //  - siAcierta: lo que sale cuando acierta
  //  Al terminar gana una de las 19 velas.
  quiz: {
    intro: "¡Hola, cumpleañera! 🎂 Tu novio me dejó unas preguntas para ver cuánto lo conoces. Si las respondes todas, te doy una vela 🕯️",
    preguntas: [
      {
        pregunta: "¿Dónde se conocieron?",
        opciones: ["En el colegio", "En nivelación, en la Salesiana", "En una fiesta"],
        correcta: 1,
        siAcierta: "¡Sí! Ahí empezó todo 📚💕",
      },
      {
        pregunta: "Cuando las llamadas se colgaban, ¿a dónde nos fuimos a hablar?",
        opciones: ["WhatsApp", "Discord", "Instagram"],
        correcta: 1,
        siAcierta: "¡Sí! Y desde entonces siempre te espera ahí 🎧💜",
      },
      {
        pregunta: "¿Cómo se llama la morsa de peluche que le regalaste?",
        opciones: ["Morsi", "Focasio", "Panchito"],
        correcta: 1,
        siAcierta: "¡Focasio! Su hijo hermoso 🦭💕",
      },
      {
        pregunta: "¿Cómo te dice en Roblox?",
        opciones: ["Mi frutilla", "Mi princesa", "Mi limón hermosa"],
        correcta: 2,
        siAcierta: "¡Su limón hermosa! 🍋💛",
      },
      {
        pregunta: "¿Qué Pokémon eres para él?",
        opciones: ["Pikachu", "Eevee", "Jirachi"],
        correcta: 2,
        siAcierta: "¡Sí! Su estrellita de los deseos ⭐",
      },
      {
        pregunta: "¿Cuánto te ama tu novio?",
        opciones: ["Mucho", "Muchísimo", "Más que a nada en este mundo"],
        correcta: 2,
        siAcierta: "¡Correcto! Y aun así se queda corto 💖",
      },
    ],
    siFalla: "Mmm… esa no es 🙈 ¡Intenta otra vez!",
    premio: "¡Lo conoces de verdad! 💖 Aquí tienes tu vela. Sigue buscando las demás 🕯️",
  },

  // Juego de memoria (mesa en la biblioteca): encontrar los pares de fotos. Al terminar gana una vela.
  //  Usa 6 fotos cuadradas; si pones más o menos, el tablero se ajusta solo.
  memoria: {
    intro: "Encuentra los pares de fotos 🃏 Si los encuentras todos, ganas una vela 🕯️",
    fotos: ["fotos/m1.jpg", "fotos/m2.jpg", "fotos/m3.jpg", "fotos/m4.jpg", "fotos/m5.jpg", "fotos/m6.jpg"],
    premio: "Cada una de esas fotos es un pedacito de lo que vivimos juntos. Gracias por cada momento, mi amor 💖",
  },

  // Álbum de fotos en la biblioteca (el tablero de corcho junto a la cafetería)
  album: {
    titulo: "Nuestro álbum 📷",
    fotos: [
      { src: "fotos/a1.jpg", texto: "Mi persona favorita 💞" },
      { src: "fotos/a2.jpg", texto: "Mi lugar seguro eres tú 🤍" },
      { src: "fotos/a3.jpg", texto: "Filtros y risas 🐶" },
      { src: "fotos/a4.jpg", texto: "Tú haciéndome reír 😂" },
      { src: "fotos/a5.jpg", texto: "Siempre cerquita de ti 🐾" },
      { src: "fotos/a6.jpg", texto: "Un corazón para ti 🤍" },
      { src: "fotos/a7.jpg", texto: "Nuestras caras de tontitos 🤭" },
      { src: "fotos/a8.jpg", texto: "Bigote compartido 🥸" },
      { src: "fotos/a9.jpg", texto: "Tú y yo, juntitos 🎧" },
      { src: "fotos/a10.jpg", texto: "Mi osita hermosa 🐻" },
      { src: "fotos/a11.jpg", texto: "Un ratito de sol contigo ☀️" },
    ],
    cierre: "Y todavía nos faltan muchísimas fotos más por tomar juntos 💖",
  },

  // Canción del final (suena con los fuegos artificiales). inicio = segundo donde empieza.
  cancion: { src: "musica/cancion.mp3", inicio: 0, volumen: 0.85 },

  // Rincón secreto: escondido detrás de las Aulas de Nivelación (solo lo encuentra quien explora todo).
  //  Si quieres ponerle foto, escribe por ejemplo: foto: "fotos/4.jpg",
  rincon: {
    sobre: "Para la más curiosa ⭐",
    titulo: "Encontraste mi rincón secreto 🤫",
    foto: "",
    parrafos: [
      "Si estás leyendo esto es porque recorriste todo el campus hasta llegar detrás de las Aulas de Nivelación. Así eres tú: curiosa, detallista y nunca te rindes 💕",
      "Este rincón es solo tuyo, nadie más lo conoce. Aquí guardé un deseo, igual que Jirachi guarda los deseos de quien lo encuentra ⭐",
      "Y mi deseo es muy simple: seguir caminando a tu lado muchos años más, por este campus y por donde la vida nos lleve.",
      "Y aquí te dejo un poemita que escribí para ti: «Simplemente te robas mi mirada cuando te veo. Verte y abrazarte es una de las mejores cosas de la vida. Sentirte a mi lado es un momento que no quiero que acabe. Hablar contigo y escuchar tu hermosa voz es un sonido fascinante que jamás me cansaría de escuchar. Esto es amor, definitivamente lo es.» 🌷",
    ],
    firma: "Tu novio, que te ama 💌",
  },

  // Carta especial escondida en el aula de nivelación (Aulas de Nivelación)
  cartaEspecial: {
    sobre: "Para mi chiquita",
    titulo: "El día que te vi 🌷",
    foto: "fotos/2.jpg",
    parrafos: [
      "Aunque parezca repetido, todavía pienso en el día que te vi. Ahora le entiendo otro significado: no fue un día cualquiera de nivelación, fue el día en que empezó lo más bonito que me ha pasado.",
      "Atesoro recordar cómo fue la primera vez que te vi, y pensar que ahora eres la persona más importante de mi existencia. Me pone a pensar en la suerte que tuve al tenerte en mi vida.",
      "No puedo pasar un rato sin pensar en ti. Cuando no estás, los silencios me pesan tanto que siento que exploto; y cuando estás, todo vuelve a estar en su lugar.",
      "Escucho canciones de amor y en todas apareces tú. Quiero ser la persona que más ame tu ser, amor: la que te cuide, la que te haga reír y la que te acompañe siempre.",
      "Así que dime… ¿será que si te invito un rato, nos perdemos juntos? 💭",
    ],
    firma: "Tuyo, desde el primer día 💌",
  },

  // Carta final (después de soplar las velas)
  cartaFinal: {
    sobre: "Para Lisbeth, en sus 19 💖",
    titulo: "Feliz cumpleaños, mi Chivi 💖",
    foto: "fotos/carta.jpg",
    parrafos: [
      "Mi chiquita hermosa: ya ha pasado bastante tiempo desde aquella nivelación en la Salesiana, y desde entonces hemos vivido mil cosas. Mil mini aventuras, de esas que yo solo esperaba vivir con el amor de mi vida… y qué casualidad que el amor de mi vida seas tú.",
      "Gracias, mi chiquita, por darme cada oportunidad a tu lado. No sabes lo agradecido que estoy de compartir mis días con alguien tan espectacular: tu risa, tu forma de ser, la paciencia que me tienes y esa manera tuya de convertir un día normal en un día bonito.",
      "Desde que llegaste a mi vida te volviste un pilar gigantesco. No me imagino un mundo sin ti: compartimos casi el mismo humor, podemos hablar de todo con calma y hasta te empezó a gustar Pokémon, mi juego favorito. Para mí tú eres mi Jirachi, el Pokémon de los deseos, porque contigo se me cumplió el deseo más grande que tenía.",
      "Siempre me has apoyado en todo lo que he hecho, incluso cuando yo no estaba bien. Nunca me dejas solo. Eres única, con tu varita y esa esencia tuya que me llena. Y tu familia, aunque me molesten mucho jaja, ya la siento como mi familia también.",
      "Pero esto no se trata de mí. Hoy es tu día, mi pequeña chiqui. Hoy cumples 19 años y quiero desearte el cumpleaños más feliz del mundo: que la pases increíble, que te consientan mucho, que sonrías todo el día y que este nuevo año te traiga todo lo que mereces, que es muchísimo.",
      "Quiero que sepas que estoy orgulloso de ti y de la mujer que eres. Voy a estar a tu lado para celebrar cada paso que des, en los días buenos y también en los difíciles.",
      "Sé que todavía no puedo darte todo lo que quisiera, pero te juro que algún día te voy a dar lo que hoy aún no puedo. Mientras tanto, todo lo que te doy va con el corazón entero. Este juego lo hice pensando en ti, en nuestra universidad y en todo lo que hemos vivido. Espero que te guste mucho, mi amor.",
      "Feliz cumpleaños, mi vida hermosa. En verdad te amo, hoy y siempre.",
    ],
    firma: "Con todo mi amor, tu novio 💌",
  },
};
