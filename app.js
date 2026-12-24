// ==========================================================================
// CARLOS DELGADO · PORTFOLIO INTERACTIVO (UNIFIED RAILS & iOS FLUID MOTION)
// ==========================================================================

const CATEGORIES = [
  { id: "edicion", title: "Edición", unitSingular: "vídeo", unitPlural: "vídeos" },
  { id: "realizacion", title: "Realización TV", unitSingular: "vídeo", unitPlural: "vídeos" },
  { id: "motion", title: "Motion graphics", unitSingular: "vídeo", unitPlural: "vídeos" },
  { id: "vfx", title: "VFX", unitSingular: "vídeo", unitPlural: "vídeos" },
  { id: "diseno", title: "Diseño gráfico", shortTitle: "Diseño gráfico", unitSingular: "proyecto", unitPlural: "proyectos" },
  { id: "sonido", title: "Sonido y pódcast", unitSingular: "capítulo", unitPlural: "capítulos" },
  { id: "redaccion", title: "Redacción digital", unitSingular: "artículo", unitPlural: "artículos" }
];

const PODCAST_SHOW_URLS = {
  ivoox: "https://www.ivoox.com/podcast-llevas-dos-cafes-mas_sq_f13237463_1.html"
};

const PROJECTS = [
  {
    id: 1,
    mediaType: "video",
    youtubeId: "fWARk3s8Sp4",
    category: "edicion",
    contextPill: "Premiere · After Effects · InDesign",
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Adobe InDesign", "Celtx"],
    title: "<em>La última mudanza</em> · Reportaje documental",
    subtitle: "Dirección, cámara, posproducción y edición editorial en InDesign",
    description:
      "Dirigí, rodé y posproduje este reportaje documental transmedia (pieza audiovisual y edición editorial interactiva) sobre la crisis habitacional en Madrid. Desarrollé el guion en Celtx, realicé la captación multicámara con Canon EOS R8, microfonía RØDE e iluminación Manfrotto, ejecuté el montaje narrativo, <em>motion graphics</em>, mezcla sonora y etalonaje en Premiere Pro, After Effects y DaVinci Resolve, y maqueté la publicación digital complementaria en Adobe InDesign."
  },
  {
    id: 2,
    mediaType: "video",
    youtubeId: "CSP8lVlCEMI",
    category: "edicion",
    contextPill: "Premiere · After Effects · DaVinci",
    tools: ["Premiere Pro", "After Effects", "Audition", "DaVinci Resolve"],
    title: "<em>La cultura en la cuerda floja</em> · Documental",
    subtitle: "Cámara, montaje, grafismo completo y etalonaje · Atresmedia",
    description:
      "Participé en este reportaje documental sobre la situación de las artes escénicas tras la pandemia (Atresmedia) como operador de cámara, montador, grafista y colorista. Realicé el montaje narrativo en Premiere Pro, diseñé y animé todos los <em>motion graphics</em> (cabecera, rótulos y paquete gráfico completo) en After Effects, ajusté el sonido en Audition y etalonicé en DaVinci Resolve bajo estándar técnico de emisión."
  },
  {
    id: 3,
    mediaType: "video",
    youtubeId: "R4-8S6nYyEU",
    category: "edicion",
    contextPill: "Premiere · After Effects",
    tools: ["Premiere Pro", "After Effects"],
    title: "<em>El Intermedio</em> · «¿Quién es Felipe González?»",
    subtitle: "Montaje narrativo diario en <em>prime time</em> · Globomedia",
    description:
      "Edité y monté para su emisión en <em>prime time</em> (laSexta · Globomedia – The Mediapro Studio) esta pieza de la sección «¿Quién es Felipe González?», el concurso callejero conducido por Isma Juárez donde jóvenes compiten respondiendo preguntas de cultura general y actualidad política. Trabajé el ritmo cómico, la inserción de recursos visuales y grafismo de concurso, y el acabado de audio e imagen en Premiere Pro y After Effects."
  },
  {
    id: 4,
    mediaType: "video",
    youtubeId: "x3-ZydUoVmA",
    category: "realizacion",
    contextPill: "EVS LSM XT · IPDirector",
    tools: ["EVS LSM XT", "IPDirector", "Escaleta de directo"],
    title: "<em>El Intermedio</em> · Ayudante de realización",
    subtitle: "Ingesta de servidores, escaleta y paso a emisión en directo",
    description:
      "Desempeñé labores de ayudante de realización y operación de servidores en el control de directo de <em>El Intermedio</em> (laSexta). Gestioné la ingesta y organización de piezas en EVS LSM XT e IPDirector, marqué pies de guion en escaleta (VTR, colas, totales y pasos entre presentadores) y di soporte al paso a emisión durante el directo en <em>prime time</em>."
  },
  {
    id: 5,
    mediaType: "video",
    youtubeId: "QjWBroJ1U2E",
    category: "realizacion",
    contextPill: "GV Kahuna Maverik",
    tools: ["GV Kahuna Maverik", "Memorias DMEM/DVE Mem", "Macros M/E"],
    title: "<em>El Intermedio</em> · Mezclador y memorias DVE",
    subtitle: "Configuración de gafas DVE, memorias DMEM y macros en M/E 2",
    description:
      "Configuré antes del directo el mezclador Grass Valley Kahuna Maverik (banco M/E 2) para construir las «gafas» (composición DVE de doble ventana simultánea para dúplex entre plató y conexión remota), ajustando fuentes y coordenadas X FORM en los buses KEY 1-4 (FULL y LUMA con <em>Fill/Key</em> desde <em>Stores</em>). Además, grabé memorias DMEM y <em>Snapshot</em>, asigné fuentes en <em>Button Maps</em>, ajusté efectos en DVE Mem, gestioné imágenes fijas (<em>stills</em>) y programé macros temporizadas."
  },
  {
    id: 6,
    mediaType: "video",
    youtubeId: "ytwwJeSTglk",
    category: "realizacion",
    contextPill: "HRC Playout CG · X-keys",
    tools: ["HRC Playout CG", "Botonera X-keys XK-24", "Rotulación FILL 1/2"],
    title: "<em>El Intermedio</em> · Tituladora y grafismo en directo",
    subtitle: "Operación de rotulación FILL 1/2, precarga y respaldo en vivo",
    description:
      "Operé en directo la tituladora del programa mediante HRC Playout CG (sistema de grafismo de Videoreport) y botonera física X-keys (XK-24). Me encargué de preparar, revisar y lanzar en sincronía con el directo las capas de grafismo (FILL 1: faldones, <em>catch</em>, cartelas y sobreimpresiones) y los fondos de retroproyección (FILL 2), realizando la precarga en previo, el disparo de transiciones (<em>Push-Up</em> y <em>Push-Down</em>) y el respaldo con servidor espejo."
  },
  {
    id: 7,
    mediaType: "video",
    youtubeId: "xjmoQSCnuF8",
    category: "motion",
    contextPill: "Pixel Art 2D · Animación",
    tools: ["After Effects", "Premiere Pro", "Audition"],
    title: "<em>Game Dunk Show</em> · Cabecera <em>infotainment</em>",
    subtitle: "Animación 2D en After Effects y Premiere · Mezcla en Audition",
    description:
      "Creé íntegramente esta cabecera <em>infotainment</em> combinando estética de interferencia analógica y animación 2D <em>pixel art</em> en Adobe After Effects y Premiere Pro, y produje el diseño sonoro completo (efectos retro y mezcla rítmica) en Adobe Audition."
  },
  {
    id: 8,
    mediaType: "video",
    youtubeId: "Z9xTvilJTTM",
    category: "motion",
    contextPill: "Identidad visual",
    tools: ["After Effects", "Illustrator", "Premiere Pro"],
    title: "<em>ELEKAESE Talks 002</em> · Diseño de paquete gráfico",
    subtitle: "Grafista 1 y <em>motion grapher</em> · Leo Rizzi · Identidad visual animada y cortinillas",
    description:
      "Rol de Grafista 1 (junto a Ariadna Ruiz como Grafista 2) en la segunda entrega de <em>ELEKAESE Talks</em> junto a la productora Llama Ring Ring! con motivo de la entrevista a Leo Rizzi (<em>Pájaro Azul Extended Version</em>). Desarrollé el paquete gráfico completo en Adobe After Effects e Illustrator: cortinilla de entrada, faldones identificativos, tarjetas visuales de la sección de ruleta, recursos animados para redes sociales y títulos de crédito."
  },
  {
    id: 12,
    mediaType: "video",
    youtubeId: "fTI64NcUtE0",
    category: "motion",
    contextPill: "Identidad visual",
    tools: ["After Effects", "Illustrator"],
    title: "<em>ELEKAESE Talks 001</em> · Diseño de paquete gráfico",
    subtitle: "Grafista 1 y <em>motion grapher</em> · <em>DANITO</em> · Gráficos en pantalla y recursos visuales",
    description:
      "Rol de Grafista 1 (junto a Ariadna Ruiz como Grafista 2) en la primera entrega de <em>ELEKAESE Talks</em> junto a la productora Llama Ring Ring! con motivo del lanzamiento del álbum <em>DANITO</em>. Desarrollo de grafismos y elementos visuales de sección."
  },
  {
    id: 11,
    mediaType: "video",
    youtubeId: "GiC6IcLxkCw",
    category: "motion",
    contextPill: "Identidad visual",
    tools: ["After Effects", "Illustrator", "Cámara"],
    title: "<em>ELEKAESE Talks 000</em> · Diseño de paquete gráfico",
    subtitle: "Grafista y <em>motion grapher</em> · Paquete gráfico completo y cámara",
    description:
      "Participé como diseñador de grafismos, <em>motion grapher</em> y operador de cámara en la entrevista a San Tosielo para <em>ELEKAESE Magazine</em>. El sistema visual incluye cortinilla animada, careta cinética, tercios inferiores legibles, etiquetas de redes y cierre musical."
  },
  {
    id: 14,
    mediaType: "video",
    youtubeId: "J0WOdeOTCoI",
    category: "motion",
    contextPill: "Rediseño de marca · Logo animado",
    tools: ["After Effects", "Illustrator", "<em>Motion graphics</em>"],
    title: "Ü Motorsport · Rediseño de identidad visual",
    subtitle: "Animación de logotipo y presentación de la nueva identidad visual",
    description:
      "Diseño en movimiento y pieza de presentación para el rediseño de la identidad visual de Ü Motorsport (equipo Formula Student de la Universidad Rey Juan Carlos), mostrando la construcción geométrica y transición animada del nuevo logotipo."
  },
  {
    id: 9,
    mediaType: "video",
    youtubeId: "Co4LuUhlTzo",
    category: "vfx",
    contextPill: "After Effects · Iluminación 3D",
    tools: ["After Effects", "Iluminación 3D", "Premiere Pro"],
    title: "<em>Stranger Things</em> · Recreación de cabecera",
    subtitle: "Composición por capas, iluminación volumétrica y diseño sonoro",
    description:
      "Recreé la secuencia de apertura de <em>Stranger Things</em> realizando todas las animaciones de <em>motion graphics</em>, la iluminación volumétrica y la composición visual en Adobe After Effects y Premiere Pro, además de la sincronización rítmica y el diseño sonoro en Premiere Pro."
  },
  {
    id: 10,
    mediaType: "video",
    youtubeId: "8TVB-Eu_xRU",
    category: "edicion",
    contextPill: "Producción propia · Evento motor",
    tools: ["Cámara", "Realización", "Operador de <em>gimbal</em> (DJI Ronin)", "Dirección de fotografía", "<em>Motion grapher</em>", "Editor", "Colorista", "Premiere Pro", "After Effects", "DaVinci Resolve"],
    title: "Ü Motorsport · Madrid Motor Student Jarama 2024",
    subtitle: "Producción integral: cámara/Ronin, realización, dirección de fotografía, montaje, color y <em>motion graphics</em>",
    description:
      "Cobertura y montaje de ritmo rápido para el monoplaza #296 de la Universidad Rey Juan Carlos en el Circuito de Madrid Jarama-RACE. Producción integral desempeñando los roles de operador de cámara, realizador, operador de estabilizador (DJI Ronin), director de fotografía, <em>motion grapher</em>, editor y colorista. Integración de planos en pista, plano cenital embarcado y animaciones de logotipo de entrada y cierre."
  },
  {
    id: 13,
    mediaType: "video",
    youtubeId: "RpY_xR22V_U",
    category: "edicion",
    contextPill: "Producción propia · URJC",
    tools: ["Premiere Pro", "DaVinci Resolve", "Adobe Audition", "Operador de cámara", "Montaje", "Etalonaje", "Edición de sonido"],
    title: "<em>III Jornadas de Representación Estudiantil</em> · URJC",
    subtitle: "Cobertura multicámara, montaje, etalonaje y edición de sonido",
    description:
      "Resumen del tercer día de las Jornadas de Representación Estudiantil organizadas por la Casa del Estudiante y la Universidad Rey Juan Carlos (URJC). Créditos técnicos: operadores de cámara: Carlos Delgado, Alberto Manchado y Lucía Martínez. Montaje, etalonaje y edición de sonido: Carlos Delgado. Programas utilizados: Adobe Premiere Pro, DaVinci Resolve y Adobe Audition."
  },
  {
    id: 15,
    mediaType: "video",
    youtubeId: "J93fQAXQkd4",
    category: "edicion",
    contextPill: "Montaje rítmico · Etalonaje",
    tools: ["Montaje narrativo", "Etalonaje", "Posproducción"],
    title: "Audi R8 4.2 FSI",
    subtitle: "Montaje dinámico y etalonaje cinematográfico · Proyecto audiovisual",
    description:
      "Pieza audiovisual centrada en el ritmo de montaje, la sincronización musical y el acabado de color. Dirección de montaje, tratamiento cromático y flujo completo de posproducción orientado a destacar el diseño y carácter del vehículo."
  },
  {
    id: 101,
    episodeNumber: 1,
    shortTitle: "Primer café del día",
    mediaType: "audio",
    coverUrl: "assets/podcast/ep1.jpg",
    fallbackCoverUrl: "assets/podcast/ep1.jpg",
    durationLabel: "10:26",
    durationSeconds: 626,
    spotifyUri: "spotify:episode:6UmGJrb68EXSHkUrxfGMTu",
    spotifyEmbedUrl: "https://open.spotify.com/embed/episode/6UmGJrb68EXSHkUrxfGMTu?utm_source=generator",
    spotifyUrl: "https://open.spotify.com/episode/6UmGJrb68EXSHkUrxfGMTu",
    rtveUrl: "https://www.rtve.es/play/audios/llevas-dos-cafes-de-mas/primer-cafe-dia/17246221/",
    appleUrl: "https://podcasts.apple.com/es/podcast/llevas-dos-caf%C3%A9s-de-m%C3%A1s-cap%C3%ADtulo-1-primer-caf%C3%A9-del-d%C3%ADa/id6822797341?i=1000796330688",
    ivooxUrl: PODCAST_SHOW_URLS.ivoox,
    category: "sonido",
    contextPill: "Dalet · Audition",
    tools: ["Dalet", "Adobe Audition", "Guion y locución", "Mezcla <em>broadcast</em>"],
    title: "Capítulo 1 · Primer café del día",
    subtitle: "Cocreador y documentalista · Guion, locución, montaje y mezcla (Dalet y Audition)",
    description:
      "Primer capítulo de la serie documental sonora <em>Llevas dos cafés de más</em> (RNE Audio · RTVE). Realicé la documentación científica, la redacción del guion, la locución y el montaje multicapa con mezcla <em>broadcast</em> en Dalet y Adobe Audition para explicar qué ocurre en el organismo con la primera taza de la mañana, cuánta cafeína aporta frente a otras bebidas y cómo activa nuestra rutina diaria."
  },
  {
    id: 102,
    episodeNumber: 2,
    shortTitle: "Del puchero a la especialidad",
    mediaType: "audio",
    coverUrl: "assets/podcast/ep2.jpg",
    fallbackCoverUrl: "assets/podcast/ep2.jpg",
    durationLabel: "09:21",
    durationSeconds: 561,
    spotifyUri: "spotify:episode:2VGB58gzYfmrj0ZwmmrHwT",
    spotifyEmbedUrl: "https://open.spotify.com/embed/episode/2VGB58gzYfmrj0ZwmmrHwT?utm_source=generator",
    spotifyUrl: "https://open.spotify.com/episode/2VGB58gzYfmrj0ZwmmrHwT",
    rtveUrl: "https://www.rtve.es/play/audios/llevas-dos-cafes-de-mas/puchero-especialidad/17247128/",
    appleUrl: "https://podcasts.apple.com/es/podcast/llevas-dos-caf%C3%A9s-de-m%C3%A1s-cap%C3%ADtulo-2-del-puchero-a/id6822797341?i=1000796330612",
    ivooxUrl: PODCAST_SHOW_URLS.ivoox,
    category: "sonido",
    contextPill: "Dalet · Audition",
    tools: ["Dalet", "Adobe Audition", "Guion y locución", "Mezcla <em>broadcast</em>"],
    title: "Capítulo 2 · Del puchero a la especialidad",
    subtitle: "Cocreador y documentalista · Guion, locución, montaje y mezcla (Dalet y Audition)",
    description:
      "Segundo capítulo de <em>Llevas dos cafés de más</em> (RNE Audio · RTVE). Investigación documental y archivo sonoro sobre la historia del café en España: desde el tradicional café torrefacto vinculado al inventor José Gómez Tejedor hasta la transformación cultural hacia las cafeterías de especialidad, con guion, locución, edición y mezcla en Dalet y Adobe Audition."
  },
  {
    id: 103,
    episodeNumber: 3,
    shortTitle: "¿Sabes qué te tomas?",
    mediaType: "audio",
    coverUrl: "assets/podcast/ep3.jpg",
    fallbackCoverUrl: "assets/podcast/ep3.jpg",
    durationLabel: "09:42",
    durationSeconds: 582,
    spotifyUri: "spotify:episode:3mAx1ahGThOmq60znfQatf",
    spotifyEmbedUrl: "https://open.spotify.com/embed/episode/3mAx1ahGThOmq60znfQatf?utm_source=generator",
    spotifyUrl: "https://open.spotify.com/episode/3mAx1ahGThOmq60znfQatf",
    rtveUrl: "https://www.rtve.es/play/audios/llevas-dos-cafes-de-mas/capitulo-3-sabes-tomas/17247177/",
    appleUrl: "https://podcasts.apple.com/es/podcast/llevas-dos-caf%C3%A9s-de-m%C3%A1s-cap%C3%ADtulo-3-sabes-qu%C3%A9-te-tomas/id6822797341?i=1000796442421",
    ivooxUrl: PODCAST_SHOW_URLS.ivoox,
    category: "sonido",
    contextPill: "Dalet · Audition",
    tools: ["Dalet", "Adobe Audition", "Guion y locución", "Mezcla <em>broadcast</em>"],
    title: "Capítulo 3 · ¿Sabes qué te tomas?",
    subtitle: "Cocreador y documentalista · Guion, locución, montaje y mezcla (Dalet y Audition)",
    description:
      "Tercer capítulo de <em>Llevas dos cafés de más</em> (RNE Audio · RTVE). Documentación especializada y estructura narrativa para desgranar la trazabilidad del grano desde la cosecha hasta la taza: varietales, altitud de cultivo, procesos de beneficio y perfiles de tueste explicados por expertos, editado y mezclado en Dalet y Adobe Audition."
  },
  {
    id: 104,
    episodeNumber: 4,
    shortTitle: "El café controla el mundo",
    mediaType: "audio",
    coverUrl: "assets/podcast/ep4.jpg",
    fallbackCoverUrl: "assets/podcast/ep4.jpg",
    durationLabel: "11:37",
    durationSeconds: 697,
    spotifyUri: "spotify:episode:2dvYGN0SxtTE34OOuZpcwP",
    spotifyEmbedUrl: "https://open.spotify.com/embed/episode/2dvYGN0SxtTE34OOuZpcwP?utm_source=generator",
    spotifyUrl: "https://open.spotify.com/episode/2dvYGN0SxtTE34OOuZpcwP",
    rtveUrl: "https://www.rtve.es/play/audios/llevas-dos-cafes-de-mas/capitulo-4-cafe-controla-mundo/17247181/",
    appleUrl: "https://podcasts.apple.com/es/podcast/llevas-dos-caf%C3%A9s-de-m%C3%A1s-cap%C3%ADtulo-4-el-caf%C3%A9-controla-el-mundo/id6822797341?i=1000797569318",
    ivooxUrl: PODCAST_SHOW_URLS.ivoox,
    category: "sonido",
    contextPill: "Dalet · Audition",
    tools: ["Dalet", "Adobe Audition", "Guion y locución", "Mezcla <em>broadcast</em>"],
    title: "Capítulo 4 · El café controla el mundo",
    subtitle: "Cocreador y documentalista · Guion, locución, montaje y mezcla (Dalet y Audition)",
    description:
      "Cuarto capítulo de <em>Llevas dos cafés de más</em> (RNE Audio · RTVE). Documentación económica y geopolítica sobre el café como materia prima en los mercados internacionales: análisis de aranceles, impacto climático y conflictos globales en el precio de cada taza, con guion, locución, diseño sonoro y mezcla en Dalet y Adobe Audition."
  },
  {
    id: 105,
    episodeNumber: 5,
    shortTitle: "¿Dónde te sabe más rico el café?",
    mediaType: "audio",
    coverUrl: "assets/podcast/ep5.jpg",
    fallbackCoverUrl: "assets/podcast/ep5.jpg",
    durationLabel: "13:24",
    durationSeconds: 804,
    spotifyUri: "spotify:episode:6ak6Eln6wfB4746LtUN15k",
    spotifyEmbedUrl: "https://open.spotify.com/embed/episode/6ak6Eln6wfB4746LtUN15k?utm_source=generator",
    spotifyUrl: "https://open.spotify.com/episode/6ak6Eln6wfB4746LtUN15k",
    rtveUrl: "https://www.rtve.es/play/audios/llevas-dos-cafes-de-mas/llevas-dos-cafes-mas-capitulo-5-donde-sabe-mas-rico-cafe/17247185/",
    appleUrl: "https://podcasts.apple.com/es/podcast/llevas-dos-caf%C3%A9s-de-m%C3%A1s-cap%C3%ADtulo-5-d%C3%B3nde-te-sabe-m%C3%A1s/id6822797341?i=1000798662712",
    ivooxUrl: PODCAST_SHOW_URLS.ivoox,
    category: "sonido",
    contextPill: "Dalet · Audition",
    tools: ["Dalet", "Adobe Audition", "Guion y locución", "Mezcla <em>broadcast</em>"],
    title: "Capítulo 5 · ¿Dónde te sabe más rico el café?",
    subtitle: "Cocreador y documentalista · Guion, locución, montaje y mezcla (Dalet y Audition)",
    description:
      "Quinto y último capítulo de <em>Llevas dos cafés de más</em> (RNE Audio · RTVE). Documentación sociocultural, diseño sonoro inmersivo, locución y montaje final en Dalet y Adobe Audition para retratar las cafeterías como espacios cotidianos de encuentro, conversación y vínculo humano."
  },
  {
    "id": 201,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "01",
    "program": "La hora inesperada",
    "programTheme": "la-hora",
    "contextPill": "La hora inesperada",
    "formatLabel": "Artículo",
    "shortDate": "18 ago. 2026",
    "dateFull": "18 ago. 2026 · 08:00",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260818/pastora-soler-confiesa-norma-salvo-carrera-anuncia-final-gira-madrid/17192914.shtml",
    "coverUrl": "https://img.rtve.es/n/17192914/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Entrevista"
    ],
    "title": "Pastora Soler confiesa la norma que salvó su carrera y anuncia el final de su gira en Madrid",
    "subtitle": "Redacción digital · RNE Audio · La hora inesperada",
    "highlights": [
      "La artista presenta su nuevo sencillo, «Mi salvavidas», y cuenta cómo su hija Estrella la sacó de la oscuridad tras su retirada en 2014.",
      "La cantante culminará su espectáculo biográfico <em>Rosas y espinas</em> el próximo 10 de octubre en el Teatro Real de Madrid."
    ],
    "excerpt": "Hay momentos en los que el éxito choca de frente con la salud mental. En 2014, tras su paso por Eurovisión con «Quédate conmigo», el miedo escénico obligó a Pastora Soler a parar tras Sevilla y Málaga. Tres años después logró reconstruir su confianza y volver al directo.",
    "description": "Redacción, edición y publicación en el CMS de RTVE de este artículo para RNE Audio a partir de <em>La hora inesperada</em> (RNE). Aborda la gestión del miedo escénico, la regla de los tres conciertos, el homenaje familiar en «Mi salvavidas» y el cierre de la gira <em>Rosas y espinas</em> en el Teatro Real de Madrid."
  },
  {
    "id": 202,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "02",
    "program": "Imanes de nevera",
    "programTheme": "imanes",
    "contextPill": "Imanes de nevera",
    "formatLabel": "Reportaje",
    "shortDate": "14 ago. 2026",
    "dateFull": "14 ago. 2026 · 13:22",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260814/hamburguesa-nueva-york-triunfa-madrid-secretos-gran-manzana/17190884.shtml",
    "coverUrl": "https://img.rtve.es/n/17190884/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Crónica"
    ],
    "title": "La hamburguesa de Nueva York que triunfa en Madrid y los secretos de la Gran Manzana",
    "subtitle": "Redacción digital · RNE Audio · Imanes de nevera",
    "highlights": [
      "Gabriel Peña revela la receta de su plato premiado y Jon Salvador cuenta la reacción de George Bush en directo durante el 11S.",
      "Paloma Moro, guía turística, desvela la gran trampa del viajero y desmonta el falso mito sobre la serie <em>Friends</em>."
    ],
    "excerpt": "Más allá de los taxis amarillos y los rascacielos, <em>Imanes de nevera</em> —dirigido por Imanol Durán— recorre la cara B de los cinco distritos neoyorquinos: de su comida callejera al análisis histórico de la mañana del 11S.",
    "description": "Redacción digital y publicación en el CMS de RTVE de esta crónica cultural y gastronómica basada en <em>Imanes de nevera</em> (RNE), dirigido por Imanol Durán. Recoge las intervenciones de Gabriel Peña, Jon Salvador (<em>El Orden Mundial</em>) y la guía turística Paloma Moro."
  },
  {
    "id": 203,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "03",
    "program": "Frente al espejo",
    "programTheme": "espejo",
    "contextPill": "Frente al espejo",
    "formatLabel": "Reportaje",
    "shortDate": "12 ago. 2026",
    "dateFull": "12 ago. 2026 · 08:00",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260812/santero-muchachos-huyen-grandes-festivales-secreto-encontrar-felicidad/17186285.shtml",
    "coverUrl": "https://img.rtve.es/n/17186285/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Música y psicología"
    ],
    "title": "Por qué Santero y los Muchachos huyen de los grandes festivales y su secreto para encontrar la felicidad",
    "subtitle": "Redacción digital · RNE Audio · Frente al espejo",
    "highlights": [
      "La banda revela el origen callejero de sus canciones y cómo una gira en furgoneta rescató su carrera durante la pandemia.",
      "<em>Frente al espejo</em> analiza cómo la alegría puede transformarse en una peligrosa euforia que te desconecta de la realidad."
    ],
    "excerpt": "Con Yolanda Pintor al frente, <em>Frente al espejo</em> explora la emoción de la alegría junto a las psicólogas de Psiquesonora Ana Díez Aguilar y Sonia Martín y la música en directo de Santero y los Muchachos, que interpretan temas como «Muros» antes de su parada en La Riviera.",
    "description": "Elaboración, edición y publicación en RNE Audio de este reportaje cultural y divulgativo a partir de <em>Frente al espejo</em> (RNE), dirigido por Yolanda Pintor. Combina la visión psicológica de Ana Díez Aguilar y Sonia Martín con la conversación de Miguel Ángel Escrivá y su banda."
  },
  {
    "id": 204,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "04",
    "program": "La hora inesperada",
    "programTheme": "la-hora",
    "contextPill": "La hora inesperada",
    "formatLabel": "Artículo",
    "shortDate": "11 ago. 2026",
    "dateFull": "11 ago. 2026 · 08:00",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260811/limpiar-jeringuillas-parque-a-luchar-contra-bullying-combate-definitivo-jero-garcia/17185491.shtml",
    "coverUrl": "https://img.rtve.es/n/17185491/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Entrevista"
    ],
    "title": "De limpiar jeringuillas en el parque a luchar contra el <em>bullying</em>: el combate definitivo de Jero García",
    "subtitle": "Redacción digital · RNE Audio · La hora inesperada",
    "highlights": [
      "El exboxeador confiesa su pasado como acosador escolar y desvela la cruda realidad del <em>bullying</em> en su nueva novela, <em>Camino de vuelta</em>.",
      "Descubre por qué exige condenar a los padres de los agresores y cómo el deporte es «la vacuna contra la frustración»."
    ],
    "excerpt": "El exboxeador y educador social Jero García repasa en <em>La hora inesperada</em> su transformación vital —desde el Parque San Isidro hasta su etapa en <em>Hermano mayor</em>— y cómo la paternidad y el boxeo redefinieron su camino frente a la violencia juvenil y el acoso escolar.",
    "description": "Redacción digital, titulación y publicación en el CMS de RTVE de este artículo para RNE Audio basado en <em>La hora inesperada</em> (RNE). Incluye el testimonio personal de Jero García sobre <em>Camino de vuelta</em>, el impacto de las redes sociales en el <em>bullying</em> y el papel educativo del deporte de contacto."
  },
  {
    "id": 205,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "05",
    "program": "Imanes de nevera",
    "programTheme": "imanes",
    "contextPill": "Imanes de nevera",
    "formatLabel": "Reportaje",
    "shortDate": "6 ago. 2026",
    "dateFull": "6 ago. 2026 · 16:53",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260806/mas-antigua-roma-capital-derroco-dictadura-con-dos-canciones-radio/17182043.shtml",
    "coverUrl": "https://img.rtve.es/n/17182043/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Historia y viajes"
    ],
    "title": "Más antigua que Roma: la capital que derrocó una dictadura con dos canciones en la radio",
    "subtitle": "Redacción digital · RNE Audio · Imanes de nevera",
    "highlights": [
      "La guía Sandra Esteban revela los verdaderos secretos de Lisboa: del devastador terremoto de 1755 a la regla de las «tres efes».",
      "Descubre por qué los pasteles de Belém no existen fuera de su barrio: escúchalo en <em>Imanes de nevera</em> de RNE."
    ],
    "excerpt": "Conocida como la ciudad de las siete colinas y marcada por la <em>saudade</em>, Lisboa protagoniza este episodio de <em>Imanes de nevera</em>: de la Revolución de los Claveles a Amália Rodrigues, Fernando Pessoa y José Saramago.",
    "description": "Redacción y edición en el CMS de RTVE de esta crónica de viajes e historia sobre Lisboa a partir de <em>Imanes de nevera</em> (RNE). Aborda el terremoto de 1755, la Revolución de los Claveles, el fado bajo el salazarismo y el patrimonio literario de la capital portuguesa."
  },
  {
    "id": 206,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "06",
    "program": "La hora inesperada",
    "programTheme": "la-hora",
    "contextPill": "La hora inesperada",
    "formatLabel": "Artículo",
    "shortDate": "4 ago. 2026",
    "dateFull": "4 ago. 2026 · 08:00",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260804/atleta-corre-sin-estomago-ni-colon-evito-muerte-tres-veces-asombrosa-leccion-juan-dual/17177536.shtml",
    "coverUrl": "https://img.rtve.es/n/17177536/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Perfil y salud"
    ],
    "title": "El atleta que corre sin estómago ni colon y evitó la muerte tres veces: la asombrosa lección de Juan Dual",
    "subtitle": "Redacción digital · RNE Audio · La hora inesperada",
    "highlights": [
      "Tras perder gran parte de su sistema digestivo por una enfermedad rara, el atleta valenciano encontró su salvavidas en la ultradistancia.",
      "Descubre cómo perder el miedo a la muerte para empezar a vivir de forma plena: escucha <em>La hora inesperada</em> en RNE."
    ],
    "excerpt": "Con solo 13 años diagnosticaron a Juan Dual poliposis múltiple. Tras varias cirugías en las que le extirparon colon, recto, estómago y vesícula biliar, el deportista valenciano transformó la adversidad en una filosofía de vida impulsada por el <em>running</em> de ultradistancia.",
    "description": "Redacción y publicación en el CMS de RTVE de este perfil testimonial para RNE Audio a partir de <em>La hora inesperada</em> (RNE). Relata la superación personal de Juan Dual frente a la poliposis múltiple y el cáncer, y su vínculo con el deporte de ultradistancia."
  },
  {
    "id": 207,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "07",
    "program": "Imanes de nevera",
    "programTheme": "imanes",
    "contextPill": "Imanes de nevera",
    "formatLabel": "Reportaje",
    "shortDate": "31 jul. 2026",
    "dateFull": "31 jul. 2026 · 08:43",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260731/guia-irlanda-oculta-destapa-dublin-tenebroso-del-origen-dracula-a-balas-correos/17174275.shtml",
    "coverUrl": "https://img.rtve.es/n/17174275/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Historia y viajes"
    ],
    "title": "El guía «Irlanda Oculta» destapa el Dublín más tenebroso: del origen de Drácula a las balas en Correos",
    "subtitle": "Redacción digital · RNE Audio · Imanes de nevera",
    "highlights": [
      "Álvaro Ordóñez desvela la verdadera historia de Halloween y las consecuencias de la Primera Guerra Mundial.",
      "Descubre qué fue lo que inspiró a U2 a componer himnos como «Where the Streets Have No Name»."
    ],
    "excerpt": "El episodio dublinés de <em>Imanes de nevera</em> recorre los rincones más oscuros y literarios de la capital irlandesa junto a Álvaro Ordóñez (Irlanda Oculta), conectando mitología celta, historia bélica y memoria musical.",
    "description": "Redacción digital y publicación en el CMS de RTVE de esta pieza cultural y de viajes basada en <em>Imanes de nevera</em> (RNE). Resume el recorrido histórico por Dublín guiado por Álvaro Ordóñez, desde el origen de Drácula y Halloween hasta el legado de U2."
  },
  {
    "id": 208,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "08",
    "program": "Frente al espejo",
    "programTheme": "espejo",
    "contextPill": "Frente al espejo",
    "formatLabel": "Reportaje",
    "shortDate": "29 jul. 2026",
    "dateFull": "29 jul. 2026 · 08:00",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260729/trastienda-videoclub-erotico-riesgo-sufrir-herpes-por-tu-cuerpo-exige-enfades/17171394.shtml",
    "coverUrl": "https://img.rtve.es/n/17171394/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Cultura y psicología"
    ],
    "title": "De la trastienda de un videoclub erótico al riesgo de sufrir un herpes: por qué tu cuerpo te exige que te enfades",
    "subtitle": "Redacción digital · RNE Audio · Frente al espejo",
    "highlights": [
      "La actriz Raquel Pérez y la cantante Sofía Comas te demuestran por qué la rabia es tu mayor instinto de supervivencia.",
      "Descubre el método psicológico para poner límites sin culpa: cada miércoles <em>Frente al espejo</em> a la 1:00 h en RNE."
    ],
    "excerpt": "<em>Frente al espejo</em> viaja hasta el Valladolid de los años 90 con la comedia <em>Cochinas</em> y la actriz Raquel Pérez para analizar el enfado como motor vital, acompañado de la cantante Sofía Comas y el enfoque psicológico para establecer límites sanos.",
    "description": "Redacción y edición digital en el CMS de RTVE para RNE Audio a partir de <em>Frente al espejo</em> (RNE). Aborda la función biológica y psicológica del enfado mediante las voces de la actriz Raquel Pérez y la cantante Sofía Comas."
  },
  {
    "id": 209,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "09",
    "program": "El despertador de RNE",
    "programTheme": "despertador",
    "contextPill": "El despertador de RNE",
    "formatLabel": "Divulgación",
    "shortDate": "28 jul. 2026",
    "dateFull": "28 jul. 2026 · 12:35",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260728/nutricionista-dieta-cojea-dicta-sentencia-sobre-leche-falso-mito-tres-vasos-dia/17171626.shtml",
    "coverUrl": "https://img.rtve.es/n/17171626/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Divulgación y salud"
    ],
    "title": "El nutricionista de <em>Mi dieta cojea</em> dicta sentencia sobre la leche: el falso mito de los tres vasos al día",
    "subtitle": "Redacción digital · RNE Audio · El despertador de RNE",
    "highlights": [
      "Aitor Sánchez desmonta los bulos de la industria y advierte de que el exceso de leche roba espacio a alimentos más sanos.",
      "Descubre el método real para cuidar tus huesos sin depender de los lácteos en <em>El despertador de RNE</em>."
    ],
    "excerpt": "El dietista y tecnólogo alimentario Aitor Sánchez despeja en <em>El despertador de RNE</em> los extremos y mitos en torno a los lácteos, explicando con rigor qué efectos reales tiene su consumo y cómo mantener la salud ósea.",
    "description": "Redacción digital y publicación en el CMS de RTVE de esta pieza de divulgación nutricional basada en la intervención de Aitor Sánchez (<em>Mi dieta cojea</em>) en <em>El despertador de RNE</em>, orientada a desmentir mitos frecuentes sobre los lácteos."
  },
  {
    "id": 210,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "10",
    "program": "La hora inesperada",
    "programTheme": "la-hora",
    "contextPill": "La hora inesperada",
    "formatLabel": "Reportaje",
    "shortDate": "28 jul. 2026",
    "dateFull": "28 jul. 2026 · 08:00",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260728/batacazo-millonario-michael-jackson-broma-a-capela-hizo-historia-musica/17170174.shtml",
    "coverUrl": "https://img.rtve.es/n/17170174/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Música"
    ],
    "title": "El batacazo millonario de Michael Jackson y la broma a capela que hizo historia en la música",
    "subtitle": "Redacción digital · RNE Audio · La hora inesperada",
    "highlights": [
      "De himnos que nacieron al azar a superproducciones fallidas: los mayores giros de guion de la industria.",
      "Rap, ópera y gaitas: el experimento científico que diseñó a propósito la peor canción del mundo."
    ],
    "excerpt": "El doctor en filología y DJ Alberto Rodríguez (DJ Teto) repasa en <em>La hora inesperada</em> cómo el azar, la improvisación y los giros imprevistos han marcado la historia del pop y el rock frente a los presupuestos millonarios.",
    "description": "Redacción y edición en el CMS de RTVE de esta pieza cultural y musical para RNE Audio basada en <em>La hora inesperada</em> (RNE). Recoge el repaso de Alberto Rodríguez (DJ Teto) por éxitos nacidos de la casualidad, fracasos comerciales y experimentos sonoros."
  },
  {
    "id": 211,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "11",
    "program": "Imanes de nevera",
    "programTheme": "imanes",
    "contextPill": "Imanes de nevera",
    "formatLabel": "Estreno",
    "shortDate": "24 jul. 2026",
    "dateFull": "24 jul. 2026 · 08:00",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260724/crimen-carbonara-asesinato-enmudecio-a-roma-rne-estrena-imanes-nevera/17159985.shtml",
    "coverUrl": "https://img.rtve.es/n/17159985/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Lanzamiento"
    ],
    "title": "El crimen de la carbonara y el asesinato que enmudeció a Roma: RNE estrena <em>Imanes de nevera</em>",
    "subtitle": "Redacción digital · RNE Audio · Imanes de nevera",
    "highlights": [
      "Una guía y un chef local detallan cómo esquivar la masificación para entender el valor de las ruinas y saborear la auténtica gastronomía.",
      "Imanol Durán revive el caos del último cónclave papal y la histórica tensión política tras el atentado contra Aldo Moro."
    ],
    "excerpt": "Con Roma como primer destino nace <em>Imanes de nevera</em>, el formato de RNE dirigido por Imanol Durán concebido para atrapar la memoria sonora, gastronómica e histórica de las grandes ciudades.",
    "description": "Redacción digital y publicación en el CMS de RTVE de la pieza de lanzamiento de <em>Imanes de nevera</em> (RNE), dirigido por Imanol Durán. Resume el estreno dedicado a Roma, con testimonios locales sobre patrimonio, cocina romana e historia política reciente."
  },
  {
    "id": 212,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "12",
    "program": "Frente al espejo",
    "programTheme": "espejo",
    "contextPill": "Frente al espejo",
    "formatLabel": "Estreno",
    "shortDate": "22 jul. 2026",
    "dateFull": "22 jul. 2026 · 08:30",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260722/miedo-jesus-terres-leo-mateos-frente-espejo/17163156.shtml",
    "coverUrl": "https://img.rtve.es/n/17163156/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Psicología y cultura"
    ],
    "title": "Jesús Terrés y Leo Mateos se sientan en <em>Frente al espejo</em> para dialogar con el miedo",
    "subtitle": "Redacción digital · RNE Audio · Frente al espejo",
    "highlights": [
      "Yolanda Pintor estrena un formato inmersivo que transforma la ansiedad en una herramienta de ayuda y creatividad.",
      "Acompaña a la psicóloga Ana Díez y recorre los laberintos de la mente en <em>Frente al espejo</em>."
    ],
    "excerpt": "En el arranque de <em>Frente al espejo</em>, la psicóloga Ana Díez Aguilar explica la base biológica del pánico mediante el método <em>alba emotion</em> y Jesús Terrés (<em>Vivir sin miedo</em>) comparte su experiencia conviviendo con el miedo sin cederle el volante.",
    "description": "Redacción y edición digital en el CMS de RTVE de la noticia de estreno de <em>Frente al espejo</em> (RNE), presentado por Yolanda Pintor. Sintetiza el diálogo entre Jesús Terrés, Leo Mateos (Nudozurdo) y la psicóloga Ana Díez Aguilar en torno al miedo y la ansiedad."
  },
  {
    "id": 213,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "13",
    "program": "Atlantic Express",
    "programTheme": "atlantic",
    "contextPill": "Atlantic Express",
    "formatLabel": "Análisis",
    "shortDate": "21 jul. 2026",
    "dateFull": "21 jul. 2026 · 12:27",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260721/asombroso-hilo-entre-amenaza-trump-seleccion-espanola-paella-hollywood/17151698.shtml",
    "coverUrl": "https://img.rtve.es/n/17151698/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Actualidad y cultura"
    ],
    "title": "El asombroso hilo entre la amenaza de Trump, la selección española y una paella en Hollywood",
    "subtitle": "Redacción digital · RNE Audio · Atlantic Express",
    "highlights": [
      "El pódcast <em>Atlantic Express</em> de RNE Audio descubre la historia de los creadores españoles que conquistaron Hollywood.",
      "La última cumbre de la OTAN refleja cómo el entretenimiento consigue mantener las relaciones entre España y EE. UU."
    ],
    "excerpt": "Del pulso diplomático entre Donald Trump y Pedro Sánchez en la cumbre de la OTAN de Ankara a la huella de Jardiel Poncela, López Rubio, Antonio de Lara y Edgar Neville en el Hollywood de los años veinte y treinta, repasada por Paco Reyero y Alfonso Vázquez.",
    "description": "Redacción digital y publicación en el CMS de RTVE de esta pieza que conecta actualidad geopolítica e historia cultural a partir del pódcast <em>Atlantic Express</em> (RNE Audio), con la entrevista de Paco Reyero al escritor Alfonso Vázquez (<em>Una paella para Charlie Chaplin</em>)."
  },
  {
    "id": 214,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "14",
    "program": "La hora inesperada",
    "programTheme": "la-hora",
    "contextPill": "La hora inesperada",
    "formatLabel": "Estreno",
    "shortDate": "21 jul. 2026",
    "dateFull": "21 jul. 2026 · 08:00",
    "byline": "Carlos Delgado",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260721/eduardo-strauch-sobre-tragedia-andes-54-anos-despues-nuestra-historia-salvado-suicidios/17158529.shtml",
    "coverUrl": "https://img.rtve.es/n/17158529/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Entrevista"
    ],
    "title": "Eduardo Strauch, sobre la tragedia de los Andes 54 años después: «Nuestra historia ha salvado de suicidios»",
    "subtitle": "Redacción digital · RNE Audio · La hora inesperada",
    "highlights": [
      "El superviviente del accidente detalla en <em>La hora inesperada</em> el liderazgo silencioso que los mantuvo con vida durante 72 días.",
      "Strauch repasa su asombrosa reconexión con la montaña y anuncia tres nuevos libros, incluido un cuento infantil."
    ],
    "excerpt": "Con la premisa de explorar los instantes en los que la vida se sale del guion nace <em>La hora inesperada</em> (RNE), dirigido por Antonio Rodríguez de Ramos. Su primera emisión reúne el testimonio de Eduardo Strauch, uno de los 16 supervivientes de los Andes en 1972.",
    "description": "Redacción, edición y publicación en el CMS de RTVE de la pieza de estreno de <em>La hora inesperada</em> (RNE), presentado y dirigido por Antonio Rodríguez de Ramos. Recoge el testimonio de Eduardo Strauch 54 años después del accidente de los Andes y sus nuevos proyectos editoriales."
  },
  {
    "id": 215,
    "mediaType": "article",
    "category": "redaccion",
    "issueNumber": "15",
    "program": "RNE Audio",
    "programTheme": "rne-audio",
    "contextPill": "RNE Audio",
    "formatLabel": "Selección",
    "shortDate": "13 jul. 2026",
    "dateFull": "13 jul. 2026 · 09:00",
    "byline": "RNE Audio",
    "rtveUrl": "https://www.rtve.es/play/noticias/20260713/mejores-podcast-verano-maleta-rne-audio/17148011.shtml",
    "coverUrl": "https://img.rtve.es/n/17148011/?w=1200",
    "tools": [
      "RNE Audio",
      "CMS de RTVE",
      "Periodismo digital",
      "Curaduría"
    ],
    "title": "Los mejores pódcast para escuchar este verano: ¡Tú eliges cuál metes en la maleta!",
    "subtitle": "Redacción digital · RNE Audio · Firma editorial: RNE Audio",
    "highlights": [
      "Refresca tus conocimientos y disfruta de los mejores pódcast de RNE Audio en tus vacaciones.",
      "Relatos de terror para adultos, contenidos educativos para los más pequeños, música y humor."
    ],
    "excerpt": "Una guía curada con el catálogo veraniego de RNE Audio —de <em>Influ-realismo mágico</em> con Lorena Macías a <em>Terror en blanco</em> con Juan Gómez— pensada para descubrir pódcast de misterio, humor, cultura y contenido familiar.",
    "description": "Edición y publicación en el CMS de RTVE de esta guía curada del catálogo de RNE Audio para el verano de 2026. Publicada bajo firma editorial genérica «RNE Audio», recopila pódcast de terror, humor, divulgación y público infantil."
  },
  {
    "id": 219,
    "category": "redaccion",
    "mediaType": "article",
    "sourceOutlet": "ELEKAESE",
    "issueNumber": "EK·01",
    "program": "ELEKAESE Magazine",
    "programTheme": "despertador",
    "formatLabel": "Crónica",
    "coverUrl": "assets/elekaese/zetazen-cronica.jpg",
    "coverPos": "50% 62%",
    "coverAlt": "Zetazen sobre el escenario de La Riviera bajo focos verdes",
    "heroFit": "contain",
    "title": "Zetazen transforma sus nervios en luz en un Madrid florecido",
    "subtitle": "El cantante madrileño cierra la gira de presentación de sus dos últimos álbumes con una terapia musical entre rosas y lágrimas del público",
    "shortDate": "8 abr. 2025",
    "dateFull": "8 abr. 2025",
    "readTime": "~3 min",
    "byline": "Carlos Delgado",
    "contextPill": "ELEKAESE",
    "description": "Crónica del concierto de Zetazen en La Riviera de Madrid.",
    "tools": [
      "ELEKAESE",
      "Crónica",
      "Directo"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "Bajo un cielo que amenazó con oscurecerse al ritmo de «Tormenta» —canción de su álbum <em>Black Mode</em>— pero que finalmente se convirtió en una tarde primaveral donde solo llovieron pétalos, Zetazen transformó La Riviera en un templo emocional el pasado domingo, donde el dolor de <em>Black Mode</em> y la esperanza de <em>y cuando nos crucemos, qué?</em> se fundieron en dos horas de pura adrenalina."
      },
      {
        "type": "p",
        "text": "A las cinco de la tarde, una fila serpenteante rodeaba La Riviera, evocando la imagen del famoso jardín floral de Hamamatsu en Japón. Cientos de seguidores, con ramos en mano, respondían al reclamo de Zetazen: «Traed flores». Esta tradición, que nació en 2023 cuando el público comenzó a lanzarle pétalos durante la estrofa final de la canción «29», se ha convertido en un símbolo de conexión con el artista. En esta ocasión, el gesto se intensificó: rosas alfombraron el escenario y, en el clímax de «Hipernova», un ramo llegó a las manos del cantante, consolidando así un ritual que trasciende generaciones. La diversidad de la multitud —padres con hijas adolescentes, jóvenes de estética gótica, urbana o refinada— reflejó el alcance universal de su música."
      },
      {
        "type": "p",
        "text": "La velada comenzó con el telonero Liz Forte, con su música para overthinkers, calentando el ambiente con temas como «Ansiedad 3» y «Britney», mezclando su humor irónico con la vulnerabilidad de sus canciones. Pero fue a las ocho en punto —tras una cuenta atrás que homenajeó su icónico 3:43— cuando Zetazen emergió en el escenario vestido con una sudadera roja, camiseta negra de tirantes y el icónico colgante con su isotipo. Desde el primer acorde de «Día Cero», el concierto se transformó en una sesión de terapia colectiva. «No vine a brillar, sino a dar luz a otros», recordó Zetazen antes de subir al escenario, citando al conferenciante Mario Alonso Puig para calmar su nerviosismo. Y lo cumplió. Durante las dos horas afrontó un viaje sentimental a través de 30 canciones que recorrieron toda su discografía y mantuvieron al público en un in crescendo emocional. La setlist confirmó la versatilidad del artista, oscilando entre el rap clásico de «Lealtad» —dedicada a los fans que llevan apoyándolo desde 2011—, el funk brasileño de «no sé.», el <em>dancehall</em> de «Me Mato» o el UK Garage de «Vantablack». «Hoy estamos de celebración», anunció al alzar una copa de champán durante «Chin Chin», mientras el público saltaba al unísono."
      },
      {
        "type": "p",
        "text": "En «Vente», Zetazen transformó el dolor de <em>Elegant Pain</em> —simbolizado por una rosa atravesada por un puñal— en un momento de redención. Mientras las flores lanzadas por el público cubrían el escenario, un fan de las Islas Canarias rompió el silencio con un emocionado «¡Rubén! ¡Te quiero!». El artista, con una rosa en la oreja y otra en el micrófono, le devolvió el gesto: «Yo también te quiero», reflejando así la complicidad única entre él y sus seguidores. Pero en «Islandia», el calor del público que dejó a Zetazen empapado en sudor se transformó en una ventisca gélida al cantar el estribillo —«Vivo rápido, muero lento»—, erizando las pieles y desatando las lágrimas que resbalaban por las mejillas de los fans."
      },
      {
        "type": "p",
        "text": "Tras una breve pausa, reapareció con un pasamontañas al estilo de la portada de <em>Black Mode</em> para interpretar «Altitud» y «Vantablack». Pero el momento más emotivo llegó con «Anxiety». Zetazen, sentado en un sofá, convirtió el escenario en un refugio. El público, entre abrazos y manos en forma de corazón, lloró al identificarse con una letra introspectiva que ejemplifica los síntomas de la ansiedad."
      },
      {
        "type": "p",
        "text": "La energía resurgió con el funk de «no sé.» entrelazado magistralmente con «Supernova». En ese momento, Rubén lanzó camisetas al público, pero el gesto más íntimo llegó después: regaló su libro <em>Manos frías</em> a un fan que viajó desde Costa Rica, un detalle que refleja cómo su música traspasa fronteras."
      },
      {
        "type": "p",
        "text": "La improvisación la marcó «Derramo el Licor», cuando Rubén bajó del escenario y se subió a la barra del bar de La Riviera, sumergido entre el público. En «3:43» —interpretada a capela con el tic-tac de un reloj como acompañamiento—, artista y fans mostraron sus tatuajes del reloj declarando: «Gracias por llevarme en la tinta. Me llevo a la tumba esta conexión». Y en «Llórame», el público improvisó un bis que culminó con un «Madrid es <em>Elegant Pain</em>»."
      },
      {
        "type": "p",
        "text": "El clímax emocional llegó con «29», interpretada por Zetazen en lengua de signos como homenaje a sus padres sordos: «Apostaron por mi música sin escucharla. No hay nada que tenga mayor valor para mí». Tras repasar su trayectoria —desde las casas okupas hasta agotar entradas en La Riviera—, cerró con «170 km/h», ovacionado por un público que coreó su nombre hasta el último segundo. Aunque se echó de menos la presencia de invitados como KYOTTO o Hens, la noche demostró que Zetazen brilla como solista: convirtió sus nervios en alegría, sus canciones en abrazos y un domingo gris en una primavera inolvidable. Madrid, ciudad que lo ha visto crecer, vibró al ritmo de su música. Y entre los ecos del último acorde, quedó en el aire un sueño: llevar su música a México y Latinoamérica."
      }
    ]
  },
  {
    "id": 218,
    "category": "redaccion",
    "mediaType": "article",
    "sourceOutlet": "ELEKAESE",
    "issueNumber": "EK·02",
    "program": "ELEKAESE Magazine",
    "programTheme": "espejo",
    "formatLabel": "Crónica",
    "coverUrl": "assets/elekaese/rels-b-cronica.jpg",
    "coverPos": "50% 50%",
    "coverAlt": "Rels B en el Movistar Arena de Madrid frente a la pantalla A New Star",
    "heroFit": "cover",
    "title": "Rels B brilla en Madrid con la energía de <em>A New Star</em>",
    "subtitle": "El cantante mallorquín inaugura su gira mundial con dos <em>sold out</em> consecutivos y treinta mil almas coreando la presentación de su último álbum",
    "shortDate": "6 mar. 2025",
    "dateFull": "6 mar. 2025",
    "readTime": "~4 min",
    "byline": "Carlos Delgado",
    "contextPill": "ELEKAESE",
    "description": "Crónica del doble <em>sold out</em> de Rels B en el Movistar Arena de Madrid (1 y 2 de marzo de 2025).",
    "tools": [
      "ELEKAESE",
      "Crónica",
      "Directo"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "Bajo un cielo gris que amenazaba nieve y descargaba lluvias intensas, Madrid se iluminó con los dos espectáculos en vivo de Rels B, el artista español más escuchado del mundo en 2024. Los días 1 y 2 de marzo de 2025 quedaron grabados en la historia musical española: el Movistar Arena vibró con dos conciertos con aforo completo —15.000 entradas por noche— que marcaron el inicio de la gira mundial <em>A New Star World Tour</em>, donde Skinny Flakk presentó su último álbum, <em>a new star (1993)</em>."
      },
      {
        "type": "p",
        "text": "Desde primeras horas de la tarde, los alrededores del Movistar Arena se transformaron en un escenario vibrante, donde una fila de fans se extendía desde el metro Goya hasta las puertas del recinto. Bajo un cielo tormentoso que no daba tregua, las calles se llenaron de vida: sudaderas del merchandising oficial, banderas de las Islas Baleares y camisetas del RCD Mallorca daban un toque de color y pasión al ambiente. Ni el frío ni los charcos lograron enfriar el ánimo de quienes, refugiados bajo sus paraguas, esperaban ansiosos el inicio del show. «Esto está caliente», declararía después el artista, y no se equivocaba: la energía acumulada en la cola fue solo el prólogo de un concierto que prometía incendiar el escenario. Durante la presentación, Rels B dejó claro que el propósito de esta gira iba más allá de la música: «Reunirnos con nuestra familia y amigos, y conocer a todo el equipo, más de 60 personas, que trabaja conmigo»."
      },
      {
        "type": "p",
        "text": "Después de un vídeo introductorio en el que Rels B celebraba la Nochevieja 2023 en una playa de Puntacana, compartiendo el tradicional rito de las doce uvas con sus amigos, las luces se apagaron a las 21:10 el primer día y a las 21:03 el segundo. En un momento íntimo tras el vídeo inicial, Rels B salió del camerino despidiéndose de su equipo y recorrió los pasillos del backstage junto a su pareja, la influencer colombiana Nicole Betancur, antes de llegar al escenario. El cantante, que admitió haber sentido cierto nerviosismo en su primera noche, se mostró notablemente más suelto en la siguiente. Con un estilo casual de su propia gira —camiseta negra y bermudas el sábado; blanca y pantalones claros el domingo—, inició su actuación con «1 de Enero, Puntacana», mientras un cilindro de luces LED ascendía desde el suelo para formar un púlpito futurista desde el que interpretó los temas más emblemáticos de sus más de diez años de carrera."
      },
      {
        "type": "p",
        "text": "La puesta en escena fue una oda a la versatilidad, fusionando la energía vibrante del reguetón en «Un Rodeooo» y «Sin Gato (MIAU!)» con la intimidad de las baladas «cómo dormiste?» y «La Vida Sin Ti». La noche alcanzó su clímax emotivo con «Te Regalo», donde Rels B y J Abecia deleitaron al público con una conmovedora interpretación a capela, acompañados por el guitarrista Omar Alcaide. Fue en ese preciso instante cuando un fan, conmovido por la letra, aprovechó la emoción del ambiente en la pista para pedir matrimonio a su pareja. El vídeo de esta escena, difundido en las historias de Instagram de Rels B, se viralizó en cuestión de minutos."
      },
      {
        "type": "p",
        "text": "El mallorquín no evitó profundizar en su lado más vulnerable. Al interpretar «se apaga // me apago», confesó: «La escribí en un momento complicado, pero de todo se aprende. Si estás atravesando una situación difícil, es normal. A todos nos pasa y de todo se sale. Te la dedico». La proyección de luces cálidas avivó la emoción del momento y provocó que muchos asistentes no pudieran contener las lágrimas. En «Tienes el Don», Rels B sorprendió con un vídeo detrás de escenas dedicado a sus seguidores más fieles, proyectando momentos íntimos de los ensayos y preparativos. Pero el clímax llegó con «La Prisión», escrita en plena depresión durante la cuarentena de 2020 y que calificó como su «canción favorita». «La música es lo más bonito que me ha pasado», afirmó, mientras el público coreaba cada palabra como un himno de superación."
      },
      {
        "type": "p",
        "text": "El Día de las Islas Baleares (1 de marzo) no pasó desapercibido. Durante «balearico» y «Un Verano en Mallorca», vídeos de sus veranos en barco inundaron las pantallas mientras ondeaba una bandera de las Islas, lanzada desde el público. La nostalgia se fusionó con la innovación en un interludio audiovisual inspirado en el cielo de la portada de <em>Happy Birthday FLAKKO</em>. Seis coristas elevaron la atmósfera con armonías gospel antes de irrumpir con «Dilemma» de Nelly y Kelly Rowland, transformando el Movistar Arena en una catedral del R&B de los 2000. Bajo sonidos de tormenta y lluvia, sincronizados con proyecciones y luces, Rels B presentó un verso inédito de «Sin Mirar Las Señales (Baladita 2000)» —«Está lloviendo mucho amor»— y cerró el tema a capela, haciendo vibrar el recinto. Poco después, desató la energía al subir una mesa de mezclas e interpretar en <em>playback</em> «Detrás del DJ». En «Shorty que te vaya BN», un piano irrumpió en escena y, junto a su pianista Omar Alcaide, culminó la actuación con un solo que desató ovaciones ensordecedoras."
      },
      {
        "type": "p",
        "text": "«Me Gustas Natural» ofreció un espectáculo inolvidable: globos gigantes surcaban el cielo, mientras Rels B y sus bailarines lanzaban camisetas de la gira al público como regalos, y un coro masivo entonaba «lololo» tras un vibrante concurso de baile, protagonizado por el equipo del artista en plena pasarela. La segunda noche sorprendió con la incorporación de RVFV como segundo invitado, tras J Abecia, en «Mi Luz», respondiendo al clamor de Rels B: «¿Dónde está Rafa?», compensando su ausencia en la primera velada. Por su parte, aunque Dellafuente no repitió su aparición de 2023 en «Buenos Genes», las pantallas en monocromo y los aplausos del público supieron llenar el vacío, reafirmando el lema del artista: «Sin público no hay show»."
      },
      {
        "type": "p",
        "text": "Con «El último del contrato», la canción que más ansiaba interpretar y celebrando con entusiasmo un «¡que viva el hip-hop!», se acercaba el final de la noche. Rels B expresó su agradecimiento: «Gracias por aguantar la lluvia y esperar. Sois un publicazo», mientras recorría la pasarela, rodeado de cámaras que proyectaban un videoclip con un estilo retro de grabación. Los fans le devolvieron el cariño con expresiones como: «Nunca le he dicho a nadie te quiero, pero, ¡te amo, Dani!». Cada función tuvo un cierre único: el primer día concluyó con «a new star (2 0 2 4)» sin «Pretty Girl», y en la segunda velada, tras un «¿me quedo o no?», inició el bis interpretando la canción dedicada a su prometida, dejando claro que esto es solo el comienzo. La gira continuará en Barcelona (7 y 8 de marzo), recorrerá Latinoamérica y culminará el 28 de junio en el Estadi Son Moix de Palma de Mallorca, su tierra natal. Al concluir subrayó que, aunque su show en el Movistar Arena de 2023 había sido su actuación favorita, esta nueva gira ya lo ha superado, elevando su estrella al firmamento de Madrid."
      }
    ]
  },
  {
    "id": 216,
    "category": "redaccion",
    "mediaType": "article",
    "sourceOutlet": "ELEKAESE",
    "issueNumber": "EK·03",
    "program": "ELEKAESE Magazine",
    "programTheme": "la-hora",
    "formatLabel": "Entrevista",
    "coverUrl": "assets/elekaese/dailos-entrevista.jpg",
    "coverPos": "50% 24%",
    "coverAlt": "Dailos MB cantando en directo bajo iluminación roja en la Sala Clamores",
    "heroFit": "cover",
    "title": "Dailos MB: «Nuestro R&B conecta generaciones con un sonido que mezcla lo clásico y lo moderno»",
    "subtitle": "El cantante canario presenta su último EP <em>Amor y malos hábitos</em> y reflexiona sobre sus raíces y su debut en Madrid",
    "shortDate": "12 dic. 2024",
    "dateFull": "12 dic. 2024",
    "readTime": "~5 min",
    "byline": "Carlos Delgado",
    "contextPill": "ELEKAESE",
    "description": "Entrevista exclusiva con Dailos MB en el camerino de la Sala Clamores de Madrid tras presentar <em>Amor y malos hábitos</em>.",
    "tools": [
      "ELEKAESE",
      "Entrevista",
      "Música urbana",
      "R&B"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "Tras un concierto que rompió los esquemas del R&B en Madrid, Dailos MB nos recibe en el camerino de la Sala Clamores con la energía intacta. El cantante tinerfeño acaba de cautivar a un público diverso, desde millennials hasta la Generación Z, con una hora y media de espectáculo Party 2000 que combina su potente repertorio musical con una conexión única con los asistentes."
      },
      {
        "type": "p",
        "text": "Entre abrazos y palabras de agradecimiento a sus fans, Dailos Minguillón se toma un momento para hablar, con la humildad que lo caracteriza, en exclusiva con ELEKAESE, ofreciendo un recorrido íntimo por su trayectoria. Desde su infancia surcando las olas en la Playa del Socorro, Dailos ha construido una carrera marcada por su autenticidad y pasión. Con un currículum que no deja de crecer, Dailos MB ha brillado en eventos tan destacados como el showcase de los Premios Goya 2023, los Carnavales de Santa Cruz de Tenerife o el GranCa Live Fest, donde llevó su música al Estadio de Gran Canaria ante miles de asistentes. Su paso por localidades como Arucas y otros escenarios más íntimos refuerzan su capacidad de emocionar tanto en festivales o eventos multitudinarios como en encuentros cercanos. Su ascenso ha culminado con la gira de presentación de su último trabajo <em>Amor y malos hábitos</em> en la icónica Sala Clamores de Madrid, que lo ha consolidado como uno de los artistas emergentes a tener en cuenta en 2025."
      },
      {
        "type": "q",
        "text": "¿Cómo nace musicalmente Dailos MB? ¿Cuál es el primer recuerdo de su infancia que le hizo sentir que quería dedicarse a la música?"
      },
      {
        "type": "p",
        "text": "Dailos MB nació cuando tomé contacto con mi primer instrumento musical. Todo comenzó con una guitarra, que aprendí a tocar de manera autodidacta en la playa de El Socorro, en mi barrio de Los Realejos, donde crecí. Después de surfear, solía sentarme a tocar y a crear mis propias canciones, ya que al ser autodidacta no aprendía temas de otros artistas, sino que me enfocaba en explorar acordes para componer y cantar lo mío. Así surgieron mis primeras composiciones, cuando tenía alrededor de 16 años."
      },
      {
        "type": "quote",
        "text": "«Mi hermana mayor fue la principal influencia en mi decisión de dedicarme a producir y cantar R&B»"
      },
      {
        "type": "q",
        "text": "¿Qué sintió al ver las emociones que despertaba en su público durante el concierto?"
      },
      {
        "type": "p",
        "text": "Para cualquier artista es increíblemente gratificante ver que la gente no solo conoce tus canciones, sino que recita la letra durante el concierto y las vive con la misma intensidad con la que las creaste. Esta es mi primera vez en Madrid, y sinceramente, no esperaba una recepción así."
      },
      {
        "type": "q",
        "text": "¿Qué emociones quiere transmitir con sus canciones?"
      },
      {
        "type": "p",
        "text": "Yo escribo desde lo que siento, siempre. Es mi forma de ser. [Risas]. A veces soy dramático, otras veces soy demasiado sucio, pero todo viene de lo que me inspira. Mi música está influenciada por todo lo que he vivido y escuchado desde los años 90 y 2000 hasta ahora. De hecho, mi hermana mayor fue la principal influencia en mi decisión de dedicarme a producir y cantar R&B. El principal objetivo que siempre intento transmitir a la gente es que se sienta bien escuchándome y que disfrute. Eso es lo más importante para mí."
      },
      {
        "type": "q",
        "text": "¿Cómo le ha influenciado su hermana para dedicarse a la música?"
      },
      {
        "type": "p",
        "text": "Muchísimo. Mi hermana era bailarina y fue quien reproducía en nuestra casa los grandes temas de R&B de los 2000, muchos de los cuales me sé gracias a ella. Recuerdo que cuando era niño tenía un ordenador con Windows 95, de esos de pantalla enorme, y me encantaba escuchar su música. Me ponía frente al espejo con un peine en la mano, como si fuera un micrófono, y cantaba una canción que tengo grabada en la memoria: «Still Not a Player» de Big Pun con Joe. Siempre hacía la parte cantada del estribillo y me miraba al espejo imaginándome como un cantante. Fue en ese momento cuando pensé: «Bueno, pues nada, ¡vamos a ser artista!» [Risas]."
      },
      {
        "type": "quote",
        "text": "«Siempre busco transmitir mis experiencias amorosas mediante ritmos que animen, en lugar de inclinarme hacia una vibra melancólica»"
      },
      {
        "type": "q",
        "text": "¿Cómo le inspiran sus experiencias amorosas en el proceso de composición de sus canciones?"
      },
      {
        "type": "p",
        "text": "Mis experiencias amorosas me inspiran de diferentes maneras. Últimamente, de forma positiva, porque llevo cuatro años en una relación estable y feliz. Pero también, cuando las cosas no son tan positivas, eso se refleja en mi música. [Risas]. En esos casos, suelo crear canciones dramáticas, que hablan de amor, desamor o incluso de toxicidad. Siempre busco transmitir esos sentimientos mediante ritmos que animen, en lugar de inclinarme hacia una vibra melancólica. Puedo hacerlo fácil sobre un beat de R&B al estilo de los clubes de los 2000."
      },
      {
        "type": "q",
        "text": "¿Participó en la producción, mezcla, masterización y creación de los videoclips de <em>Amor y malos hábitos</em>?"
      },
      {
        "type": "p",
        "text": "Sí, todo el proceso de producción lo llevamos a cabo con LOWLIGHT desde cero, trabajando juntos en el estudio. Nos encargamos de las producciones y las letras de manera conjunta, incluso los top lines. Éramos cuatro en el equipo, y cada detalle de la canción lo construimos en colaboración. Para la mezcla y el máster, contamos con Eurofighters, que son increíbles en lo que hacen y siempre nos dan el feedback con las decisiones finales: ajustamos volúmenes, detalles, todo. También estuvimos involucrados de lleno en los videoclips; las ideas las desarrollé junto a mi equipo y las llevamos a cabo."
      },
      {
        "type": "q",
        "text": "¿Crees que los productores e ingenieros de mezcla y mastering son figuras desconocidas para el gran público?"
      },
      {
        "type": "p",
        "text": "Creo que los productores merecen mucha más visibilidad, ya que forman parte del proceso de creación de la mitad de cada canción. Sin un buen beat o una buena producción, no hay una buena canción. En este caso, LOWLIGHT fue tan esencial en el proceso como yo mismo. Nos encerramos juntos en el estudio para crear música, letras y canciones desde cero. Ellos no solo son productores, también son artistas, aunque no canten, y por eso están acreditados como artistas en el EP."
      },
      {
        "type": "q",
        "text": "¿Cómo cree que medios y artistas podrían ayudar a visibilizarlos?"
      },
      {
        "type": "p",
        "text": "Creo que es cuestión de dar el crédito que merecen a todas las personas involucradas. Por ejemplo, si Dailos MB saca un nuevo disco, no siempre todas las canciones son del mismo productor; puede haber un beat de uno y otro de alguien diferente. Lo ideal sería destacar en la contraportada, o en cualquier mención, no solo que el disco es mío, sino también todo el equipo que hay detrás de él. No se trata solo de las producciones, hay personas escribiendo, quienes te ofrecen el estudio, quienes manejan otros detalles importantes. Hacer un disco implica mil cosas, y creo que hay que darle visibilidad a ese trabajo. Yo incluiría siempre los nombres: en la descripción de una publicación, por ejemplo, no solo anunciar «nuevo disco», sino también detallar un poco. Decir qué productores han estado involucrados, con qué artistas has colaborado, y reconocer esas aportaciones. Eso es importante."
      },
      {
        "type": "quote",
        "text": "«Lo más importante en la música es tener un estilo propio. Puedo hacer una canción de afrobeat y la gente de inmediato sabe que soy yo»"
      },
      {
        "type": "q",
        "text": "Ha explorado géneros como el R&B, UK garage, g-funk, salsa, dancehall, latin pop, afrobeat, sexi drill o Miami bass. ¿Cómo definiría su estilo musical?"
      },
      {
        "type": "p",
        "text": "Variado. [Risas]. Bastante dinámico. Siento que puedo adaptarme a cualquier beat y hacer que suene a mí, gracias a los registros sonoros que manejo y a las líneas melódicas que creo. Puedo hacer una canción de afrobeat, por ejemplo, y la gente de inmediato sabe que soy yo. No busco sonar como otro artista, porque creo que lo más importante en la música es tener un estilo propio."
      },
      {
        "type": "q",
        "text": "¿Por qué en Canarias ha despuntado tanto el R&B?"
      },
      {
        "type": "p",
        "text": "Desde pequeños estuvimos muy expuestos a este género. Mi mánager, que además es DJ especializado en R&B y hip hop, jugó un papel importante en esto. ¡Un saludo para mi hermano Darío! En Canarias se organizaban muchas fiestas dedicadas a estos estilos. Recuerdo que cuando tenía apenas 5 años ya las celebraciones giraban en torno al R&B y el hip hop. Tal vez en otros lugares, como Madrid, no tuvo tanto impacto, pero en Canarias este sonido se vivió intensamente. Por ejemplo, 50 Cent dio un concierto allí en 2002, lo cual fue algo increíble y marcó mucho a la escena."
      },
      {
        "type": "quote",
        "text": "«La clave está en fusionar lo clásico con lo actual sin perder tu esencia»"
      },
      {
        "type": "q",
        "text": "¿Ha percibido que el público adulto, amante del R&B de los 90, ha vuelto a engancharse al género gracias a su música?"
      },
      {
        "type": "p",
        "text": "Creo que sí se ha vuelto a enganchar. Por ejemplo, en este concierto y en el que hice en las Islas, he notado que aunque nuestro R&B no es exactamente el estilo clásico y purista de los 90 o los 2000, al público le gusta que lo estemos fusionando con sonidos actuales. Le añadimos hi hats, 808, y otros elementos modernos, lo que da como resultado un sonido que conserva esa esencia pero se siente fresco y renovado. El público adulto escucha sonidos que les suenan familiares y dicen: «¡Esto me gusta!». Al mismo tiempo, como suena actual, también atrae a la gente joven. Para ellos, tiene un toque diferente, algo que no identifican del todo, pero que les llama la atención. Es increíble, porque en mis conciertos puedes encontrar personas desde los 16 hasta los 40 años o más. Ese rango de edades es una locura. [Risas]."
      },
      {
        "type": "q",
        "text": "¿Cómo logra atraer a quienes no crecieron con ese estilo o no lo escuchan por no ser mainstream?"
      },
      {
        "type": "p",
        "text": "Creo que la clave está en mantenerte fiel a lo que haces. Parece sencillo, pero ser constante con tu sonido marca la diferencia. Siempre hay una canción que logra enganchar a alguien, y cuando lo hace, esa persona empieza a explorar el resto de tu música. Se sienten identificados con una canción y luego pasan a descubrir otras similares. Así es como poco a poco se van sumando más oyentes."
      },
      {
        "type": "q",
        "text": "LOWLIGHT, los productores de artistas de la talla de Israel B lo acaban de fichar para componer el último EP. ¿Qué siente en este paso en su carrera?"
      },
      {
        "type": "p",
        "text": "Trabajar con LOWLIGHT es maravilloso porque son profesionales de primer nivel y, desde antes, ya admiraba mucho su trabajo. Entrar al estudio con ellos fue confirmar todo lo que había escuchado: su dedicación y talento son impresionantes. No solo producen, también crean top lines, melodías, letras… Se involucran en cada aspecto del proceso creativo. Cuando están en un proyecto, tienes la seguridad de que el resultado será bueno."
      },
      {
        "type": "q",
        "text": "¿Qué consejo le daría a los cantantes o productores que quieren iniciar su carrera ahora?"
      },
      {
        "type": "p",
        "text": "Les diría que se mantengan firmes en sus convicciones, que confíen plenamente en lo que hacen y no permitan que otros definan sus límites o les digan qué pueden o no pueden lograr. Siempre hay espacio para todos los artistas en la escena musical, y lo importante es encontrar su propio camino, porque tarde o temprano, las oportunidades llegan."
      },
      {
        "type": "q",
        "text": "¿Qué artistas han sido su mayor inspiración y cuáles recomendarías?"
      },
      {
        "type": "p",
        "text": "Del R&B y hiphop de los 2000, me han influido muchísimo artistas como Joe, D’Angelo, Fabolous, Mariah Carey, Beyoncé y TLC. De la escena actual, me gusta mucho el estilo de Bryson Tiller, Ty Dolla $ign, Leon Thomas, 6LACK y, por supuesto, The Weeknd, especialmente en sus etapas de <em>Starboy</em>, <em>Dear Melancholy</em> y <em>House of Balloons</em>. Es como una fusión de todo ese universo musical. [Risas]."
      },
      {
        "type": "quote",
        "text": "«El próximo año estará lleno de música, con temas propios y colaboraciones que aparecerán en álbumes»"
      },
      {
        "type": "q",
        "text": "¿Qué próximas colaboraciones y proyectos podemos esperar?"
      },
      {
        "type": "p",
        "text": "¡Mucha música! Tengo un montón de temas ya creados, aunque aún no estoy seguro del formato: podría ser un álbum, un proyecto diferente o simplemente lanzamientos de singles. Además, se vienen colaboraciones con otros artistas, que aparecerán en sus propios álbumes. Lo que sí puedo asegurar es que el próximo año estará lleno de música, mucha música."
      }
    ]
  },
  {
    "id": 221,
    "category": "redaccion",
    "mediaType": "article",
    "sourceOutlet": "ELEKAESE",
    "issueNumber": "EK·04",
    "program": "ELEKAESE Magazine",
    "programTheme": "la-hora",
    "formatLabel": "Crónica",
    "recognitionBadge": "Reconocimiento del artista",
    "recognitionNote": "Reconocimiento de Dailos MB a la crónica publicada en ELEKAESE Magazine",
    "coverUrl": "assets/elekaese/dailos-cronica.jpg",
    "coverPos": "50% 42%",
    "coverAlt": "Dailos MB sobre el escenario de la Sala Clamores bajo focos naranjas",
    "heroFit": "cover",
    "recognitionImage": "assets/elekaese/dailos-reconocimiento.jpg",
    "recognitionAlt": "Historia de Instagram de Dailos MB (@dailosmb) compartiendo la crónica publicada en ELEKAESE Magazine",
    "recognitionCaption": "Dailos MB compartió la crónica en sus historias de Instagram mencionando a @elekaese_mag.",
    "title": "Dailos MB hace vibrar Madrid con su poderosa voz en una inolvidable «Party 2000» de R&B",
    "subtitle": "El cantante tinerfeño brilla en un espectáculo íntimo y envolvente, donde su voz fusionada con la guitarra, invitados especiales y la energía del público nos brindan el mejor concierto del género en los últimos años",
    "shortDate": "28 nov. 2024",
    "dateFull": "28 nov. 2024",
    "readTime": "~2 min",
    "byline": "Carlos Delgado",
    "contextPill": "ELEKAESE",
    "description": "Crónica del concierto de Dailos MB en la Sala Clamores de Madrid, con reconocimiento del propio artista.",
    "tools": [
      "ELEKAESE",
      "Crónica",
      "R&B"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "La noche madrileña del 21 de noviembre fue testigo del renacimiento del R&B en la escena urbana. Bajo el frío característico de la capital, la histórica Sala Clamores se convirtió en un oasis tropical gracias al carisma y talento de Dailos MB, el gran exponente del rhythm and blues en Canarias. Con su inconfundible estilo y una propuesta musical que viaja entre décadas y géneros, el artista ofreció un espectáculo que dejó huella en la centena de asistentes."
      },
      {
        "type": "p",
        "text": "Vestido con una gorra roja hacia atrás, cadenas brillantes con sus iniciales, gafas Cartier y un atuendo perfectamente sincronizado con las luces, Dailos transportó al público a una época dorada del R&B mientras presentaba su último trabajo, <em>Amor y Malos Hábitos</em>."
      },
      {
        "type": "p",
        "text": "Durante la hora y media de espectáculo, el público vivió una montaña rusa de emociones, donde no hubo pista de baile que resistiera el entusiasmo de la centena de fans que saltaron, bailaron y corearon al ritmo de géneros tan diversos como R&B, Miami Bass, Sexy Drill, UK Garage, G-Funk, Latin Pop, Afrobeat y Dancehall. El propio Dailos comparó la experiencia vivida con una intensa sesión de crossfit, mientras su público, lleno de entusiasmo, insistía en que continuara el concierto incluso cuando el cantante anunciaba el final."
      },
      {
        "type": "p",
        "text": "El calor de la velada se intensificó con la presencia de invitados especiales que compartieron escenario con Dailos. Daniela Garsal emocionó con «Ojitos las Lágrimas», Astrid Canales brilló en la versión en acústico de «A Mí», Elena Alberdi añadió su talento a «Amor Tóxico» y Svarez encendió la sala con «Contando a 100». Dailos y Svarez involucraron al público en los coros del estribillo, dando paso al momento cómico de la noche cuando Svarez bromeó diciendo que no se sabía la letra, lo que provocó las carcajadas de la centena de asistentes."
      },
      {
        "type": "p",
        "text": "Hubo espacio también para momentos especiales como la versión de «Maria Maria» de Santana y The Product G&B, en la que destacó la guitarra de Nikkito, el cómplice musical de Dailos a lo largo del concierto, que aportó matices únicos a cada tema con los solos y acordes que enriquecían la voz del cantante canario. Además, Dailos emocionó al público con versiones acústicas de clásicos de su repertorio como «Slow Motion» y «Gangsta Luv», donde su voz brilló especialmente en los tonos agudos, arrancando ovaciones y erizando la piel de todos los presentes."
      },
      {
        "type": "p",
        "text": "El espíritu familiar y cercano predominó durante toda la noche, con asistentes bailando juntos, compartiendo miradas cómplices y disfrutando de copas mientras la música los transportaba a los años 90. Un sentimiento que se reforzó cuando, al final de la velada, bajó del escenario para saludar, abrazar y hacerse fotos con los fans, devolviendo todo el cariño recibido a un público que le había hecho sentirse como en su casa."
      },
      {
        "type": "p",
        "text": "Dailos MB demostró que ha hecho honor en la capital de España a su lema: «R&B isn’t dead». El tinerfeño demostró que el rhythm and blues está más vivo que nunca en la escena urbana española, llevando su energía y talento desde Los Realejos hasta el corazón de Madrid. Una velada que no solo reivindicó el género, sino que consolidó a Dailos MB como uno de sus máximos exponentes en el país."
      }
    ]
  },
  {
    "id": 217,
    "category": "redaccion",
    "mediaType": "article",
    "sourceOutlet": "ELEKAESE",
    "issueNumber": "EK·05",
    "program": "ELEKAESE Magazine",
    "programTheme": "imanes",
    "formatLabel": "Reseña",
    "recognitionBadge": "Reconocimiento del artista",
    "recognitionNote": "Reconocimiento de DELLAFUENTE a la reseña publicada en ELEKAESE Magazine",
    "coverUrl": "assets/elekaese/dellafuente-torii-yama.jpg",
    "coverPos": "50% 0%",
    "coverAlt": "Portada del álbum Torii Yama de DELLAFUENTE",
    "photoCredit": "Portada oficial del álbum Torii Yama (DELLAFUENTE)",
    "heroFit": "contain",
    "recognitionImage": "assets/elekaese/dellafuente-reconocimiento.jpg",
    "recognitionAlt": "Historia de Instagram de DELLAFUENTE (@dellafuente) compartiendo la reseña de Torii Yama publicada en ELEKAESE Magazine",
    "recognitionCaption": "DELLAFUENTE compartió la reseña de Torii Yama en sus historias de Instagram.",
    "title": "DELLAFUENTE es candidato al «Premio Puskas» a mejor álbum del año con <em>Torii Yama</em>",
    "subtitle": "El cantante granadino acaba de lanzar su nuevo disco en el que combina géneros como el flamenco, el <em>techno</em> o el reguetón",
    "shortDate": "17 jun. 2024",
    "dateFull": "17 jun. 2024",
    "readTime": "~3 min",
    "byline": "Carlos Delgado",
    "contextPill": "ELEKAESE",
    "description": "Reseña editorial de <em>Torii Yama</em> de DELLAFUENTE, compartida por el propio artista.",
    "tools": [
      "ELEKAESE",
      "Reseña",
      "Música urbana"
    ],
    "blocks": [
      {
        "type": "h5",
        "text": "<em>Los escritos de Torii Yama</em>"
      },
      {
        "type": "p",
        "text": "El pasado martes 21 de mayo, Dellafuente presentó <em>Los escritos de Torii Yama</em> en un evento exclusivo en el Centro Cultural Condeduque de Madrid. Quinientos seguidores pudieron descubrir en primicia el misterio que rodeaba este título tan llamativo que fue adelantado a través de varias publicaciones en las redes sociales del artista granadino, las cuales no proporcionaban muchos indicios sobre lo que podía ser. Los pocos afortunados que pudieron asistir, quienes consiguieron obtener alguno de los dos pases con entradas a la venta que se agotaron en cuestión de minutos, pudieron ver que se trataba de un libro recopilación de letras inéditas de Dellafuente, adaptadas para ser presentadas en forma de poemario."
      },
      {
        "type": "p",
        "text": "La presentación se realizó en un formato especial y los asistentes no pudieron utilizar sus teléfonos móviles durante el acto, con el objetivo de realizar una reflexión sobre cómo las redes sociales pueden distorsionar la realidad y generar falsas narrativas. Dellafuente expresó su deseo de conectar al público con lo que realmente importa: la experiencia humana y las emociones que podemos sentir sin intermediarios."
      },
      {
        "type": "p",
        "text": "El evento contó con la participación de otros artistas como Irene Domínguez, galardonada con el accésit del prestigioso Premio Adonáis, y Aroa Fernández, colaboradora habitual de Dellafuente. Luis María Maínez fue el conductor del recital poético. Ahora, estaremos atentos para ver si <em>Los escritos de Torii Yama</em> tendrán otra edición disponible para los fans del artista."
      },
      {
        "type": "p",
        "text": "Poco después de que se anunciara este evento, los seguidores del artista granadino comenzaron a especular sobre un nuevo proyecto próximamente. Los deseos de los fans han sido escuchados y este trabajo finalmente ha visto la luz aproximadamente un año después de «Lágrimas pa’ otro día» y pocos meses después de «Zizou», su colaboración con Morad publicada el pasado noviembre."
      },
      {
        "type": "h5",
        "text": "Un concepto con grandes influencias y un profundo mensaje"
      },
      {
        "type": "p",
        "text": "Akira Toriyama fue un influyente diseñador de mangas o cómics japoneses, conocido por crear las populares series <em>Dr. Slump</em> y <em>Dragon Ball</em>, que falleció hace apenas tres meses. Dellafuente, reconocido fan de la cultura japonesa que ha influenciado toda su trayectoria artística, quiso realizar un bonito homenaje a uno de los autores más importantes de la historia del manga y nombrar este álbum en su honor."
      },
      {
        "type": "p",
        "text": "El título «Torii Yama» también es un juego de palabras que alude, en primer lugar, al término japonés «torii», una puerta japonesa tradicional que se encuentra comúnmente en la entrada de un santuario sintoísta cuya función simbólica es marcar la transición de lo mundano a lo sagrado, y se cree que los kami (espíritus) viajan a través de él. En segundo lugar, «Yama» hace referencia al Monte Fuji, conocido como Fujiyama, la montaña más alta de Japón y un sitio de gran importancia religiosa, el cual alberga en su cumbre un santuario dedicado a varias deidades sintoístas y se le considera el lugar donde habitan los dioses. Desde tiempos ancestrales, ha sido visto como un elemento místico, debido a su singular forma, su innegable belleza, su prominencia y las nieves perpetuas que adornan su cima. En la mitología, el Fuji siempre se muestra junto a la diosa Sengen-Sama."
      },
      {
        "type": "p",
        "text": "Los principios de la religión del sintoísmo son la pureza, tanto física como espiritual a través de prácticas como la meditación y la oración; el bienestar físico; la armonía (wa) en las relaciones interpersonales, en el hogar y en el trabajo, evitando el conflicto y buscando el consenso; la solidaridad familiar basada en el apoyo mutuo; la reverencia a la naturaleza a través del cuidado del medioambiente; y el potencial para lo bueno y para lo malo, manteniendo un enfoque equilibrado de la vida y en su creencia en la posibilidad de cambio y mejora, la idea más estrechamente relacionada con el concepto general del álbum. Este concepto divino y paisajístico japonés lo relaciona Dellafuente con la portada del álbum, que representa las montañas de Sierra Nevada, haciendo así referencia a los orígenes granadinos de Dellafuente de los que habla en el disco."
      },
      {
        "type": "h5",
        "text": "Dellafuente crea su propio folklore con una fusión de géneros, emociones y colaboraciones que dejarán un eterno legado"
      },
      {
        "type": "p",
        "text": "«Torii Yama» se ha transformado de unas letras profundas en papel a un álbum de música que se puede definir como una montaña rusa de emociones experimentada en cada una de las 10 canciones del álbum. Si en una canción la melancolía, la nostalgia y la tristeza invade todo tu cuerpo hasta hacerte llorar, donde el artista reflexiona sobre los momentos vividos en el pasado, en la siguiente pista la fuerza de esos sentimientos se transforman en la felicidad actual y en la adrenalina necesaria para bailar durante toda una noche de verano en las playas de Andalucía."
      },
      {
        "type": "p",
        "text": "El tercer proyecto musical lanzado por Dellafuente en apenas un año cuenta con las destacadas colaboraciones de Judeline en «Romero Santo», una de las artistas más versátiles y con mayor proyección actual en el panorama musical español, con AMORE en «Malicia», con un vídeo íntegro en blanco y negro que posiblemente haga referencia a los orígenes del artista en las montañas granadinas, y con Lia Kali en «Fosforito», una cantante con un timbre de voz áspero y grave tan característico que ha cautivado a compositores tan destacados como Rels B, con quien colaboró en su último álbum."
      },
      {
        "type": "p",
        "text": "Dellafuente ha vuelto a hacer honor al lema que inunda sus redes sociales: «Música Folklórica Atemporal». El artista granadino ha creado un conjunto de costumbres tradicionales y populares con la fusión de géneros que ha generado en este álbum y ha creado una identidad cultural propia que traspasa las fronteras de Andalucía, las diferentes tribus urbanas, el flamenco, la poesía o incluso la moda, con su marca DELLAFUENTE F.C. El cantante armillero ha vuelto a derramar todos sus sentimientos en un disco que ha roto los esquemas de la música urbana al fusionar el flamenco, el techno o el reguetón. Canciones como «Malicia», donde mezcla el flamenco con el techno, el deep house o el trance, o «13 Preguntas», en la que combina el flamenco con el reguetón, son una brisa de verano refrescante y revolucionaria para una escena urbana encasillada muchas veces en un mismo concepto musical."
      },
      {
        "type": "p",
        "text": "El compositor granadino ha contado para su proyecto más completo con el gran grupo de productores SHB, SCAR, CAME, Dave Crag, David Marley, Mayo, Milan Szelcsanyi, Nuviala, Tuiste, y su inseparable Antonio Narváez, presente en todos los trabajos de Dellafuente."
      },
      {
        "type": "p",
        "text": "Con «Torii Yama» los fans ansían que Dellafuente vuelva a los escenarios tras el parón de los últimos meses y anuncie una nueva gira de conciertos y festivales para promocionar el álbum y poder disfrutar de su trabajo más completo hasta la fecha, sin duda candidato a mejor disco del año por calidad y contenido. Con producciones de este nivel, Dellafuente dejará un legado sempiterno en la música española al mismo grado que el pueblo tartésico lo dejó en la cultura de la Península Ibérica."
      }
    ]
  },
  {
    "id": 220,
    "category": "redaccion",
    "mediaType": "article",
    "sourceOutlet": "ELEKAESE",
    "issueNumber": "EK·06",
    "program": "ELEKAESE Magazine",
    "programTheme": "atlantic",
    "formatLabel": "Crónica",
    "coverUrl": "assets/elekaese/maikel-delacalle-cronica.jpg",
    "coverPos": "50% 24%",
    "coverAlt": "Maikel Delacalle en directo en la Sala Paqui bajo focos violeta y azul (foto: FanFestiventos)",
    "photoCredit": "Foto: FanFestiventos",
    "heroFit": "contain",
    "title": "Maikel Delacalle conquista la capital: «El público de Madrid es mi favorito»",
    "subtitle": "El cantante canario hace <em>sold out</em> y devuelve el R&B a la escena urbana madrileña",
    "shortDate": "1 mar. 2024",
    "dateFull": "1 mar. 2024",
    "readTime": "~3 min",
    "byline": "Carlos Delgado",
    "contextPill": "ELEKAESE",
    "description": "Crónica del <em>sold out</em> de Maikel Delacalle en la Sala Paqui de Madrid.",
    "tools": [
      "ELEKAESE",
      "Crónica",
      "R&B"
    ],
    "blocks": [
      {
        "type": "p",
        "text": "«Voy a decir una cosa que no he dicho nunca, el público de Madrid es mi favorito», afirmó Maikel a mitad de concierto, después de que casi 1.000 fans le hiciesen sentir como en casa."
      },
      {
        "type": "p",
        "text": "Horas antes, a las siete de la tarde de una noche fría de jueves 29 de febrero, con 10 grados de temperatura ambiente, casi 1.000 personas rodeaban la Sala Paqui, al lado del icónico Teatro Barceló de Madrid, situado en pleno centro de la capital española. El final de la cola para entrar a ver al cantante canario se situaba a una manzana del local de conciertos. Se notaban las ganas en el ambiente por ver al cantante tinerfeño en su primer show de la gira <em>Códigos</em>. Desde antes de la pandemia de COVID-19 no actuaba en una sala madrileña, cuando presentó su EP <em>Calle y Fe</em> en la Sala La Riviera cuatro años atrás. Ahora, ha colgado el cartel de «no hay más entradas» para presenciar en directo su nuevo álbum <em>Códigos</em>, en el que el de San Isidro ha vuelto a sus orígenes con un sonido R&B contemporáneo."
      },
      {
        "type": "p",
        "text": "El ambiente era heterogéneo, desde chicas «pijas» hasta chicos jóvenes con camisetas del cantante 2Pac y pantalones anchos. También había padres con sus hijas pequeñas subidas a los hombros o niñas de 8 años bailando las canciones de Maikel Delacalle. Si de algo puede estar orgulloso Maikel es de haber creado una subcultura singular que unifica las identidades de diversas tribus urbanas con una estética única. Su música incorpora elementos del rhythm and blues contemporáneo, hip hop, <em>dancehall</em> y reguetón, que enamoran a varias generaciones, y ha creado una comunidad unida que desafía las etiquetas."
      },
      {
        "type": "p",
        "text": "Pronto ese frío vivido en la cola se transformaría en hora y media de calor intenso de fans arropando al cantante tinerfeño, haciéndole sentir el clima y el apoyo que viviría en su isla tropical. Poco más tarde de las nueve de la noche comenzaría un show inolvidable. Los fans coreaban el nombre de Maikel mientras se proyectaba en la pantalla del escenario un resumen con los momentos más emotivos de sus conciertos, destacando las imágenes de las fans llorando emocionadas mientras cantaban sus canciones. Melodías producidas por el teclista, el guitarrista y el batería de la banda de Delacalle situada en el escenario acompañaban la instrumental del vídeo; hasta que se escuchó de fondo: «¿Madrid tiene los códigos o no?». La Sala Paqui se cayó y Maikel apareció cantando la canción que da nombre al álbum. Con su característico pelo teñido de rubio, un pañuelo beige en la frente, una chaqueta negra agujereada que dejaba su torso descubierto y sus icónicas gafas negras, el rapero representaba su estilo dentro de la cultura suburbana que ha creado."
      },
      {
        "type": "p",
        "text": "En «I Like It» apareció por sorpresa en escena Eva Ruiz. La cantante de soul de Lanzarote, que se dio a conocer por su participación en el programa <em>La Voz Kids</em>, impresionó al público con sus coros y su timbre de voz. En «Como antes», «una de mis canciones preferidas», We$t Dubai acompañó a un Maikel que firmaba pancartas a los fans del público y se colgaba al cuello una bufanda de Canarias."
      },
      {
        "type": "p",
        "text": "Entonces, llegó el momento más esperado de la noche, cuando sonó «Or Nah», la versión en español que el rapero subió a YouTube en 2016 y que lo lanzó al estrellato de la música. Y todo el cariño del público fue devuelto con creces por el artista. Maikel se acercó a los fans y comenzó a lanzarles besos y a ofrecerles el micrófono para cantar con él."
      },
      {
        "type": "p",
        "text": "«Yo siempre he sido un chaval que cantaba en el coche y grabé esta canción con un móvil». «Si yo en mi peor momento pude hacer esto y llegar adonde estoy, cualquiera de ustedes también», afirmaba mirando al público emocionado, mientras se escuchaba «No quiero llorar»."
      },
      {
        "type": "p",
        "text": "Con «Room 302», la Sala Paqui comenzó a temblar. Delacalle subió al escenario a una niña y cantaron juntos la canción intercambiando el micrófono y varios bailes. «¿Quién te regaló esas gafas tan bonitas que llevas puestas?», dijo Maikel. «El mejor cantante del mundo», respondió la niña con una sonrisa de oreja a oreja. «Un ruido fuerte para la princesa», finalizó Delacalle; y la sala elevó los decibelios al máximo."
      },
      {
        "type": "p",
        "text": "Con «QTPASO», el cantante canario demostró todo su talento para la improvisación y le dedicó un ruido fuerte a toda su gente de Añaza localizada en los balcones. «Chacho, te acuerdas ese pibe de Canarias», «los que son como yo», cantaba mientras sonaba «MP6» y señalaba a sus familiares y amigos situados en la zona VIP."
      },
      {
        "type": "p",
        "text": "Finalmente, y para desilusión de los presentes en la sala, llegó la recta final del show. Pero antes, Maikel quiso tener un último detalle con sus fans y les preguntó cuál era la última canción que querían vivir, mientras se hacía una foto con sus seguidores y espetando un «yo soy más “real” que ese “BeReal”». «Condiciones» fue la elección de un público entregado desde el minuto uno del concierto."
      },
      {
        "type": "p",
        "text": "Cuando todo parecía finalizado y la gente se preguntaba por qué no cantaba su canción más icónica, apareció fugazmente el rapero para cantar «Mi Nena Remix» y terminar el concierto. Pero antes, quiso agradecer que el público presenciase un show diferente, tras muchos meses de ensayos; le dedicó un corazón y una reverencia a toda la sala y, un «saca buenas notas» a su mayor fan, la niña que salió al escenario a cantar «Room 302»."
      },
      {
        "type": "p",
        "text": "Sin duda, Maikel Delacalle y el R&B han vuelto a pisar fuerte la escena urbana madrileña."
      }
    ]
  },
  {
    "id": 301,
    "mediaType": "design",
    "category": "diseno",
    "designLayout": "spread",
    "contextPill": "Editorial",
    "sourceOutlet": "",
    "formatLabel": "",
    "shortDate": "",
    "dateFull": "",
    "byline": "Carlos Delgado",
    "coverUrl": "assets/diseno/rb-magazine-cover.jpg",
    "coverAlt": "Maquetación a doble página (pp. 60-61) en R&B Magazine: Cómo diseñar la portada de un álbum (Rels B)",
    "pages": [
      {
        "label": "Página 60",
        "src": "assets/diseno/rb-magazine-p60.jpg",
        "alt": "R&B Magazine, junio 2020, página 60: Cómo diseñar la portada de un álbum (Rels B), por Carlos Delgado"
      },
      {
        "label": "Página 61",
        "src": "assets/diseno/rb-magazine-p61.jpg",
        "alt": "R&B Magazine, junio 2020, página 61: proceso en Adobe Photoshop y maqueta de vinilo de «Aleluya»"
      }
    ],
    "tools": [
      "Adobe InDesign",
      "Adobe Photoshop",
      "Diseño editorial",
      "Maquetación a doble página",
      "Fotomontaje",
      "Composición tipográfica"
    ],
    "title": "<em>R&B Magazine</em> · Cómo diseñar la portada de un álbum",
    "subtitle": "Reportaje maquetado a doble página y propuesta de portada para el concurso de <em>Aleluya</em> (Rels B)",
    "description": "Diseño editorial, maquetación en Adobe InDesign y redacción de un reportaje a doble página (pp. 60-61, sección #Diseño) para el número de junio de 2020 de <em>R&B Magazine</em>. La pieza explica paso a paso una propuesta de portada realizada en Adobe Photoshop para el concurso del álbum <em>Aleluya</em> de Rels B (sencillos «Para Llegar Arriba (Pt. 1)» y «Aleluya (Pt. 2)»), partiendo de un fotograma del videoclip «Orgullo»: integración mediante trazados de elementos (alas, corona, altar, cruz y sangre), capas, objetos inteligentes, máscaras de capa, resplandores interiores y exteriores, sombras e iluminaciones, composición tipográfica (título, artista, crédito «prod. Sky Rompiendo» y etiqueta <em>Parental Advisory</em>) y maqueta del vinilo."
  },
  {
    "id": 302,
    "mediaType": "design",
    "category": "diseno",
    "designLayout": "compare",
    "contextPill": "Photoshop · Restauración",
    "sourceOutlet": "",
    "formatLabel": "",
    "shortDate": "Comparador",
    "dateFull": "",
    "byline": "Carlos Delgado",
    "coverUrl": "assets/diseno/restauracion-cover.jpg",
    "coverAlt": "Comparativa antes y después de la restauración digital de una fotografía antigua dañada",
    "beforeImage": "assets/diseno/restauracion-antes.jpg",
    "beforeLabel": "Antes",
    "beforeAlt": "Fotografía original dañada con pliegues, grietas, manchas y pérdida de emulsión",
    "afterImage": "assets/diseno/restauracion-despues.jpg",
    "afterLabel": "Después",
    "afterAlt": "Fotografía restaurada digitalmente sin pliegues, grietas ni manchas",
    "tools": [
      "Adobe Photoshop",
      "Restauración digital",
      "Retoque fotográfico",
      "Reconstrucción de textura",
      "Recuperación tonal"
    ],
    "title": "Restauración fotográfica · Antes y después",
    "subtitle": "Reconstrucción de pliegues, grietas, manchas y recuperación tonal en fotografía antigua",
    "description": "Trabajo de restauración digital y retoque fino sobre una fotografía impresa en tono sepia con deterioro acusado: eliminación de un pliegue horizontal profundo que atravesaba ambas figuras y las cruces, reconstrucción de roturas y pérdidas de emulsión en trajes y manos, limpieza de arañazos sobre los rostros y el fondo, retirada de manchas y recuperación homogénea de la textura y el tono original."
  }
];

const netflixRails = document.getElementById("netflixRails");
const filterPills = document.querySelectorAll(".filter-pill[data-rail-jump]");
const sheetJumpChips = document.querySelectorAll(".sheet-chip[data-rail-jump]");

function getThumbUrl(youtubeId) {
  return `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
}

function formatTimeMMSS(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = String(Math.floor(safe / 60)).padStart(2, "0");
  const secs = String(safe % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripEm(str) {
  return String(str ?? "").replace(/<\/?em>/gi, "");
}

function formatInlineEm(str) {
  return escapeHtml(str)
    .replace(/&lt;em&gt;/gi, "<em>")
    .replace(/&lt;\/em&gt;/gi, "</em>");
}

// ==========================================================================
// 1. RENDER CLEAN UNIFIED POSTER RAILS (SINGLE PLAY BUTTON PER CARD)
// ==========================================================================
function updateRailControls(rail) {
  if (!rail || rail.hidden) return;
  const track = rail.querySelector(".rail-track");
  const controls = rail.querySelector(".rail-controls");
  if (!track || !controls) return;

  if (track.classList.contains("is-filtered-grid")) {
    controls.classList.add("is-no-overflow");
    return;
  }

  const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
  const hasOverflow = maxScroll > 6;
  controls.classList.toggle("is-no-overflow", !hasOverflow);

  if (hasOverflow) {
    const prevBtn = controls.querySelector('[data-dir="-1"]');
    const nextBtn = controls.querySelector('[data-dir="1"]');
    const startBtn = controls.querySelector('[data-jump="start"]');
    const endBtn = controls.querySelector('[data-jump="end"]');
    const atStart = track.scrollLeft <= 4;
    const atEnd = track.scrollLeft >= maxScroll - 4;
    if (prevBtn) prevBtn.disabled = atStart;
    if (startBtn) startBtn.disabled = atStart;
    if (nextBtn) nextBtn.disabled = atEnd;
    if (endBtn) endBtn.disabled = atEnd;
  }
}

function updateAllRailControls() {
  document.querySelectorAll(".netflix-rail").forEach((rail) => {
    updateRailControls(rail);
  });
}

const COVER_META = {
  1: { pill: "Producción propia" },
  2: { pill: "Atresmedia" },
  3: { pill: "Globomedia" },
  4: { pill: "EVS LSM XT" },
  5: { pill: "GV Kahuna Maverik" },
  6: { pill: "HRC Playout CG" },
  7: { pill: "Pixel art 2D" },
  8: { pill: "Identidad visual" },
  9: { pill: "Iluminación 3D" },
  101: { pill: "RNE Audio", eyebrow: "Capítulo 1" },
  102: { pill: "RNE Audio", eyebrow: "Capítulo 2" },
  103: { pill: "RNE Audio", eyebrow: "Capítulo 3" },
  104: { pill: "RNE Audio", eyebrow: "Capítulo 4" },
  105: { pill: "RNE Audio", eyebrow: "Capítulo 5" },
  215: { pill: "Especial verano", eyebrow: "RNE Audio" },
  216: { pill: "ELEKAESE", eyebrow: "Amor y malos hábitos", artTheme: "ek-dailos-int", cover: "assets/elekaese/dailos-entrevista.jpg", coverPos: "50% 24%" },
  217: { pill: "ELEKAESE", eyebrow: "Condeduque · Madrid", artTheme: "ek-dellafuente", cover: "assets/elekaese/dellafuente-torii-yama.jpg", coverPos: "50% 0%" },
  218: { pill: "ELEKAESE", eyebrow: "Movistar Arena", artTheme: "ek-rels", cover: "assets/elekaese/rels-b-cronica.jpg", coverPos: "50% 50%" },
  219: { pill: "ELEKAESE", eyebrow: "La Riviera", artTheme: "ek-zetazen", cover: "assets/elekaese/zetazen-cronica.jpg", coverPos: "50% 62%" },
  220: { pill: "ELEKAESE", eyebrow: "Sala Paqui", artTheme: "ek-maikel", cover: "assets/elekaese/maikel-delacalle-cronica.jpg", coverPos: "50% 24%" },
  221: { pill: "ELEKAESE", eyebrow: "Sala Clamores", artTheme: "ek-dailos-live", cover: "assets/elekaese/dailos-cronica.jpg", coverPos: "50% 42%" },
  301: { pill: "InDesign" },
  302: { pill: "Photoshop" }
};

function renderNetflixRails() {
  netflixRails.innerHTML = CATEGORIES.map((cat, catIndex) => {
    const items = PROJECTS.filter((p) => p.category === cat.id);
    const showArrows = items.length > 1;
    const isFirstRail = catIndex === 0;

    const cardsHtml = items
      .map((project, cardIdx) => {
        const isAudio = project.mediaType === "audio";
        const isArticle = project.mediaType === "article";
        const isEmbeddedArticle = isArticle && Array.isArray(project.blocks) && project.blocks.length > 0;
        const isDesign = project.mediaType === "design";
        const mediaActionLabel = isEmbeddedArticle
          ? "Leer artículo"
          : isArticle
          ? "Leer resumen"
          : isDesign
          ? "Ver diseño"
          : "Reproducir";
        const safeTitle = escapeHtml(stripEm(project.title));
        const cardTitleHtml = formatInlineEm(project.title);

        const cardActionsHtml = `
          <div class="nf-card-actions">
            <button
              type="button"
              class="nf-circle-btn nf-info-btn"
              data-action="info"
              data-project-id="${project.id}"
              aria-label="${isArticle ? "Ficha editorial" : "Ficha técnica"}: ${safeTitle}"
              title="${isArticle ? "Ficha editorial" : "Ficha técnica"}"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
            </button>
            <button
              type="button"
              class="nf-circle-btn nf-play-btn${isArticle || isDesign ? " nf-read-btn" : ""}"
              data-action="media"
              data-project-id="${project.id}"
              aria-label="${mediaActionLabel}: ${safeTitle}"
              title="${mediaActionLabel}"
            >
              ${
                isArticle
                  ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`
                  : isDesign
                  ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`
                  : `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`
              }
            </button>
          </div>
        `;

        const meta = COVER_META[project.id] || {};
        const singlePill = escapeHtml(
          meta.pill ||
            (isArticle
              ? project.sourceOutlet === "ELEKAESE"
                ? "ELEKAESE"
                : project.program || project.contextPill
              : project.contextPill.split("·")[0].trim())
        );
        const articleEyebrow = escapeHtml(
          meta.eyebrow || (project.sourceOutlet === "ELEKAESE" ? "" : "RNE Audio")
        );
        const coverThemeClass = escapeHtml(meta.artTheme || project.programTheme || "la-hora");
        const recognitionChip = project.recognitionBadge
          ? `<span class="nf-article-award-chip" title="${escapeHtml(stripEm(project.recognitionNote || project.recognitionBadge))}">★ Reconocida</span>`
          : "";
        const articleCoverUrl = project.coverUrl || meta.cover || "";
        const articleCoverPos = project.coverPos || meta.coverPos || "50% 35%";
        const articleCoverAlt = stripEm(project.coverAlt || project.title);
        const articleLoadAttrs =
          cardIdx < 3
            ? 'loading="eager" fetchpriority="high" decoding="async"'
            : cardIdx <= 6
            ? 'loading="eager" fetchpriority="auto" decoding="async"'
            : 'loading="eager" fetchpriority="low" decoding="async"';
        const articlePhotoHtml = articleCoverUrl
          ? `<img class="nf-article-photo is-pending" src="${escapeHtml(articleCoverUrl)}" alt="${escapeHtml(articleCoverAlt)}" style="object-position: ${escapeHtml(articleCoverPos)};" ${articleLoadAttrs} /><span class="nf-article-photo-scrim" aria-hidden="true"></span>`
          : `<span class="nf-article-orb" aria-hidden="true"></span>`;

        const visualSlot = isArticle
          ? `
              <div class="nf-article-cover-wrap theme-${coverThemeClass}${articleCoverUrl ? " has-photo" : ""}">
                ${articlePhotoHtml}
                <div class="nf-article-editorial">
                  <div class="nf-article-copy">
                    ${articleEyebrow ? `<span class="nf-article-kicker">${articleEyebrow}</span>` : ""}
                    <h3 class="nf-article-title">${cardTitleHtml}</h3>
                  </div>
                  <div class="nf-article-footer">
                    <div class="nf-article-tags">
                      <span class="nf-article-format-tag">${escapeHtml(project.formatLabel || "Artículo")}</span>
                      ${recognitionChip}
                    </div>
                    ${cardActionsHtml}
                  </div>
                </div>
              </div>
            `
          : isAudio
          ? `
              <div class="nf-audio-cover-wrap" style="--cover-bg: url('${project.coverUrl}'); --pod-art: url('${project.coverUrl}')">
                <div class="nf-audio-editorial">
                  <div class="nf-audio-art-frame">
                    <img
                      class="nf-thumb nf-audio-thumb"
                      src="${project.coverUrl}"
                      alt="Portada oficial: ${safeTitle} · Llevas dos cafés de más"
                      loading="eager"
                      fetchpriority="low"
                      decoding="async"
                    />
                  </div>
                  <div class="nf-audio-meta">
                    <div class="nf-audio-text-block">
                      <span class="nf-audio-kicker">${escapeHtml(meta.eyebrow || `Capítulo ${project.episodeNumber || ""}`)}</span>
                      <h3 class="nf-audio-title">${formatInlineEm(project.shortTitle || project.title)}</h3>
                    </div>
                    ${cardActionsHtml}
                  </div>
                </div>
              </div>
            `
          : isDesign
          ? `
              <img
                class="nf-thumb nf-design-thumb"
                src="${escapeHtml(project.coverUrl)}"
                alt="${escapeHtml(stripEm(project.coverAlt || project.title))}"
                loading="eager"
                fetchpriority="low"
                decoding="async"
              />
            `
          : `
              <img
                class="nf-thumb"
                src="${getThumbUrl(project.youtubeId)}"
                data-yt-thumb-id="${project.youtubeId}"
                data-fallback-src="https://i.ytimg.com/vi/${project.youtubeId}/sddefault.jpg"
                alt="${safeTitle}"
                ${isFirstRail ? 'fetchpriority="high" decoding="async"' : 'loading="eager" fetchpriority="low" decoding="async"'}
              />

            `;

        const topRightSlot = isArticle
          ? `<span class="nf-article-date-badge">${escapeHtml(project.shortDate || "")}</span>`
          : isDesign
          ? ""
          : isAudio
          ? `<span class="nf-audio-duration-badge nf-audio-duration" data-default-dur="${project.durationLabel || "10:00"}">${project.durationLabel || "10:00"}</span>`
          : "";

        const bottomOverlaySlot = isAudio || isArticle
          ? ""
          : `
            <div class="nf-overlay-bottom">
              <h3 class="nf-poster-title">${cardTitleHtml}</h3>
              ${cardActionsHtml}
            </div>
          `;

        return `
          <article
            class="nf-card"
            tabindex="0"
            aria-label="${safeTitle}"
            data-id="${project.id}"
            data-media-type="${project.mediaType}"
            ${project.youtubeId ? `data-yt-id="${project.youtubeId}"` : ""}
            ${project.durationSeconds ? `data-duration-sec="${project.durationSeconds}"` : ""}
          >
            <div class="nf-card-surface">
              ${visualSlot}
              <div class="nf-scrim" aria-hidden="true"></div>

              <div class="nf-top-bar">
                <span class="nf-context-pill">${singlePill}</span>
                ${topRightSlot}
              </div>

              ${bottomOverlaySlot}
            </div>
          </article>
        `;
      })
      .join("");

    const countLabel = `${items.length} ${items.length === 1 ? cat.unitSingular : cat.unitPlural}`;

    const controlsHtml = showArrows
      ? `
        <div class="rail-controls">
          ${
            items.length >= 4
              ? `<button type="button" class="rail-arrow rail-arrow-jump" data-scroll-rail="track-${cat.id}" data-jump="start" aria-label="Ir al inicio de ${cat.title}" title="Ir al inicio">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/></svg>
          </button>`
              : ""
          }
          <button type="button" class="rail-arrow" data-scroll-rail="track-${cat.id}" data-dir="-1" aria-label="Desplazar ${cat.title} a la izquierda" title="Anterior">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button type="button" class="rail-arrow" data-scroll-rail="track-${cat.id}" data-dir="1" aria-label="Desplazar ${cat.title} a la derecha" title="Siguiente">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
          ${
            items.length >= 4
              ? `<button type="button" class="rail-arrow rail-arrow-jump" data-scroll-rail="track-${cat.id}" data-jump="end" aria-label="Ir al final de ${cat.title}" title="Ir al final">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/></svg>
          </button>`
              : ""
          }
        </div>
      `
      : "";

    return `
      <section id="rail-${cat.id}" class="netflix-rail${showArrows ? " has-controls" : ""}" data-rail-category="${cat.id}" aria-labelledby="rail-heading-${cat.id}">
        <div class="rail-header">
          <div class="rail-title-group">
            <h3 id="rail-heading-${cat.id}" class="rail-title">${cat.title}</h3>
            <span class="rail-count">${countLabel}</span>
          </div>
        </div>
        <div id="track-${cat.id}" class="rail-track">
          ${cardsHtml}
        </div>
        ${controlsHtml}
      </section>
    `;
  }).join("");

  netflixRails.querySelectorAll(".nf-thumb").forEach((img) => {
    const isAudioThumb = img.classList.contains("nf-audio-thumb");
    const ytThumbId = img.dataset.ytThumbId || "";
    const ytFallbacks = ytThumbId
      ? [
          `https://i.ytimg.com/vi/${ytThumbId}/sddefault.jpg`,
          `https://i.ytimg.com/vi/${ytThumbId}/hqdefault.jpg`,
          `https://i.ytimg.com/vi/${ytThumbId}/mqdefault.jpg`
        ]
      : [];

    const advanceYtFallback = () => {
      if (!ytFallbacks.length) return false;
      const nextIdx = Number(img.dataset.ytFallbackIdx || "0");
      if (nextIdx >= ytFallbacks.length) return false;
      img.dataset.ytFallbackIdx = String(nextIdx + 1);
      img.src = ytFallbacks[nextIdx];
      return true;
    };

    const checkAspect = () => {
      if (!img.naturalWidth) return;
      if (!isAudioThumb && img.naturalWidth <= 120) {
        if (advanceYtFallback()) return;
        if (img.dataset.fallbackSrc && img.src !== img.dataset.fallbackSrc) {
          img.src = img.dataset.fallbackSrc;
          return;
        }
        return;
      }
      if (ytThumbId && !isAudioThumb && img.naturalWidth > 120) {
        resolvedYtThumbCache.set(ytThumbId, img.currentSrc || img.src);
      }
      const ratio = img.naturalHeight / img.naturalWidth;
      if (isAudioThumb) {
        const wrap = img.closest(".nf-audio-cover-wrap");
        if (wrap) {
          if (ratio > 0.85) {
            wrap.classList.add("is-square-cover");
            const resolvedArtUrl = `url("${img.currentSrc || img.src}")`;
            wrap.style.setProperty("--cover-bg", resolvedArtUrl);
            wrap.style.setProperty("--pod-art", resolvedArtUrl);
          } else {
            wrap.classList.remove("is-square-cover");
            wrap.style.removeProperty("--cover-bg");
            wrap.style.removeProperty("--pod-art");
          }
        }
      }
      /* v60: NO añadir .is-4x3-thumb ni aplicar scale(1.36).
         object-fit: cover en aspect-ratio: 16/9 ya recorta exactamente las bandas
         negras superior/inferior de sddefault/hqdefault sin recortar los lados. */
      img.classList.remove("is-4x3-thumb");
    };

    img.addEventListener("load", checkAspect);
    img.addEventListener("error", () => {
      if (advanceYtFallback()) return;
      if (img.dataset.fallbackSrc && img.src !== img.dataset.fallbackSrc && !img.dataset.triedPrimaryFallback) {
        img.dataset.triedPrimaryFallback = "true";
        img.src = img.dataset.fallbackSrc;
      } else if (img.dataset.seriesFallback && img.src !== img.dataset.seriesFallback && !img.dataset.triedSeriesFallback) {
        img.dataset.triedSeriesFallback = "true";
        img.src = img.dataset.seriesFallback;
      }
    });
    if (img.complete) checkAspect();
  });

  netflixRails.querySelectorAll(".nf-article-photo").forEach((img) => {
    const wrap = img.closest(".nf-article-cover-wrap");
    const markLoaded = () => {
      img.hidden = false;
      img.classList.remove("is-pending", "is-broken");
      img.classList.add("is-loaded");
      wrap?.classList.remove("is-photo-error");
      wrap?.classList.add("has-photo", "has-loaded");
    };
    const markError = () => {
      img.hidden = true;
      img.classList.remove("is-pending", "is-loaded");
      img.classList.add("is-broken");
      wrap?.classList.remove("has-photo", "has-loaded");
      wrap?.classList.add("is-photo-error");
    };

    img.addEventListener("load", () => {
      if (img.naturalWidth > 0) {
        markLoaded();
      } else {
        markError();
      }
    });
    img.addEventListener("error", markError);

    if (img.complete) {
      if (img.naturalWidth > 0) {
        markLoaded();
      } else if (img.currentSrc && img.naturalWidth === 0) {
        markError();
      } else {
        img.classList.add("is-pending");
      }
    } else {
      img.classList.add("is-pending");
    }
  });

  if (window.__redaccionPreloadObserver) {
    window.__redaccionPreloadObserver.disconnect();
    window.__redaccionPreloadObserver = null;
  }
  const redaccionRail = netflixRails.querySelector('.netflix-rail[data-rail-category="redaccion"]');
  if (redaccionRail) {
    const redaccionTrack = redaccionRail.querySelector(".rail-track");
    let preloadedRedaccion = false;
    const triggerRedaccionPreload = () => {
      if (preloadedRedaccion) return;
      preloadedRedaccion = true;
      if (window.__redaccionPreloadObserver) {
        window.__redaccionPreloadObserver.disconnect();
        window.__redaccionPreloadObserver = null;
      }
      redaccionRail.removeEventListener("pointerenter", triggerRedaccionPreload);
      redaccionRail.removeEventListener("touchstart", triggerRedaccionPreload);
      redaccionTrack?.removeEventListener("scroll", triggerRedaccionPreload);
      const urls = PROJECTS.filter((p) => p.category === "redaccion")
        .map((proj) => proj.coverUrl || COVER_META[proj.id]?.cover)
        .filter(Boolean);
      enqueueAssetPreload(urls, true);
    };
    redaccionRail.addEventListener("pointerenter", triggerRedaccionPreload, { passive: true, once: true });
    redaccionRail.addEventListener("touchstart", triggerRedaccionPreload, { passive: true, once: true });
    redaccionTrack?.addEventListener("scroll", triggerRedaccionPreload, { passive: true, once: true });
    if ("IntersectionObserver" in window) {
      window.__redaccionPreloadObserver = new IntersectionObserver(
        (entries, obs) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            triggerRedaccionPreload();
            obs.disconnect();
            window.__redaccionPreloadObserver = null;
          }
        },
        { rootMargin: "400px 0px" }
      );
      window.__redaccionPreloadObserver.observe(redaccionRail);
    }
  }

  netflixRails.querySelectorAll(".rail-track").forEach((track) => {
    const rail = track.closest(".netflix-rail");
    let ctrlRaf = 0;
    track.addEventListener(
      "scroll",
      () => {
        if (ctrlRaf) return;
        ctrlRaf = requestAnimationFrame(() => {
          ctrlRaf = 0;
          updateRailControls(rail);
        });
      },
      { passive: true }
    );
  });
  requestAnimationFrame(updateAllRailControls);
  if (typeof window.__bindMobileRailFocus === "function") {
    window.__bindMobileRailFocus();
  }
}

// ==========================================================================
// 2. YOUTUBE MODAL PLAYER COMMAND BRIDGE (v83: stubs de preview retirados)
// ==========================================================================
function sendYtPlayerCommand(iframe, command) {
  if (!iframe || !iframe.contentWindow) return;
  try {
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: "command", func: command, args: [] }),
      "https://www.youtube-nocookie.com"
    );
  } catch {}
}

let activePortfolioFilter = "all";
let activeSheetRailCat = null;
let currentActiveSectionId = "inicio";

function syncBottomSheetActiveState(sectionId = currentActiveSectionId) {
  const isPortfolio = sectionId === "portfolio";
  let targetChipCat = null;

  if (isPortfolio) {
    targetChipCat = activePortfolioFilter !== "all" ? activePortfolioFilter : activeSheetRailCat;
  } else {
    activeSheetRailCat = null;
  }

  sheetJumpChips.forEach((chip) => {
    const isMatch = targetChipCat !== null && chip.dataset.railJump === targetChipCat;
    chip.classList.toggle("is-active", isMatch);
    isMatch ? chip.setAttribute("aria-current", "true") : chip.removeAttribute("aria-current");
  });

  document.querySelectorAll(".sheet-row[data-nav-target]").forEach((row) => {
    const isMatch = !targetChipCat && row.dataset.navTarget === sectionId;
    row.classList.toggle("is-active", isMatch);
    isMatch ? row.setAttribute("aria-current", "true") : row.removeAttribute("aria-current");
  });
}

const runSmoothUpdate = (fn) => {
  if (
    document.startViewTransition &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    document.startViewTransition(fn);
  } else {
    fn();
  }
};

function filterPortfolioRails(catId, options = {}) {
  activePortfolioFilter = catId;
  if (!options.keepSheetCat) {
    activeSheetRailCat = null;
  }

  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  filterPills.forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.railJump === catId);
  });

  const rails = Array.from(document.querySelectorAll(".netflix-rail"));
  rails.forEach((rail) => {
    rail.classList.remove("is-filter-enter");
    const track = rail.querySelector(".rail-track");
    if (catId === "all") {
      rail.hidden = false;
      track?.classList.remove("is-filtered-grid");
    } else {
      const isMatch = rail.dataset.railCategory === catId;
      rail.hidden = !isMatch;
      track?.classList.toggle("is-filtered-grid", isMatch);
    }
  });

  if (!reducedMotion) {
    const visibleRails = rails.filter((r) => !r.hidden);
    if (visibleRails.length) {
      // Fuerza reinicio local limpio (sin tocar el root ni el resto de la página)
      void visibleRails[0].offsetWidth;
      visibleRails.forEach((rail) => {
        const cards = rail.querySelectorAll(".nf-card");
        cards.forEach((card, idx) => {
          card.style.setProperty("--enter-idx", String(Math.min(idx, 7)));
        });
        rail.classList.add("is-filter-enter");
      });
    }
  }

  syncBottomSheetActiveState(currentActiveSectionId);
  requestAnimationFrame(updateAllRailControls);
}

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    filterPortfolioRails(pill.dataset.railJump);
  });
});

function getUnscaledDocumentTop(el) {
  let top = 0;
  let curr = el;
  while (curr) {
    top += curr.offsetTop || 0;
    curr = curr.offsetParent;
  }
  return top;
}

function scrollToElementExact(el) {
  if (!el) return;
  const isMobile = window.innerWidth <= 960;
  const topOffset = isMobile ? 16 : 94;
  const targetY = Math.max(0, getUnscaledDocumentTop(el) - topOffset);
  window.scrollTo({ top: targetY, behavior: "smooth" });
}

sheetJumpChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const catId = chip.dataset.railJump;
    activeSheetRailCat = catId;
    filterPortfolioRails("all", { keepSheetCat: true });
    setActiveSection("portfolio", false);
    closeBottomSheet(false, true);

    isProgrammaticScroll = true;
    clearTimeout(programmaticScrollTimer);
    programmaticScrollTimer = setTimeout(() => {
      isProgrammaticScroll = false;
    }, 850);

    requestAnimationFrame(() => {
      scrollToElementExact(document.getElementById(`rail-${catId}`));
    });
  });
});

// ==========================================================================
// 3. DESKTOP FLOATING DOCK SLIDER & MOBILE APPLE MUSIC WATER-DROPLET DOCK
// ==========================================================================
const navSliderTrack = document.getElementById("navSliderTrack");
const navSliderThumb = document.getElementById("navSliderThumb");
const navSliderButtons = navSliderTrack
  ? Array.from(navSliderTrack.querySelectorAll(".nav-link[data-nav-target]"))
  : [];

const mobileDockTrack = document.getElementById("mobileDockTrack");
const amWaterDroplet = document.getElementById("amWaterDroplet");
const mobileDockButtons = mobileDockTrack
  ? Array.from(mobileDockTrack.querySelectorAll(".am-tab"))
  : [];

const allNavTargets = document.querySelectorAll("[data-nav-target]");

let isProgrammaticScroll = false;
let programmaticScrollTimer = null;

function positionNavSliderThumb(targetBtn, instant = false) {
  if (!navSliderTrack || !navSliderThumb || !targetBtn) return;

  if (instant) {
    navSliderTrack.classList.add("is-no-anim");
  }

  const liEl = targetBtn.closest("li");
  const offsetX = liEl ? liEl.offsetLeft : targetBtn.offsetLeft;
  const width = targetBtn.offsetWidth;

  if (width > 0) {
    navSliderThumb.style.width = `${width}px`;
    navSliderThumb.style.setProperty("--thumb-x", `${offsetX}px`);
  }

  if (instant) {
    requestAnimationFrame(() => navSliderTrack.classList.remove("is-no-anim"));
  }
}

function positionMobileDroplet(targetBtn, instant = false) {
  if (!mobileDockTrack || !amWaterDroplet || !targetBtn) return;

  if (instant) {
    mobileDockTrack.classList.add("is-no-anim");
  }

  const offsetX = targetBtn.offsetLeft;
  const width = targetBtn.offsetWidth;

  if (width > 0) {
    amWaterDroplet.style.width = `${width}px`;
    amWaterDroplet.style.setProperty("--drop-x", `${offsetX}px`);
  }

  if (instant) {
    requestAnimationFrame(() => mobileDockTrack.classList.remove("is-no-anim"));
  }
}

const SECTION_TITLES = {
  inicio: "Carlos Delgado",
  portfolio: "Portafolio · Carlos Delgado",
  trayectoria: "Trayectoria · Carlos Delgado",
  herramientas: "Herramientas · Carlos Delgado",
  certificaciones: "Formación · Carlos Delgado"
};

const CANONICAL_ORIGIN = "https://carlosdelgadovisuals.github.io";
const canonicalLinkEl = document.getElementById("canonicalLink") || document.querySelector('link[rel="canonical"]');
const ogUrlMetaEl = document.getElementById("ogUrlMeta") || document.querySelector('meta[property="og:url"]');

function syncCanonicalMeta(routeOrSection, isProject = false) {
  let absUrl = `${CANONICAL_ORIGIN}/`;
  if (isProject && routeOrSection) {
    const catSlug = getProjectCategoryRoute(routeOrSection);
    const slug = routeOrSection.slug || `proyecto-${Number(routeOrSection.id || 0)}`;
    absUrl = `${CANONICAL_ORIGIN}/${catSlug}/${encodeURIComponent(slug)}`;
  } else {
    const key = routeOrSection && SECTION_TO_ROUTE[routeOrSection] !== undefined ? routeOrSection : "inicio";
    const seg = SECTION_TO_ROUTE[key];
    absUrl = seg ? `${CANONICAL_ORIGIN}/${seg}` : `${CANONICAL_ORIGIN}/`;
  }
  if (canonicalLinkEl && canonicalLinkEl.getAttribute("href") !== absUrl) {
    canonicalLinkEl.setAttribute("href", absUrl);
  }
  if (ogUrlMetaEl && ogUrlMetaEl.getAttribute("content") !== absUrl) {
    ogUrlMetaEl.setAttribute("content", absUrl);
  }
}

function syncDocumentTitleForSection(sectionId) {
  const key = sectionId && SECTION_TITLES[sectionId] ? sectionId : "inicio";
  const nextTitle = SECTION_TITLES[key];
  if (document.title !== nextTitle) {
    document.title = nextTitle;
  }
  syncCanonicalMeta(key, false);
}

function setActiveSection(sectionId, instant = false) {
  currentActiveSectionId = sectionId;
  if (typeof modal === "undefined" || !modal || modal.hidden) {
    lastKnownSectionId = sectionId || "inicio";
    syncDocumentTitleForSection(sectionId);
  }
  if (sectionId !== "portfolio") {
    activeSheetRailCat = null;
  }

  allNavTargets.forEach((el) => {
    if (el.classList.contains("sheet-row")) return;
    const isMatch = el.dataset.navTarget === sectionId;
    el.classList.toggle("is-active", isMatch);
    if (isMatch) {
      el.setAttribute("aria-current", "true");
    } else {
      el.removeAttribute("aria-current");
    }
  });

  syncBottomSheetActiveState(sectionId);

  const activeHeaderBtn = navSliderButtons.find(
    (btn) => btn.dataset.navTarget === sectionId
  );
  if (activeHeaderBtn) {
    positionNavSliderThumb(activeHeaderBtn, instant);
  }

  let mobileTargetKey = sectionId;
  if (sectionId === "herramientas" || sectionId === "certificaciones") {
    mobileTargetKey = "trayectoria";
  }
  const activeMobileBtn = mobileDockButtons.find(
    (btn) => btn.dataset.navTarget === mobileTargetKey
  );
  if (activeMobileBtn && ios27BottomSheet?.hidden) {
    positionMobileDroplet(activeMobileBtn, instant);
  }
}

function navigateToSection(sectionId, options = {}) {
  const { skipHistory = false, skipScroll = false } = options;
  if (sectionId !== "portfolio") {
    activeSheetRailCat = null;
  }
  lastKnownSectionId = sectionId || "inicio";
  setActiveSection(sectionId, false);
  syncDocumentTitleForSection(sectionId);
  closeBottomSheet(false, true);
  if (!skipHistory && window.history && typeof window.history.pushState === "function") {
    const targetUrl = getSectionRoutePath(sectionId);
    try {
      const currentComparable = IS_HTTP_ORIGIN
        ? `${window.location.pathname}${window.location.hash}`
        : window.location.hash || "#";
      if (currentComparable !== targetUrl) {
        window.history.pushState({ cdSection: sectionId }, "", targetUrl);
      }
    } catch (_) {
      // Ignore restricted history contexts
    }
  }

  if (skipScroll) return;

  isProgrammaticScroll = true;
  clearTimeout(programmaticScrollTimer);
  programmaticScrollTimer = setTimeout(() => {
    isProgrammaticScroll = false;
  }, 850);

  requestAnimationFrame(() => {
    if (sectionId === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      scrollToElementExact(document.getElementById(sectionId));
    }
  });
}

allNavTargets.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (navSliderTrack?.dataset.justDragged === "true") {
      navSliderTrack.dataset.justDragged = "false";
      e.preventDefault();
      return;
    }
    if (mobileDockTrack?.dataset.justDragged === "true") {
      mobileDockTrack.dataset.justDragged = "false";
      e.preventDefault();
      return;
    }
    e.preventDefault();
    navigateToSection(btn.dataset.navTarget);
  });
});

if (navSliderTrack && navSliderThumb && navSliderButtons.length) {
  let pointerDown = false;
  let hasDragged = false;
  let startX = 0;
  let initialThumbX = 0;

  const getNearestButton = (centerX) => {
    let bestBtn = navSliderButtons[0];
    let minDist = Infinity;
    const trackRect = navSliderTrack.getBoundingClientRect();
    navSliderButtons.forEach((btn) => {
      const r = btn.getBoundingClientRect();
      const btnCenter = r.left - trackRect.left + r.width / 2;
      const dist = Math.abs(centerX - btnCenter);
      if (dist < minDist) {
        minDist = dist;
        bestBtn = btn;
      }
    });
    return bestBtn;
  };

  navSliderTrack.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    pointerDown = true;
    hasDragged = false;
    startX = e.clientX;
    const currentTransform = getComputedStyle(navSliderThumb).getPropertyValue("--thumb-x");
    initialThumbX = parseFloat(currentTransform) || 4;
  });

  window.addEventListener("pointermove", (e) => {
    if (!pointerDown) return;
    const dx = e.clientX - startX;
    if (!hasDragged && Math.abs(dx) > 5) {
      hasDragged = true;
      navSliderTrack.classList.add("is-dragging");
      navSliderTrack.dataset.justDragged = "true";
    }
    if (!hasDragged) return;

    const trackWidth = navSliderTrack.clientWidth;
    const thumbWidth = navSliderThumb.offsetWidth;
    const maxOffset = Math.max(4, trackWidth - thumbWidth - 4);
    const clampedX = Math.min(maxOffset, Math.max(4, initialThumbX + dx));
    navSliderThumb.style.setProperty("--thumb-x", `${clampedX}px`);

    const nearest = getNearestButton(clampedX + thumbWidth / 2);
    navSliderButtons.forEach((b) =>
      b.classList.toggle("is-active", b === nearest)
    );
    navSliderThumb.style.width = `${nearest.offsetWidth}px`;
  });

  window.addEventListener("pointerup", () => {
    if (!pointerDown) return;
    pointerDown = false;
    if (hasDragged) {
      navSliderTrack.classList.remove("is-dragging");
      const currentX = parseFloat(navSliderThumb.style.getPropertyValue("--thumb-x")) || 4;
      const nearest = getNearestButton(currentX + navSliderThumb.offsetWidth / 2);
      navigateToSection(nearest.dataset.navTarget);
      setTimeout(() => {
        navSliderTrack.dataset.justDragged = "false";
      }, 60);
    }
  });

  window.addEventListener("pointercancel", () => {
    if (!pointerDown) return;
    pointerDown = false;
    hasDragged = false;
    navSliderTrack.classList.remove("is-dragging");
    navSliderTrack.dataset.justDragged = "false";
    const activeBtn = navSliderButtons.find((b) => b.dataset.navTarget === currentActiveSectionId);
    if (activeBtn) positionNavSliderThumb(activeBtn, false);
  });
}

if (mobileDockTrack && amWaterDroplet && mobileDockButtons.length) {
  let touchDragging = false;
  let hasScrubbed = false;
  let touchStartX = 0;
  let lastHoveredBtn = null;

  const getMobileTabAtClientX = (clientX) => {
    let bestBtn = mobileDockButtons[0];
    let minDist = Infinity;
    mobileDockButtons.forEach((btn) => {
      const r = btn.getBoundingClientRect();
      const center = r.left + r.width / 2;
      const dist = Math.abs(clientX - center);
      if (dist < minDist) {
        minDist = dist;
        bestBtn = btn;
      }
    });
    return bestBtn;
  };

  const updateDropletPositionFromClientX = (clientX) => {
    const trackRect = mobileDockTrack.getBoundingClientRect();
    const dropW = amWaterDroplet.offsetWidth;
    const minX = 6;
    const maxX = Math.max(minX, trackRect.width - dropW - 6);
    const rawX = clientX - trackRect.left - dropW / 2;
    const clampedX = Math.min(maxX, Math.max(minX, rawX));

    amWaterDroplet.style.setProperty("--drop-x", `${clampedX}px`);

    const hoveredBtn = getMobileTabAtClientX(clientX);
    if (hoveredBtn !== lastHoveredBtn) {
      lastHoveredBtn = hoveredBtn;
      if (navigator.vibrate) {
        try { navigator.vibrate(6); } catch {}
      }
    }
    mobileDockButtons.forEach((b) => {
      b.classList.toggle("is-hovered", b === hoveredBtn);
    });
  };

  mobileDockTrack.addEventListener("pointerdown", (e) => {
    touchDragging = true;
    hasScrubbed = false;
    touchStartX = e.clientX;
    lastHoveredBtn = getMobileTabAtClientX(e.clientX);
  });

  window.addEventListener("pointermove", (e) => {
    if (!touchDragging) return;
    if (!hasScrubbed && Math.abs(e.clientX - touchStartX) > 6) {
      hasScrubbed = true;
      mobileDockTrack.classList.add("is-scrubbing");
      mobileDockTrack.dataset.justDragged = "true";
    }
    if (!hasScrubbed) return;
    updateDropletPositionFromClientX(e.clientX);
  });

  window.addEventListener("pointerup", (e) => {
    if (!touchDragging) return;
    touchDragging = false;
    mobileDockButtons.forEach((b) => b.classList.remove("is-hovered"));

    if (hasScrubbed) {
      mobileDockTrack.classList.remove("is-scrubbing");
      const targetBtn = getMobileTabAtClientX(e.clientX);
      positionMobileDroplet(targetBtn, false);

      if (targetBtn.dataset.dockAction === "menu") {
        if (ios27BottomSheet.hidden) {
          openBottomSheet();
        } else {
          closeBottomSheet();
        }
      } else if (targetBtn.dataset.navTarget) {
        navigateToSection(targetBtn.dataset.navTarget);
      }

      setTimeout(() => {
        mobileDockTrack.dataset.justDragged = "false";
      }, 80);
    }
  });

  window.addEventListener("pointercancel", () => {
    if (!touchDragging) return;
    touchDragging = false;
    hasScrubbed = false;
    mobileDockTrack.classList.remove("is-scrubbing");
    mobileDockTrack.dataset.justDragged = "false";
    mobileDockButtons.forEach((b) => b.classList.remove("is-hovered"));
    const restoreTab =
      ios27BottomSheet && !ios27BottomSheet.hidden
        ? dockMenuBtn
        : mobileDockTrack.querySelector(".am-tab.is-active");
    if (restoreTab) positionMobileDroplet(restoreTab, false);
  });
}

window.addEventListener("resize", () => {
  const activeBtn = navSliderTrack?.querySelector(".nav-link.is-active");
  if (activeBtn) positionNavSliderThumb(activeBtn, true);

  const activeMobile = mobileDockTrack?.querySelector(".am-tab.is-active");
  if (activeMobile) positionMobileDroplet(activeMobile, true);

  if (!modal.hidden) {
    const activeSegBtn = modalSegTrack?.querySelector(".modal-seg-btn.is-active");
    if (activeSegBtn) positionModalSegThumb(activeSegBtn, true);
  }

  updateAllRailControls();
});

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    const activeBtn = navSliderTrack?.querySelector(".nav-link.is-active");
    if (activeBtn) positionNavSliderThumb(activeBtn, true);

    const activeMobile = mobileDockTrack?.querySelector(".am-tab.is-active");
    if (activeMobile) positionMobileDroplet(activeMobile, true);
  });
}

const siteHeader = document.querySelector(".site-header");
const SECTIONS_ORDER = ["inicio", "portfolio", "trayectoria", "herramientas", "certificaciones"];
let scrollTicking = false;

const cancelProgrammaticScroll = () => {
  if (!isProgrammaticScroll) return;
  isProgrammaticScroll = false;
  clearTimeout(programmaticScrollTimer);
};
window.addEventListener("wheel", cancelProgrammaticScroll, { passive: true });
window.addEventListener("touchstart", cancelProgrammaticScroll, { passive: true });
window.addEventListener("scrollend", cancelProgrammaticScroll, { passive: true });

window.addEventListener(
  "scroll",
  () => {
    const scrollY = window.scrollY;
    siteHeader?.classList.toggle("is-scrolled", scrollY > 18);

    if (isProgrammaticScroll || scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      scrollTicking = false;
      const currentScrollY = window.scrollY;
      if (currentScrollY < 140) {
        setActiveSection("inicio", false);
        return;
      }

      const nearBottom =
        window.innerHeight + currentScrollY >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection("certificaciones", false);
        return;
      }

      const triggerLine = window.innerHeight * 0.36;
      let current = "inicio";
      for (const secId of SECTIONS_ORDER) {
        if (secId === "inicio") continue;
        const el = document.getElementById(secId);
        if (el && el.getBoundingClientRect().top <= triggerLine) {
          current = secId;
        }
      }
      setActiveSection(current, false);
    });
  },
  { passive: true }
);

// ==========================================================================
// 4. RAIL ARROWS & DIRECT MEDIA PLAY TRIGGER WITH SPATIAL ORIGIN
// ==========================================================================
netflixRails.addEventListener("click", (e) => {
  const arrow = e.target.closest("[data-scroll-rail]");
  if (arrow) {
    const track = document.getElementById(arrow.dataset.scrollRail);
    if (track) {
      const rail = track.closest(".netflix-rail");
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (maxScroll <= 0) return;

      const prefersReduced =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Cancel any previous snap-suspension cleanup on this track
      if (typeof track._v79SnapCleanup === "function") {
        track._v79SnapCleanup();
      }

      const restoreSnapLater = (delayMs) => {
        let done = false;
        let timerId = 0;
        const restore = () => {
          if (done) return;
          done = true;
          clearTimeout(timerId);
          track.removeEventListener("scrollend", restore);
          track.style.scrollSnapType = "";
          track._v79SnapCleanup = null;
          updateRailControls(rail);
        };
        track._v79SnapCleanup = restore;
        track.addEventListener("scrollend", restore, { once: true });
        timerId = window.setTimeout(restore, delayMs);
      };

      const warmEdgeImages = (toEnd) => {
        const cards = track.querySelectorAll(".nf-card");
        const total = cards.length;
        const startIdx = toEnd ? Math.max(0, total - 4) : 0;
        const endIdx = toEnd ? total : Math.min(total, 4);
        for (let i = startIdx; i < endIdx; i++) {
          const img = cards[i].querySelector("img");
          if (img && img.loading === "lazy") img.loading = "eager";
        }
      };

      const jump = arrow.dataset.jump;
      track.style.scrollSnapType = "none";

      if (jump === "start" || jump === "end") {
        const toEnd = jump === "end";
        const target = toEnd ? maxScroll : 0;
        const dist = Math.abs(target - track.scrollLeft);
        warmEdgeImages(toEnd);

        if (dist > track.clientWidth * 1.6 || prefersReduced) {
          // Instant jump for long rails (e.g. 21 artículos) avoids multi-second snap storms & tile eviction
          if (track._v79JumpAnim) {
            track._v79JumpAnim.cancel();
            track._v79JumpAnim = null;
          }
          track.scrollTo({ left: target, behavior: "auto" });
          if (!prefersReduced && typeof track.animate === "function") {
            track._v79JumpAnim = track.animate(
              [{ opacity: 0.62 }, { opacity: 1 }],
              { duration: 190, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
            );
          }
          requestAnimationFrame(() => {
            track.style.scrollSnapType = "";
            track._v79SnapCleanup = null;
            updateRailControls(rail);
          });
        } else {
          track.scrollTo({ left: target, behavior: "smooth" });
          restoreSnapLater(520);
        }
      } else {
        const dir = Number(arrow.dataset.dir) || 1;
        const firstCard = track.querySelector(".nf-card");
        const gap = parseFloat(window.getComputedStyle(track).columnGap || window.getComputedStyle(track).gap) || 12;
        const cardStep = firstCard ? firstCard.offsetWidth + gap : track.clientWidth * 0.85;
        const visibleCount = Math.max(1, Math.floor((track.clientWidth + gap) / cardStep));
        const delta = dir * cardStep * visibleCount;
        const target = Math.max(0, Math.min(maxScroll, track.scrollLeft + delta));
        if (dir > 0 && target >= maxScroll - cardStep * 2) warmEdgeImages(true);
        if (dir < 0 && target <= cardStep * 2) warmEdgeImages(false);
        track.scrollTo({ left: target, behavior: prefersReduced ? "auto" : "smooth" });
        restoreSnapLater(prefersReduced ? 40 : 540);
      }
    }
    return;
  }

  const actionBtn = e.target.closest("[data-action]");
  const card = e.target.closest(".nf-card");
  if (card) {
    const initialTab = actionBtn?.dataset.action === "info" ? "info" : "media";
    openProjectModal(card.dataset.id, initialTab, card);
  }
});

netflixRails.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    if (e.target.closest("button, a")) return;
    const card = e.target.closest(".nf-card");
    if (card) {
      e.preventDefault();
      openProjectModal(card.dataset.id, "media", card);
    }
  }
});

// ==========================================================================
// 5. EXPANDABLE CAREER ACCORDIONS
// ==========================================================================
document.querySelectorAll(".career-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.closest(".career-item");
    const details = item?.querySelector(".career-details");
    if (!item || !details) return;

    const isExpanded = trigger.getAttribute("aria-expanded") === "true";
    trigger.setAttribute("aria-expanded", String(!isExpanded));
    item.classList.toggle("is-open", !isExpanded);
    details.setAttribute("aria-hidden", String(isExpanded));
  });
});

// ==========================================================================
// 6. APPLE LIQUID GLASS SPECULAR CAUSTIC TRACKING & SCROLL REVEAL (v55 Zero-Reflow)
// ==========================================================================
(function attachLiquidGlassSpecular() {
  const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canHover || reducedMotion) return;

  const glassElements = Array.from(document.querySelectorAll(".liquid-glass"));
  let rectCache = new WeakMap();
  const invalidateAll = () => {
    rectCache = new WeakMap();
  };
  window.addEventListener("scroll", invalidateAll, { passive: true, capture: true });
  window.addEventListener("resize", invalidateAll, { passive: true });

  glassElements.forEach((glassEl) => {
    let glassRaf = 0;
    let lastX = 0;
    let lastY = 0;
    glassEl.addEventListener(
      "pointerenter",
      () => {
        const r = glassEl.getBoundingClientRect();
        if (r.width && r.height) rectCache.set(glassEl, r);
      },
      { passive: true }
    );
    glassEl.addEventListener(
      "pointermove",
      (e) => {
        lastX = e.clientX;
        lastY = e.clientY;
        if (glassRaf) return;
        glassRaf = requestAnimationFrame(() => {
          glassRaf = 0;
          let rect = rectCache.get(glassEl);
          if (!rect) {
            rect = glassEl.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            rectCache.set(glassEl, rect);
          }
          const x = Math.max(0, Math.min(100, ((lastX - rect.left) / rect.width) * 100));
          const y = Math.max(0, Math.min(100, ((lastY - rect.top) / rect.height) * 100));
          glassEl.style.setProperty("--mx", `${x.toFixed(1)}%`);
          glassEl.style.setProperty("--my", `${y.toFixed(1)}%`);
        });
      },
      { passive: true }
    );
  });
})();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

document.querySelectorAll(".reveal-block").forEach((el) => revealObserver.observe(el));

// ==========================================================================
// 7. HEADER CONTACT ONE-CLICK EMAIL COPY + LIQUID GLASS TOAST
// ==========================================================================
const headerContactBtn = document.getElementById("headerContactBtn");
const glassToast = document.getElementById("glassToast");
let toastTimeout = null;

function showGlassToast(message, durationMs = 2800, options = {}) {
  if (!glassToast) return;
  const isError = Boolean(options.isError);
  glassToast.textContent = message;
  glassToast.classList.toggle("is-error", isError);
  glassToast.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    glassToast.hidden = true;
    glassToast.textContent = "";
    glassToast.classList.remove("is-error");
  }, durationMs);
}

async function copyTextSafe(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      // Fallback below
    }
  }
  const temp = document.createElement("textarea");
  temp.value = text;
  temp.setAttribute("readonly", "");
  temp.style.position = "fixed";
  temp.style.top = "-9999px";
  temp.style.opacity = "0";
  document.body.appendChild(temp);
  temp.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (_) {
    copied = false;
  } finally {
    document.body.removeChild(temp);
  }
  return copied;
}

async function copyTextWithToast(text, successMessage, errorMessage) {
  const copied = await copyTextSafe(text);
  if (copied) {
    showGlassToast(successMessage, 2800);
  } else {
    showGlassToast(
      errorMessage || "No se pudo copiar automáticamente.",
      3400,
      { isError: true }
    );
  }
  return copied;
}

function copyEmailWithToast(email = "carlosdelgadocanela@gmail.com") {
  return copyTextWithToast(
    email,
    `Correo copiado: ${email}`,
    `No se pudo copiar. Correo: ${email}`
  );
}

// Clean SPA routing (HTTP/HTTPS) with slug URLs and safe file:// hash fallback
const IS_HTTP_ORIGIN =
  window.location.protocol === "http:" || window.location.protocol === "https:";
const SECTION_TO_ROUTE = {
  inicio: "",
  portfolio: "portfolio",
  trayectoria: "trayectoria",
  herramientas: "herramientas",
  certificaciones: "formacion"
};
const ROUTE_TO_SECTION = {
  "": "inicio",
  inicio: "inicio",
  portfolio: "portfolio",
  trayectoria: "trayectoria",
  herramientas: "herramientas",
  formacion: "certificaciones",
  "formación": "certificaciones",
  certificaciones: "certificaciones"
};
const CATEGORY_TO_ROUTE = {
  edicion: "edicion",
  realizacion: "realizacion-tv",
  motion: "motion-graphics",
  vfx: "vfx",
  diseno: "diseno-grafico",
  sonido: "sonido-y-podcast",
  redaccion: "redaccion-digital"
};
const ROUTE_CATEGORIES_RE =
  "edicion|realizacion-tv|realizacion|motion-graphics|motion|vfx|diseno-grafico|diseno|sonido-y-podcast|sonido|redaccion-digital|redaccion";
const PATH_BASE_STRIP_RE = new RegExp(
  `/(inicio|portfolio|trayectoria|herramientas|formacion|formación|certificaciones|(?:proyecto|${ROUTE_CATEGORIES_RE})(?:/.*)?)/?$`,
  "i"
);
const PROJECT_PATH_ANY_RE = new RegExp(
  `/(?:proyecto|${ROUTE_CATEGORIES_RE})/[^/]+/?$`,
  "i"
);
const PROJECT_HASH_ANY_RE = new RegExp(
  `^#(?:proyecto|${ROUTE_CATEGORIES_RE})-([^/]+)$`,
  "i"
);
const PROJECT_REL_CAT_RE = new RegExp(
  `^(${ROUTE_CATEGORIES_RE})/([^/]+)$`,
  "i"
);

function computeAppBasePath() {
  if (!IS_HTTP_ORIGIN) return "/";
  let p = window.location.pathname || "/";
  try {
    p = decodeURIComponent(p);
  } catch (_) {}
  p = p.replace(PATH_BASE_STRIP_RE, "/");
  if (!p.endsWith("/")) {
    p = p.replace(/[^/]*$/, "");
  }
  return p || "/";
}

const APP_BASE_PATH = computeAppBasePath();

function slugifyProjectTitle(rawTitle, fallbackId) {
  const clean = stripEm(rawTitle || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[«»"'“”‘’¿?¡!·:;,()\[\]{}]/g, " ")
    .replace(/&/g, " y ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (!clean) return `proyecto-${fallbackId}`;
  if (clean.length <= 72) return clean;
  const trimmed = clean.slice(0, 72);
  const cut = trimmed.lastIndexOf("-");
  return (cut > 24 ? trimmed.slice(0, cut) : trimmed).replace(/-+$/g, "");
}

const PROJECT_BY_SLUG = new Map();
PROJECTS.forEach((p) => {
  let baseSlug = slugifyProjectTitle(p.shortTitle || p.title, p.id);
  if (PROJECT_BY_SLUG.has(baseSlug)) {
    baseSlug = `${baseSlug}-${p.id}`;
  }
  p.slug = baseSlug;
  PROJECT_BY_SLUG.set(baseSlug, p);
});

let lastKnownSectionId = "inicio";

function getSectionRoutePath(sectionId) {
  const route = SECTION_TO_ROUTE[sectionId];
  if (route === undefined) return APP_BASE_PATH;
  if (!IS_HTTP_ORIGIN) return sectionId === "inicio" ? "#" : `#${route || "inicio"}`;
  return route ? `${APP_BASE_PATH}${route}` : APP_BASE_PATH;
}

function getProjectCategoryRoute(project) {
  return CATEGORY_TO_ROUTE[project?.category] || "portfolio";
}

function getProjectRoutePath(project) {
  const slug = project?.slug || `proyecto-${Number(project?.id || 0)}`;
  const catSlug = getProjectCategoryRoute(project);
  if (!IS_HTTP_ORIGIN) return `#${catSlug}-${slug}`;
  return `${APP_BASE_PATH}${catSlug}/${encodeURIComponent(slug)}`;
}

function getProjectShareUrl(project) {
  if (!project) return window.location.href;
  if (IS_HTTP_ORIGIN && window.location.origin && window.location.origin !== "null") {
    return `${window.location.origin}${getProjectRoutePath(project)}`;
  }
  const catSlug = getProjectCategoryRoute(project);
  return `${window.location.href.split("#")[0]}#${catSlug}-${encodeURIComponent(project.slug || project.id)}`;
}

function copyProjectLinkWithToast(projectId) {
  const project = PROJECTS.find((p) => p.id === Number(projectId));
  if (!project) return Promise.resolve(false);
  const shareUrl = getProjectShareUrl(project);
  return copyTextWithToast(
    shareUrl,
    "Enlace del proyecto copiado",
    "No se pudo copiar el enlace del proyecto."
  );
}

function buildCopyLinkChipHtml(projectId) {
  const project = PROJECTS.find((p) => p.id === Number(projectId));
  if (!project) return "";
  const shareUrl = getProjectShareUrl(project);
  const shareText = `${stripEm(project.title)} · Carlos Delgado`;
  const encUrl = encodeURIComponent(shareUrl);
  const encText = encodeURIComponent(shareText);
  const waHref = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`;
  const liHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}`;
  const xHref = `https://x.com/intent/tweet?text=${encText}&url=${encUrl}`;
  const tgHref = `https://t.me/share/url?url=${encUrl}&text=${encText}`;
  const threadsHref = `https://www.threads.com/intent/post?text=${encText}&url=${encUrl}`;
  const redditHref = `https://www.reddit.com/submit?url=${encUrl}&title=${encText}`;

  return `
    <div class="share-dock-capsule" role="group" aria-label="Compartir proyecto">
      <button type="button" class="share-copy-btn" data-copy-project-link="${Number(project.id)}" aria-label="Copiar enlace" title="Copiar enlace">
        <svg class="icon-link" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
        <span class="share-copy-label">Copiar enlace</span>
      </button>
      <span class="share-divider" aria-hidden="true"></span>
      <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="share-icon-btn share-btn-wa" aria-label="Compartir en WhatsApp" title="WhatsApp">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.07c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.66.78 1.95.92.29.14.48.22.55.34.07.12.07.7-.17 1.38z"/></svg>
      </a>
      <a href="${liHref}" target="_blank" rel="noopener noreferrer" class="share-icon-btn share-btn-li" aria-label="Compartir en LinkedIn" title="LinkedIn">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.06 8.22C14.14 8.22 13.17 9.27 12.68 10.05V8.5H9.31C9.35 9.48 9.31 19.5 9.31 19.5H12.68V13.36C12.68 13.02 12.71 12.69 12.81 12.45C13.08 11.78 13.68 11.09 14.71 11.09C16.06 11.09 16.65 12.11 16.65 13.62V19.5H20.02L20.44 13.02Z"/></svg>
      </a>
      <a href="${xHref}" target="_blank" rel="noopener noreferrer" class="share-icon-btn share-btn-x" aria-label="Compartir en X" title="X">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
      </a>
      <a href="${tgHref}" target="_blank" rel="noopener noreferrer" class="share-icon-btn share-btn-tg" aria-label="Compartir en Telegram" title="Telegram">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.4 18.7 19.6c-.24 1.06-.87 1.32-1.76.82l-4.86-3.58-2.34 2.25c-.26.26-.48.48-.98.48l.35-4.96 9.02-8.15c.39-.35-.08-.54-.61-.2L6.36 13.3 1.56 11.8c-1.04-.33-1.06-1.04.22-1.54L20.5 3.04c.87-.32 1.63.2 1.4 1.36z"/></svg>
      </a>
      <a href="${threadsHref}" target="_blank" rel="noopener noreferrer" class="share-icon-btn share-btn-threads" aria-label="Compartir en Threads" title="Threads">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.94 11.12c-.1-.05-.21-.1-.31-.14-.18-3.36-2.01-5.28-5.08-5.3h-.05c-1.84 0-3.37.78-4.31 2.2l1.69 1.16c.7-1.06 1.81-1.29 2.62-1.29h.03c1.01.01 1.77.3 2.27.87.36.41.61.99.73 1.72-.9-.15-1.87-.2-2.91-.14-2.92.17-4.8 1.87-4.67 4.24.06 1.2.66 2.24 1.69 2.91.87.57 1.98.85 3.14.79 1.53-.08 2.73-.67 3.57-1.74.64-.81 1.04-1.86 1.22-3.17.73.44 1.27 1.02 1.57 1.72.51 1.19.54 3.14-1.06 4.74-1.4 1.4-3.09 2.01-5.64 2.03-2.83-.02-4.96-.93-6.35-2.69-1.3-1.66-1.97-4.05-2-7.11.03-3.06.7-5.45 2-7.11 1.39-1.76 3.52-2.67 6.35-2.69 2.85.02 5.02.93 6.45 2.71.7.87 1.23 1.97 1.58 3.25l1.98-.53c-.43-1.58-1.09-2.94-1.98-4.04C17.56 1.43 14.87.32 11.45.3h-.01C8.03.32 5.38 1.43 3.55 3.74 1.93 5.79 1.09 8.63 1.06 12v.02c.03 3.37.87 6.21 2.49 8.26 1.83 2.31 4.48 3.42 7.89 3.44h.01c3.09-.02 5.27-.83 7.07-2.63 2.34-2.34 2.27-5.27 1.5-7.07-.55-1.29-1.61-2.33-3.08-2.9zm-5.45 5.95c-1.28.07-2.61-.5-2.68-1.73-.05-.91.65-1.93 2.75-2.05.24-.01.48-.02.71-.02.76 0 1.48.07 2.13.21-.24 3.04-1.66 3.52-2.91 3.59z"/></svg>
      </a>
      <a href="${redditHref}" target="_blank" rel="noopener noreferrer" class="share-icon-btn share-btn-reddit" aria-label="Compartir en Reddit" title="Reddit">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path fill-rule="evenodd" d="M13.6 4.1a.8.8 0 0 1 .92-.52l3.8.85-.35 1.56-3.03-.68-1.26 3.55c1.54.15 2.97.57 4.16 1.2a2.2 2.2 0 1 1 1.66 3.81 4.9 4.9 0 0 1 .1.93c0 3.04-3.4 5.5-7.6 5.5s-7.6-2.46-7.6-5.5c0-.32.04-.63.11-.93A2.2 2.2 0 1 1 6.16 10.1a9.8 9.8 0 0 1 5.06-1.29l1.39-3.9.99-.81zM9.2 12.4a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm5.6 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zm-5.73 4.02a.68.68 0 0 0-.74 1.13c1.38.9 5.96.9 7.34 0a.68.68 0 0 0-.74-1.13c-1.05.68-4.81.68-5.86 0z"/>
          <circle cx="18.3" cy="5.7" r="1.75"/>
        </svg>
      </a>
    </div>
  `;
}

headerContactBtn?.addEventListener("click", () => {
  copyEmailWithToast(headerContactBtn.dataset.email || "carlosdelgadocanela@gmail.com");
});

const modalExternalLinksDelegateTarget = document.getElementById("modalExternalLinks");
modalExternalLinksDelegateTarget?.addEventListener("click", (e) => {
  const copyBtn = e.target.closest("[data-copy-project-link]");
  if (copyBtn) {
    e.preventDefault();
    e.stopPropagation();
    const projectId = Number(copyBtn.getAttribute("data-copy-project-link"));
    if (projectId) {
      copyProjectLinkWithToast(projectId).then((copied) => {
        if (!copied) return;
        const labelEl = copyBtn.querySelector(".share-copy-label");
        if (copyBtn._copiedTimer) clearTimeout(copyBtn._copiedTimer);
        copyBtn.classList.add("is-copied");
        if (labelEl) labelEl.textContent = "Copiado";
        copyBtn.setAttribute("aria-label", "Enlace copiado");
        copyBtn.setAttribute("title", "Enlace copiado");
        copyBtn._copiedTimer = setTimeout(() => {
          copyBtn.classList.remove("is-copied");
          if (labelEl) labelEl.textContent = "Copiar enlace";
          copyBtn.setAttribute("aria-label", "Copiar enlace");
          copyBtn.setAttribute("title", "Copiar enlace");
          copyBtn._copiedTimer = null;
        }, 1800);
      });
    }
    return;
  }
});

// ==========================================================================
// 8. UNIFIED THEATER MODAL WITH ZERO-LAG TAB STACK & iOS GESTURE DISMISS
// ==========================================================================
const modal = document.getElementById("projectModal");
const modalCard = document.getElementById("modalCard");
const modalDragHeader = document.getElementById("modalDragHeader");
const modalScrollArea = document.getElementById("modalScrollArea");
const modalViewsStage = document.getElementById("modalViewsStage");
const modalPlayerWrap = document.getElementById("modalPlayerWrap");
const spotifyEmbedHost = document.getElementById("spotifyEmbedHost");
const modalBodyWrap = document.getElementById("modalBodyWrap");
const modalContext = document.getElementById("modalContext");
const modalSegTrack = document.getElementById("modalSegTrack");
const modalSegThumb = document.getElementById("modalSegThumb");
const modalTabMedia = document.getElementById("modalTabMedia");
const modalTabMediaIcon = document.getElementById("modalTabMediaIcon");
const modalTabMediaLabel = document.getElementById("modalTabMediaLabel");
const modalTabInfo = document.getElementById("modalTabInfo");
const modalTabInfoLabel = document.getElementById("modalTabInfoLabel");
const modalMobileEyebrow = document.getElementById("modalMobileEyebrow");
const modalTitle = document.getElementById("modalTitle");
const modalRoleLine = document.getElementById("modalRoleLine");
const modalTechLabel = document.getElementById("modalTechLabel");
const modalTechTags = document.getElementById("modalTechTags");
const modalSummaryLabel = document.getElementById("modalSummaryLabel");
const modalSummary = document.getElementById("modalSummary");
const modalExternalLinks = document.getElementById("modalExternalLinks");
const modalRailNav = document.getElementById("modalRailNav");
const modalPrevBtn = document.getElementById("modalPrevBtn");
const modalNextBtn = document.getElementById("modalNextBtn");
const modalCounter = document.getElementById("modalCounter");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalTopLeft = document.getElementById("modalTopLeft");
const modalTopRight = document.getElementById("modalTopRight");
const modalMobileDock = document.getElementById("modalMobileDock");
const modalDockBar = document.getElementById("modalDockBar");
const mobileModalDockMQ = window.matchMedia("(max-width: 768px)");

function syncModalTabInfoLabel() {
  if (!modalTabInfoLabel) return;
  modalTabInfoLabel.textContent = mobileModalDockMQ.matches ? "Ficha" : "Ficha técnica";
}

function syncModalDockPlacement() {
  if (!modalTopLeft || !modalTopRight || !modalDragHeader || !modalMobileDock) return;
  const isMobile = mobileModalDockMQ.matches;

  if (isMobile && modalDockBar) {
    if (modalTopLeft.parentElement !== modalDragHeader) {
      modalDragHeader.prepend(modalTopLeft);
    }
    if (modalRailNav && (modalRailNav.parentElement !== modalDockBar || modalDockBar.firstElementChild !== modalRailNav)) {
      modalDockBar.prepend(modalRailNav);
    }
    if (modalSegTrack && modalSegTrack.parentElement !== modalDockBar) {
      modalDockBar.appendChild(modalSegTrack);
    }
    if (closeModalBtn && closeModalBtn.parentElement !== modalMobileDock) {
      modalMobileDock.appendChild(closeModalBtn);
    }
    modalDockBar.classList.toggle("has-rail-nav", Boolean(modalRailNav && !modalRailNav.hidden));
    modalMobileDock.classList.toggle("has-rail-nav", Boolean(modalRailNav && !modalRailNav.hidden));
  } else {
    if (modalTopLeft.parentElement !== modalDragHeader) {
      modalDragHeader.prepend(modalTopLeft);
    }
    if (modalSegTrack && modalSegTrack.parentElement !== modalDragHeader) {
      modalDragHeader.insertBefore(modalSegTrack, modalTopRight.parentElement === modalDragHeader ? modalTopRight : null);
    }
    if (modalTopRight.parentElement !== modalDragHeader) {
      modalDragHeader.appendChild(modalTopRight);
    }
    if (modalRailNav && modalRailNav.parentElement !== modalTopRight) {
      modalTopRight.prepend(modalRailNav);
    }
    if (closeModalBtn && closeModalBtn.parentElement !== modalTopRight) {
      modalTopRight.appendChild(closeModalBtn);
    }
    modalDockBar?.classList.remove("has-rail-nav");
    modalMobileDock.classList.remove("has-rail-nav");
  }

  syncModalTabInfoLabel();
}

function syncModalBadgeLabel(project) {
  if (!project) return;
  const catObj = CATEGORIES.find((c) => c.id === project.category);
  const fullLabel = catObj ? catObj.title : (project.contextPill || "");
  const shortLabel = catObj ? (catObj.shortTitle || catObj.title) : (project.contextPill || "");

  if (modalContext) {
    modalContext.textContent = mobileModalDockMQ.matches ? shortLabel : fullLabel;
  }
  if (modalMobileEyebrow) {
    modalMobileEyebrow.textContent = shortLabel;
    modalMobileEyebrow.hidden = !shortLabel;
  }
}

if (typeof mobileModalDockMQ.addEventListener === "function") {
  mobileModalDockMQ.addEventListener("change", () => {
    syncModalDockPlacement();
    if (currentModalProject) syncModalBadgeLabel(currentModalProject);
    if (currentModalProject && !modal.hidden) {
      positionModalSegThumb(currentModalTab === "media" ? modalTabMedia : modalTabInfo, true);
    }
  });
} else if (typeof mobileModalDockMQ.addListener === "function") {
  mobileModalDockMQ.addListener(() => {
    syncModalDockPlacement();
    if (currentModalProject) syncModalBadgeLabel(currentModalProject);
    if (currentModalProject && !modal.hidden) {
      positionModalSegThumb(currentModalTab === "media" ? modalTabMedia : modalTabInfo, true);
    }
  });
}

syncModalDockPlacement();

let currentModalProject = null;
let currentModalTab = "media";
let lastFocusedBeforeModal = null;
let isClosingModal = false;
let modalCloseTimer = null;

// Built-in Liquid Glass Fullscreen Media Lightbox
const mediaLightbox = document.getElementById("mediaLightbox");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxStage = document.getElementById("lightboxStage");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxZoomBtn = document.getElementById("lightboxZoomBtn");
const lightboxOpenOriginal = document.getElementById("lightboxOpenOriginal");
const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
let lastFocusedBeforeLightbox = null;
let lightboxCloseTimer = null;
let isClosingLightbox = false;

// Smart deduplicated concurrent asset preloader (max 4) with .decode() bitmap cache
const ASSET_PRELOAD_CONCURRENCY = 4;
const preloadedAssetUrls = new Set();
const decodedAssetCache = new Map();
const assetPreloadQueued = new Set();
const assetPreloadQueue = [];
let activeAssetPreloads = 0;

function runAssetPreloadTask(task) {
  const { url, shouldDecode } = task;
  if (!url || decodedAssetCache.has(url)) {
    activeAssetPreloads = Math.max(0, activeAssetPreloads - 1);
    pumpAssetPreloadQueue();
    return;
  }
  const img = new Image();
  img.decoding = "async";
  let settled = false;
  const finish = (ok) => {
    if (settled) return;
    settled = true;
    if (ok) {
      decodedAssetCache.set(url, img);
    } else {
      preloadedAssetUrls.delete(url);
    }
    activeAssetPreloads = Math.max(0, activeAssetPreloads - 1);
    pumpAssetPreloadQueue();
  };

  img.addEventListener(
    "load",
    () => {
      if (shouldDecode && typeof img.decode === "function") {
        img.decode().then(() => finish(true), () => finish(true));
      } else {
        finish(true);
      }
    },
    { once: true }
  );
  img.addEventListener("error", () => finish(false), { once: true });
  img.src = url;

  if (img.complete && img.naturalWidth > 0) {
    if (shouldDecode && typeof img.decode === "function") {
      img.decode().then(() => finish(true), () => finish(true));
    } else {
      finish(true);
    }
  } else if (shouldDecode && typeof img.decode === "function") {
    img.decode().then(() => finish(true), () => {});
  }
}

function pumpAssetPreloadQueue() {
  while (activeAssetPreloads < ASSET_PRELOAD_CONCURRENCY && assetPreloadQueue.length > 0) {
    const task = assetPreloadQueue.shift();
    assetPreloadQueued.delete(task.url);
    if (decodedAssetCache.has(task.url)) continue;
    activeAssetPreloads += 1;
    runAssetPreloadTask(task);
  }
}

function enqueueAssetPreload(urls, priority = false, shouldDecode = true) {
  if (!Array.isArray(urls) || urls.length === 0) return;
  const list = priority ? [...urls].reverse() : urls;
  list.forEach((url) => {
    if (!url || decodedAssetCache.has(url)) return;
    if (preloadedAssetUrls.has(url) || assetPreloadQueued.has(url)) return;
    preloadedAssetUrls.add(url);
    assetPreloadQueued.add(url);
    const task = { url, shouldDecode };
    if (priority) {
      assetPreloadQueue.unshift(task);
    } else {
      assetPreloadQueue.push(task);
    }
  });
  pumpAssetPreloadQueue();
}

function preloadAssetUrl(url, shouldDecode = true) {
  if (!url || decodedAssetCache.has(url) || preloadedAssetUrls.has(url) || assetPreloadQueued.has(url)) return;
  enqueueAssetPreload([url], false, shouldDecode);
}

/* v64: Caché y validación de miniaturas reales de YouTube (>120px) para evitar
   el placeholder gris de tres puntos (120x90) en el reproductor modal antes de reproducir */
const resolvedYtThumbCache = new Map();
const pendingYtThumbProbes = new Map();

function getYtThumbCandidates(ytId) {
  return [
    `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${ytId}/sddefault.jpg`,
    `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`,
    `https://i.ytimg.com/vi/${ytId}/mqdefault.jpg`
  ];
}

function getResolvedYtThumbSync(ytId) {
  if (!ytId) return "";
  const cached = resolvedYtThumbCache.get(ytId);
  if (cached) return cached;
  const domImg = document.querySelector(`.nf-thumb[data-yt-thumb-id="${ytId}"]`);
  if (domImg && domImg.complete && domImg.naturalWidth > 120) {
    const validSrc = domImg.currentSrc || domImg.src;
    if (validSrc) {
      resolvedYtThumbCache.set(ytId, validSrc);
      return validSrc;
    }
  }
  return "";
}

function probeBestYtThumb(ytId) {
  if (!ytId) return Promise.resolve("");
  const syncUrl = getResolvedYtThumbSync(ytId);
  if (syncUrl) return Promise.resolve(syncUrl);
  if (pendingYtThumbProbes.has(ytId)) return pendingYtThumbProbes.get(ytId);

  const candidates = getYtThumbCandidates(ytId);
  const promise = new Promise((resolve) => {
    let idx = 0;
    const tryNext = () => {
      if (idx >= candidates.length) {
        pendingYtThumbProbes.delete(ytId);
        resolve("");
        return;
      }
      const url = candidates[idx++];
      const testImg = new Image();
      testImg.decoding = "async";
      testImg.onload = () => {
        if (testImg.naturalWidth > 120) {
          resolvedYtThumbCache.set(ytId, url);
          preloadedAssetUrls.add(url);
          pendingYtThumbProbes.delete(ytId);
          resolve(url);
        } else {
          tryNext();
        }
      };
      testImg.onerror = tryNext;
      testImg.src = url;
    };
    tryNext();
  });

  pendingYtThumbProbes.set(ytId, promise);
  return promise;
}

function applyModalYtPoster(ytId) {
  if (!modalPlayerWrap || !ytId) return;
  const syncUrl = getResolvedYtThumbSync(ytId);
  if (syncUrl) {
    modalPlayerWrap.style.backgroundImage = `url("${syncUrl}")`;
    return;
  }
  /* Sin miniatura validada todavía: fondo oscuro limpio (cero tres puntos grises) */
  modalPlayerWrap.style.removeProperty("background-image");
  probeBestYtThumb(ytId).then((validUrl) => {
    if (!validUrl) return;
    if (currentModalProject && currentModalProject.mediaType === "video" && currentModalProject.youtubeId === ytId && !modal.hidden) {
      modalPlayerWrap.style.backgroundImage = `url("${validUrl}")`;
    }
  });
}

function preloadProjectAssets(project, shouldDecode = false) {
  if (!project) return;
  if (project.coverUrl) preloadAssetUrl(project.coverUrl, shouldDecode);
  if (project.recognitionImage) preloadAssetUrl(project.recognitionImage, shouldDecode);
  if (project.beforeImage) preloadAssetUrl(project.beforeImage, shouldDecode);
  if (project.afterImage) preloadAssetUrl(project.afterImage, shouldDecode);
  if (Array.isArray(project.pages)) {
    project.pages.forEach((pg) => { if (pg?.src) preloadAssetUrl(pg.src, shouldDecode); });
  }
  if (project.mediaType === "video" && project.youtubeId) {
    probeBestYtThumb(project.youtubeId);
  }
}

function preloadCriticalLocalAssets() {
  const articleUrls = PROJECTS.filter((p) => p.category === "redaccion")
    .map((proj) => proj.coverUrl || COVER_META[proj.id]?.cover)
    .filter(Boolean);
  const localUrls = [
    "assets/diseno/rb-magazine-p60.jpg",
    "assets/diseno/rb-magazine-p61.jpg",
    "assets/diseno/restauracion-antes.jpg",
    "assets/diseno/restauracion-despues.jpg",
    "assets/elekaese/dailos-reconocimiento.jpg",
    "assets/elekaese/dellafuente-reconocimiento.jpg"
  ];
  enqueueAssetPreload([...articleUrls, ...localUrls], false, true);
}

function openMediaLightbox(src, title = "Vista ampliada", alt = "") {
  if (!mediaLightbox || !lightboxImg || !src) return;
  clearTimeout(lightboxCloseTimer);
  isClosingLightbox = false;
  lastFocusedBeforeLightbox = document.activeElement;

  lightboxImg.src = src;
  lightboxImg.alt = alt || title;
  lightboxImg.classList.remove("is-zoomed");
  lightboxStage?.classList.remove("is-zoomed");
  lightboxStage && (lightboxStage.scrollTop = 0, lightboxStage.scrollLeft = 0);
  lightboxZoomBtn?.classList.remove("is-active");
  lightboxZoomBtn?.setAttribute("aria-pressed", "false");
  if (lightboxTitle) lightboxTitle.textContent = title || "Vista ampliada";
  if (lightboxOpenOriginal) lightboxOpenOriginal.href = src;

  mediaLightbox.classList.remove("is-closing");
  mediaLightbox.hidden = false;
  document.body.classList.add("has-lightbox-open");

  if (window.history && typeof window.history.pushState === "function") {
    try {
      const statePayload = {
        cdOverlay: "lightbox",
        parentOverlay: !modal.hidden ? "project" : null,
        projectId: currentModalProject ? Number(currentModalProject.id) : null
      };
      window.history.pushState(statePayload, "", window.location.hash || "#visor");
    } catch (_) {}
  }

  requestAnimationFrame(() => {
    lightboxCloseBtn?.focus({ preventScroll: true });
  });
}

function closeMediaLightbox(fromPopstate = false) {
  if (!mediaLightbox || mediaLightbox.hidden || isClosingLightbox) return;
  isClosingLightbox = true;
  mediaLightbox.classList.add("is-closing");
  document.body.classList.remove("has-lightbox-open");

  if (!fromPopstate && window.history?.state?.cdOverlay === "lightbox") {
    try {
      window.history.back();
    } catch (_) {}
  }

  lightboxCloseTimer = setTimeout(() => {
    mediaLightbox.hidden = true;
    mediaLightbox.classList.remove("is-closing");
    if (lightboxImg) {
      lightboxImg.classList.remove("is-zoomed");
      lightboxImg.src = "";
    }
    lightboxStage?.classList.remove("is-zoomed");
    lightboxZoomBtn?.classList.remove("is-active");
    isClosingLightbox = false;
    if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
      lastFocusedBeforeLightbox.focus({ preventScroll: true });
    }
  }, 190);
}

function toggleLightboxZoom() {
  if (!lightboxImg || !lightboxStage) return;
  const next = !lightboxImg.classList.contains("is-zoomed");
  lightboxImg.classList.toggle("is-zoomed", next);
  lightboxStage.classList.toggle("is-zoomed", next);
  lightboxZoomBtn?.classList.toggle("is-active", next);
  lightboxZoomBtn?.setAttribute("aria-pressed", String(next));
  if (!next) {
    lightboxStage.scrollTop = 0;
    lightboxStage.scrollLeft = 0;
  }
}

lightboxCloseBtn?.addEventListener("click", () => closeMediaLightbox());
lightboxZoomBtn?.addEventListener("click", toggleLightboxZoom);
lightboxImg?.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleLightboxZoom();
});
lightboxStage?.addEventListener("click", (e) => {
  if (e.target === lightboxStage) closeMediaLightbox();
});
mediaLightbox?.addEventListener("click", (e) => {
  if (e.target === mediaLightbox) closeMediaLightbox();
});

// Intercept clicks on lightbox-enabled image links (preserve Ctrl/Cmd/Shift/middle-click)
document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-lightbox-src]");
  if (!trigger) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (typeof e.button === "number" && e.button !== 0)) {
    return;
  }
  e.preventDefault();
  e.stopPropagation();
  openMediaLightbox(
    trigger.dataset.lightboxSrc,
    trigger.dataset.lightboxTitle || "Vista ampliada",
    trigger.dataset.lightboxAlt || ""
  );
});

function positionModalSegThumb(targetBtn, instant = false) {
  if (!modalSegTrack || !targetBtn) return;
  const activeTab = targetBtn === modalTabInfo ? "info" : "media";

  if (instant) {
    modalSegTrack.classList.add("is-no-anim");
  }

  modalSegTrack.setAttribute("data-active-tab", activeTab);

  if (instant) {
    requestAnimationFrame(() => modalSegTrack.classList.remove("is-no-anim"));
  }
}

function getModalRailPlaylist(project = currentModalProject) {
  if (!project) return [];
  return PROJECTS.filter((p) => p.category === project.category);
}

const spotifyEmbedCache = new Map();
const spotifyPlayedKeys = new Set();
let activeYtMessageHandler = null;
let activeYtFallbackTimer = null;
let activeYtPostLoadTimer = null;
let activeSpotifyFallbackTimer = null;
let modalStepDebounceTimer = null;
let pendingModalStepDelta = 0;
let lastModalStepTime = 0;
let modalPaneEnterRaf = 0;
let modalStepAnimRaf = 0;

window.addEventListener("message", (event) => {
  if (event.origin !== "https://open.spotify.com") return;
  let data = event.data;
  if (typeof data === "string") {
    try { data = JSON.parse(data); } catch { return; }
  }
  if (!data || typeof data !== "object") return;
  for (const [cacheKey, entry] of spotifyEmbedCache.entries()) {
    if (entry.iframe && entry.iframe.contentWindow === event.source) {
      if (data.type === "ready" || data.type === "playback_update") {
        entry.loaded = true;
        entry.iframe.classList.add("is-ready");
        entry.shell.classList.add("is-loaded");
        if (spotifyEmbedHost && !spotifyEmbedHost.hidden && entry.shell && !entry.shell.hidden) {
          spotifyEmbedHost.classList.remove("is-embed-loading");
        }
      }
      if (data.type === "playback_update" && data.payload && data.payload.isPaused === false) {
        spotifyPlayedKeys.add(cacheKey);
      }
      break;
    }
  }
});

function clearYtEmbedTimersAndListener() {
  if (activeYtFallbackTimer) {
    clearTimeout(activeYtFallbackTimer);
    activeYtFallbackTimer = null;
  }
  if (activeYtPostLoadTimer) {
    clearTimeout(activeYtPostLoadTimer);
    activeYtPostLoadTimer = null;
  }
  if (activeYtMessageHandler) {
    window.removeEventListener("message", activeYtMessageHandler);
    activeYtMessageHandler = null;
  }
}

function sendSpotifyPause(iframe) {
  if (!iframe || !iframe.contentWindow) return;
  try {
    iframe.contentWindow.postMessage({ command: "pause" }, "https://open.spotify.com");
  } catch {}
}

function hideSpotifyEmbedHost(pausePlaying = false) {
  if (activeSpotifyFallbackTimer) {
    clearTimeout(activeSpotifyFallbackTimer);
    activeSpotifyFallbackTimer = null;
  }
  if (!spotifyEmbedHost) return;
  if (pausePlaying) {
    spotifyEmbedCache.forEach((entry) => sendSpotifyPause(entry.iframe));
  }
  spotifyEmbedHost.hidden = true;
  spotifyEmbedHost.setAttribute("aria-hidden", "true");
  spotifyEmbedHost.inert = true;
  spotifyEmbedHost.classList.remove("is-embed-loading", "is-pane-enter");
}

function purgePlayedSpotifyEmbeds() {
  for (const cacheKey of Array.from(spotifyPlayedKeys)) {
    const entry = spotifyEmbedCache.get(cacheKey);
    if (entry) {
      sendSpotifyPause(entry.iframe);
      entry.shell.remove();
      spotifyEmbedCache.delete(cacheKey);
    }
    spotifyPlayedKeys.delete(cacheKey);
  }
}

function renderVideoEmbed(project) {
  clearYtEmbedTimersAndListener();
  hideSpotifyEmbedHost(true);
  const ytId = project.youtubeId;
  applyModalYtPoster(ytId);
  modalPlayerWrap.classList.add("is-embed-loading");
  const originParam =
    window.location.origin && window.location.origin !== "null"
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : "";
  modalPlayerWrap.innerHTML = `
    <iframe
      class="is-ready"
      src="https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1${originParam}"
      title="${escapeHtml(stripEm(project.title))}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      referrerpolicy="strict-origin-when-cross-origin"
      loading="eager"
      allowfullscreen
    ></iframe>
  `;
  const iframe = modalPlayerWrap.querySelector("iframe");
  if (!iframe) return;
  modalPlayerWrap.classList.remove("is-embed-loading");

  let revealed = false;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    clearYtEmbedTimersAndListener();
    iframe.classList.add("is-ready");
    modalPlayerWrap.classList.remove("is-embed-loading");
  };

  activeYtMessageHandler = (event) => {
    if (event.source !== iframe.contentWindow) return;
    if (
      event.origin !== "https://www.youtube-nocookie.com" &&
      event.origin !== "https://www.youtube.com"
    ) {
      return;
    }
    let msg = event.data;
    if (typeof msg === "string") {
      try { msg = JSON.parse(msg); } catch { return; }
    }
    if (!msg || typeof msg !== "object") return;
    if (msg.event === "onStateChange" && (msg.info === 1 || msg.info === 3)) {
      reveal();
    } else if (
      msg.event === "infoDelivery" &&
      msg.info &&
      (msg.info.playerState === 1 || msg.info.currentTime > 0)
    ) {
      reveal();
    }
  };
  window.addEventListener("message", activeYtMessageHandler);

  activeYtFallbackTimer = setTimeout(reveal, 2000);
  iframe.addEventListener(
    "load",
    () => {
      try {
        iframe.contentWindow?.postMessage(
          JSON.stringify({ event: "listening", id: 1, channel: "widget" }),
          "https://www.youtube-nocookie.com"
        );
      } catch {}
      if (!activeYtPostLoadTimer && !revealed) {
        activeYtPostLoadTimer = setTimeout(reveal, 650);
      }
    },
    { once: true }
  );
}

function renderSpotifyEpisodeEmbed(project) {
  clearYtEmbedTimersAndListener();
  if (activeSpotifyFallbackTimer) {
    clearTimeout(activeSpotifyFallbackTimer);
    activeSpotifyFallbackTimer = null;
  }

  modalPlayerWrap.innerHTML = "";
  modalPlayerWrap.style.removeProperty("background-image");
  modalPlayerWrap.classList.remove("is-embed-loading", "is-audio-embed", "is-article-embed", "is-design-embed", "is-pane-enter");
  modalPlayerWrap.hidden = true;
  modalPlayerWrap.setAttribute("aria-hidden", "true");
  modalPlayerWrap.inert = true;

  if (!spotifyEmbedHost) return;
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const cacheKey = `${project.id}:${isDark ? "dark" : "light"}`;

  spotifyEmbedCache.forEach((entry, key) => {
    const isTarget = key === cacheKey;
    entry.shell.hidden = !isTarget;
    if (!isTarget) sendSpotifyPause(entry.iframe);
  });

  spotifyEmbedHost.hidden = false;
  spotifyEmbedHost.setAttribute("aria-hidden", "false");
  spotifyEmbedHost.inert = false;

  const existing = spotifyEmbedCache.get(cacheKey);
  if (existing) {
    if (existing.loaded) {
      spotifyEmbedHost.classList.remove("is-embed-loading");
    } else {
      spotifyEmbedHost.classList.add("is-embed-loading");
    }
    return;
  }

  const episodeId = project.spotifyUrl?.split("/episode/")[1]?.split("?")[0] || "";
  const baseUrl = project.spotifyEmbedUrl || `https://open.spotify.com/embed/episode/${episodeId}?utm_source=generator`;
  const embedSrc = isDark && !baseUrl.includes("theme=") ? `${baseUrl}&theme=0` : baseUrl;
  const coverSrc = escapeHtml(project.coverUrl || project.fallbackCoverUrl || "assets/podcast/ep1.jpg");
  const safeTitle = escapeHtml(stripEm(project.title));
  const safeShortTitle = escapeHtml(stripEm(project.shortTitle || project.title));
  const safeDur = escapeHtml(project.durationLabel || "");
  const safeSpotifyUrl = escapeHtml(project.spotifyUrl || "https://open.spotify.com");

  const shell = document.createElement("div");
  shell.className = "spotify-embed-shell";
  shell.dataset.cacheKey = cacheKey;
  shell.innerHTML = `
    <div class="spotify-embed-placeholder" aria-hidden="false">
      <div class="spotify-placeholder-bg" style="background-image:url('${coverSrc}')"></div>
      <div class="spotify-placeholder-content">
        <img class="spotify-placeholder-cover" src="${coverSrc}" alt="${safeShortTitle}" decoding="async" />
        <div class="spotify-placeholder-meta">
          <span class="spotify-placeholder-eyebrow">RNE Audio · Llevas dos cafés de más</span>
          <strong class="spotify-placeholder-title">${safeTitle}</strong>
          <span class="spotify-placeholder-status">${safeDur ? `${safeDur} · ` : ""}Cargando reproductor de Spotify…</span>
          <a class="spotify-placeholder-cta" href="${safeSpotifyUrl}" target="_blank" rel="noopener noreferrer">Abrir en Spotify</a>
        </div>
      </div>
    </div>
    <iframe
      src="${embedSrc}"
      title="${safeTitle} · Spotify"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="eager"
    ></iframe>
  `;

  const iframe = shell.querySelector("iframe");
  const statusEl = shell.querySelector(".spotify-placeholder-status");
  const entry = { shell, iframe, loaded: false };
  spotifyEmbedCache.set(cacheKey, entry);
  spotifyEmbedHost.appendChild(shell);
  spotifyEmbedHost.classList.add("is-embed-loading");

  const finishLoadingUi = (didLoad) => {
    if (activeSpotifyFallbackTimer) {
      clearTimeout(activeSpotifyFallbackTimer);
      activeSpotifyFallbackTimer = null;
    }
    if (!spotifyEmbedHost.hidden && !shell.hidden) {
      spotifyEmbedHost.classList.remove("is-embed-loading");
    }
    if (didLoad) {
      entry.loaded = true;
      iframe?.classList.add("is-ready");
      shell.classList.add("is-loaded");
      shell.querySelector(".spotify-embed-placeholder")?.setAttribute("aria-hidden", "true");
    } else if (!entry.loaded && statusEl) {
      statusEl.textContent = `${safeDur ? `${safeDur} · ` : ""}Reproductor externo lento o bloqueado`;
    }
  };

  activeSpotifyFallbackTimer = setTimeout(() => {
    if (!entry.loaded) finishLoadingUi(false);
  }, 2000);

  if (iframe) {
    iframe.addEventListener(
      "load",
      () => {
        setTimeout(() => finishLoadingUi(true), 80);
      },
      { once: true }
    );
  }
}

const MODAL_PLAY_ICON_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
const MODAL_ARTICLE_ICON_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`;
const MODAL_DESIGN_ICON_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`;

function renderDesignPreview(project) {
  modalPlayerWrap.style.removeProperty("background-image");
  modalPlayerWrap.classList.remove("is-embed-loading");

  const metaLeft = escapeHtml(project.sourceOutlet || "");
  const metaFormat = escapeHtml(project.formatLabel || "");
  const metaDate = escapeHtml(project.dateFull || "");
  const metaPillText = [metaLeft, metaFormat].filter(Boolean).join(" · ");
  const hasMetaHtml = Boolean(metaPillText || metaDate);
  const metaBlockHtml = hasMetaHtml
    ? `<div class="design-viewer-meta">
            ${metaPillText ? `<span class="article-preview-show-pill">${metaPillText}</span>` : ""}
            ${metaDate ? `<span class="article-preview-meta-text">${metaDate}</span>` : ""}
          </div>`
    : "";

  if (project.designLayout === "compare") {
    const beforeLbl = escapeHtml(project.beforeLabel || "Antes");
    const afterLbl = escapeHtml(project.afterLabel || "Después");
    const beforeAlt = escapeHtml(project.beforeAlt || project.beforeLabel || "Antes");
    const afterAlt = escapeHtml(project.afterAlt || project.afterLabel || "Después");

    modalPlayerWrap.innerHTML = `
      <article class="design-viewer-card">
        <div class="design-viewer-header${hasMetaHtml ? "" : " is-meta-empty"}">
          ${metaBlockHtml}
        </div>
        <div class="design-viewer-copy">
          <h4 class="design-viewer-title">${formatInlineEm(project.title)}</h4>
          ${project.subtitle ? `<p class="design-viewer-subtitle">${formatInlineEm(project.subtitle)}</p>` : ""}
        </div>

        <div class="design-compare-wrap" data-no-modal-swipe>
          <div class="design-compare-stage" data-no-modal-swipe style="--split: 50%; --before-op: 1; --after-op: 1;">
            <div class="design-compare-viewport">
              <img
                class="design-compare-img design-compare-after"
                src="${escapeHtml(project.afterImage)}"
                alt="${afterAlt}"
                loading="eager"
                decoding="async"
                draggable="false"
              />
              <div class="design-compare-before-clip" aria-hidden="true">
                <img
                  class="design-compare-img design-compare-before"
                  src="${escapeHtml(project.beforeImage)}"
                  alt="${beforeAlt}"
                  loading="eager"
                  decoding="async"
                  draggable="false"
                />
              </div>
              <span class="design-compare-label is-before">${beforeLbl}</span>
              <span class="design-compare-label is-after">${afterLbl}</span>
            </div>
            <div class="design-compare-divider" aria-hidden="true">
              <span class="design-compare-handle">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m10 8-4 4 4 4"/><path d="m14 8 4 4-4 4"/></svg>
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value="50"
              step="1"
              class="design-compare-range"
              data-no-modal-swipe
              aria-label="Deslizar hacia la derecha para ver el antes y hacia la izquierda para ver el después"
            />
          </div>
          <p class="design-viewer-hint">Arrastra sobre la imagen o usa ← y → (derecha: antes · izquierda: después)</p>
        </div>
      </article>
    `;

    const stage = modalPlayerWrap.querySelector(".design-compare-stage");
    const range = modalPlayerWrap.querySelector(".design-compare-range");
    let dragRaf = 0;
    let draggingCompare = false;
    let cachedStageRect = null;
    let pendingSplit = 50;
    let activePointerId = null;

    // split = % de la foto ANTES visible desde la izquierda (100% = solo Antes, 0% = solo Después)
    const applySplitImmediate = (val) => {
      const clamped = Math.max(0, Math.min(100, Number(val)));
      const beforeOp = Math.max(0, Math.min(1, (clamped - 6) / 14));
      const afterOp = Math.max(0, Math.min(1, (94 - clamped) / 14));
      stage?.style.setProperty("--split", `${clamped.toFixed(2)}%`);
      stage?.style.setProperty("--before-op", beforeOp.toFixed(2));
      stage?.style.setProperty("--after-op", afterOp.toFixed(2));
      if (range && Math.abs(Number(range.value) - clamped) >= 0.5) {
        range.value = String(Math.round(clamped));
      }
    };

    const setSplit = (val) => {
      stage?.classList.remove("is-snapping");
      applySplitImmediate(val);
    };

    const splitFromClientX = (clientX) => {
      const rect = cachedStageRect || stage?.getBoundingClientRect();
      if (!rect || !rect.width) return pendingSplit;
      return Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    };

    const endCompareDrag = () => {
      if (!draggingCompare) return;
      draggingCompare = false;
      cachedStageRect = null;
      if (activePointerId !== null && stage?.hasPointerCapture?.(activePointerId)) {
        try { stage.releasePointerCapture(activePointerId); } catch {}
      }
      activePointerId = null;
      stage?.classList.remove("is-dragging-compare");
    };

    setSplit(50);

    stage?.addEventListener("pointerdown", (ev) => {
      if (ev.pointerType === "mouse" && ev.button !== 0) return;
      ev.stopPropagation();
      ev.preventDefault();
      draggingCompare = true;
      activePointerId = ev.pointerId;
      cachedStageRect = stage.getBoundingClientRect();
      stage.classList.remove("is-snapping");
      stage.classList.add("is-dragging-compare");
      try { stage.setPointerCapture(ev.pointerId); } catch {}
      pendingSplit = splitFromClientX(ev.clientX);
      applySplitImmediate(pendingSplit);
    });

    stage?.addEventListener("pointermove", (ev) => {
      if (!draggingCompare || (activePointerId !== null && ev.pointerId !== activePointerId)) return;
      ev.stopPropagation();
      pendingSplit = splitFromClientX(ev.clientX);
      if (!dragRaf) {
        dragRaf = requestAnimationFrame(() => {
          dragRaf = 0;
          applySplitImmediate(pendingSplit);
        });
      }
    });

    stage?.addEventListener("pointerup", (ev) => {
      if (draggingCompare) ev.stopPropagation();
      endCompareDrag();
    });
    stage?.addEventListener("pointercancel", endCompareDrag);
    stage?.addEventListener("lostpointercapture", endCompareDrag);

    ["touchstart", "touchmove"].forEach((evtName) => {
      stage?.addEventListener(evtName, (ev) => ev.stopPropagation(), { passive: true });
      range?.addEventListener(evtName, (ev) => ev.stopPropagation(), { passive: true });
    });

    range?.addEventListener("input", () => setSplit(range.value));
    range?.addEventListener("change", () => setSplit(range.value));
    return;
  }

  const pages = Array.isArray(project.pages) ? project.pages : [];
  const pagesHtml = pages
    .map(
      (pg, i) => `
        <a
          class="design-page-link"
          data-page-idx="${i}"
          data-lightbox-src="${escapeHtml(pg.src)}"
          data-lightbox-title="${escapeHtml(project.sourceOutlet || "Diseño editorial")} · ${escapeHtml(pg.label)}"
          data-lightbox-alt="${escapeHtml(pg.alt || pg.label)}"
          href="${escapeHtml(pg.src)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir ${escapeHtml(pg.label)} a tamaño completo"
        >
          <img
            class="design-page-img"
            src="${escapeHtml(pg.src)}"
            alt="${escapeHtml(pg.alt || pg.label)}"
            width="707"
            height="994"
            loading="eager"
            decoding="async"
          />
        </a>
      `
    )
    .join("");

  modalPlayerWrap.innerHTML = `
    <article class="design-viewer-card">
      <div class="design-viewer-header${hasMetaHtml ? "" : " is-meta-empty"}">
        ${metaBlockHtml}
      </div>
      <div class="design-viewer-copy">
        <h4 class="design-viewer-title">${formatInlineEm(project.title)}</h4>
        ${project.subtitle ? `<p class="design-viewer-subtitle">${formatInlineEm(project.subtitle)}</p>` : ""}
      </div>

      <div class="design-spread-grid is-spread" data-spread-grid>${pagesHtml}</div>
      <p class="design-viewer-hint">Pulsa cualquier página para abrirla a tamaño completo</p>
    </article>
  `;
}

function buildDesignExternalHtml(project) {
  const iconSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`;
  if (project.designLayout === "compare") {
    return `
      <a href="${escapeHtml(project.beforeImage)}" data-lightbox-src="${escapeHtml(project.beforeImage)}" data-lightbox-title="Restauración fotográfica · Original (antes)" data-lightbox-alt="${escapeHtml(project.beforeAlt || "Antes")}" aria-label="Abrir original (antes)" target="_blank" rel="noopener noreferrer" class="platform-chip">${iconSvg}<span>Original (antes)</span></a>
      <a href="${escapeHtml(project.afterImage)}" data-lightbox-src="${escapeHtml(project.afterImage)}" data-lightbox-title="Restauración fotográfica · Restaurada (después)" data-lightbox-alt="${escapeHtml(project.afterAlt || "Después")}" aria-label="Abrir restaurada (después)" target="_blank" rel="noopener noreferrer" class="platform-chip">${iconSvg}<span>Restaurada (después)</span></a>
    `;
  }
  const pages = Array.isArray(project.pages) ? project.pages : [];
  return pages.map((pg) => `<a href="${escapeHtml(pg.src)}" data-lightbox-src="${escapeHtml(pg.src)}" data-lightbox-title="${escapeHtml(project.sourceOutlet || "Diseño editorial")} · ${escapeHtml(pg.label)}" data-lightbox-alt="${escapeHtml(pg.alt || pg.label)}" aria-label="Abrir ${escapeHtml(pg.label)}" target="_blank" rel="noopener noreferrer" class="platform-chip">${iconSvg}<span>${escapeHtml(pg.label)}</span></a>`).join("");
}

function renderArticlePreview(project) {
  modalPlayerWrap.style.removeProperty("background-image");
  modalPlayerWrap.classList.remove("is-embed-loading");
  const isEmbedded = Array.isArray(project.blocks) && project.blocks.length > 0;
  const bylineLabel = project.byline === "Carlos Delgado"
    ? "Por Carlos Delgado"
    : `Firma: ${project.byline || "RNE Audio"}`;
  const outlet = project.sourceOutlet || "RNE Audio";

  if (isEmbedded) {
    const blocksHtml = project.blocks.map((blk) => {
      if (blk.type === "h5") return `<h5>${formatInlineEm(blk.text)}</h5>`;
      if (blk.type === "q") return `<p class="article-reader-qa-q">${formatInlineEm(blk.text)}</p>`;
      if (blk.type === "quote") return `<blockquote class="article-reader-pullquote">${formatInlineEm(blk.text)}</blockquote>`;
      return `<p>${formatInlineEm(blk.text)}</p>`;
    }).join("");

    const proofId = `recognition-proof-${project.id}`;
    const hasRecognitionProof = Boolean(project.recognitionImage);
    const recognitionHtml = project.recognitionNote
      ? hasRecognitionProof
        ? `<button type="button" class="article-reader-recognition is-interactive" data-scroll-proof="${proofId}">★ ${escapeHtml(project.recognitionNote)} <span class="article-reader-recognition-cta">· Ver captura ↓</span></button>`
        : `<div class="article-reader-recognition">★ ${escapeHtml(project.recognitionNote)}</div>`
      : "";

    const isContainHero = project.heroFit === "contain";
    const heroHtml = project.coverUrl
      ? `
          <figure class="article-reader-figure">
            <div class="article-reader-hero${isContainHero ? " is-contain" : ""}"${isContainHero ? ` style="--hero-blur-bg: url('${escapeHtml(project.coverUrl)}')"` : ""}>
              <img
                class="article-reader-hero-img"
                src="${escapeHtml(project.coverUrl)}"
                alt="${escapeHtml(stripEm(project.coverAlt || project.title))}"
                style="object-position: ${escapeHtml(project.coverPos || "50% 35%")};"
                decoding="async"
              />
            </div>
            ${project.photoCredit ? `<figcaption class="article-reader-credit">${escapeHtml(project.photoCredit)}</figcaption>` : ""}
          </figure>
        `
      : "";

    const recognitionProofHtml = hasRecognitionProof
      ? `
          <figure class="article-reader-proof" id="${proofId}">
            <div class="article-reader-proof-header">
              <span class="article-reader-proof-badge">★ Reconocimiento del artista</span>
              ${project.recognitionCaption ? `<figcaption class="article-reader-proof-caption">${escapeHtml(project.recognitionCaption)}</figcaption>` : ""}
            </div>
            <a class="article-reader-proof-link" data-lightbox-src="${escapeHtml(project.recognitionImage)}" data-lightbox-title="Reconocimiento del artista · ${escapeHtml(project.program || project.sourceOutlet || "ELEKAESE")}" data-lightbox-alt="${escapeHtml(stripEm(project.recognitionAlt || project.recognitionNote || project.title))}" href="${escapeHtml(project.recognitionImage)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir captura a tamaño completo: ${escapeHtml(stripEm(project.recognitionAlt || project.recognitionNote || project.title))}">
              <img
                class="article-reader-proof-img"
                src="${escapeHtml(project.recognitionImage)}"
                alt="${escapeHtml(stripEm(project.recognitionAlt || project.recognitionNote || project.title))}"
                loading="eager"
                decoding="async"
              />
            </a>
            <span class="article-reader-proof-hint">Pulsa la captura para verla a tamaño completo</span>
          </figure>
        `
      : "";

    const readerThemeClass = escapeHtml((COVER_META[project.id] && COVER_META[project.id].artTheme) || project.programTheme || "la-hora");
    modalPlayerWrap.innerHTML = `
      <article class="article-preview-card article-reader-card theme-${readerThemeClass}">
        <div class="article-preview-accent-bar" aria-hidden="true"></div>
        <div class="article-preview-inner">
          <div class="article-preview-meta">
            <span class="article-preview-show-pill">${escapeHtml(outlet)} · ${escapeHtml(project.formatLabel || "Artículo")}</span>
            <span class="article-preview-meta-text">${escapeHtml(project.dateFull || project.shortDate)} · ${escapeHtml(bylineLabel)}</span>
            ${project.readTime ? `<span class="article-reader-readtime">Lectura ${escapeHtml(project.readTime)}</span>` : ""}
          </div>
          <h4 class="article-preview-headline">${formatInlineEm(project.title)}</h4>
          ${project.subtitle ? `<p class="article-reader-subtitle">${formatInlineEm(project.subtitle)}</p>` : ""}
          ${recognitionHtml}
          ${heroHtml}
          <div class="article-reader-body">${blocksHtml}</div>
          ${recognitionProofHtml}
        </div>
      </article>
    `;

    const jumpBtn = modalPlayerWrap.querySelector("[data-scroll-proof]");
    if (jumpBtn) {
      if (project.recognitionImage) preloadAssetUrl(project.recognitionImage);
      jumpBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const targetId = jumpBtn.getAttribute("data-scroll-proof");
        const targetEl = targetId ? document.getElementById(targetId) : null;
        const scroller = modalScrollArea;
        if (!targetEl) return;

        if (scroller && scroller.scrollHeight > scroller.clientHeight + 2) {
          const scrollerRect = scroller.getBoundingClientRect();
          const targetRect = targetEl.getBoundingClientRect();
          const destTop = scroller.scrollTop + (targetRect.top - scrollerRect.top) - 18;
          const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          scroller.scrollTo({ top: Math.max(0, destTop), behavior: prefersReduced ? "auto" : "smooth" });
        } else {
          targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        targetEl.classList.remove("is-proof-highlight");
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            targetEl.classList.add("is-proof-highlight");
            setTimeout(() => targetEl.classList.remove("is-proof-highlight"), 1600);
          });
        });
      });
    }
    return;
  }

  const bullets = Array.isArray(project.highlights) ? project.highlights : [];
  const bulletsHtml = bullets.length
    ? `<ul class="article-preview-bullets">${bullets.map((b) => `<li>${formatInlineEm(b)}</li>`).join("")}</ul>`
    : "";

  const previewThemeClass = escapeHtml((COVER_META[project.id] && COVER_META[project.id].artTheme) || project.programTheme || "la-hora");
  modalPlayerWrap.innerHTML = `
    <article class="article-preview-card theme-${previewThemeClass}">
      <div class="article-preview-accent-bar" aria-hidden="true"></div>
      <div class="article-preview-inner">
        <div class="article-preview-meta">
          <span class="article-preview-show-pill">${escapeHtml(project.program || project.contextPill)}</span>
          <span class="article-preview-meta-text">${escapeHtml(outlet)} · ${escapeHtml(project.dateFull || project.shortDate)} · ${escapeHtml(bylineLabel)}</span>
        </div>
        <h4 class="article-preview-headline">${formatInlineEm(project.title)}</h4>
        ${bulletsHtml}
        ${project.excerpt ? `<p class="article-preview-excerpt">${formatInlineEm(project.excerpt)}</p>` : ""}
        <div class="article-preview-actions">
          <div class="modal-platforms-row is-article-links">
            ${buildArticleExternalHtml(project)}
          </div>
        </div>
      </div>
    </article>
  `;
}

function buildArticleExternalHtml(project) {
  return `
    <a href="${escapeHtml(project.rtveUrl)}" target="_blank" rel="noopener noreferrer" class="platform-chip" aria-label="Leer artículo en RNE Audio">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="#F5A717" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9 8h6M9 12h6M9 16h4" stroke="#111318" stroke-width="2" stroke-linecap="round" fill="none"/></svg>
      <span>Leer en RNE Audio</span>
    </a>
  `;
}

function buildAudioPlatformsHtml(project) {
  return `
    <div class="modal-platforms-group" aria-label="Escuchar este capítulo en plataformas">
      <span class="modal-platforms-label">Escuchar en</span>
      <div class="modal-platforms-row">
        <a href="${project.rtveUrl}" target="_blank" rel="noopener noreferrer" class="platform-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#F5A717" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8" fill="#111318"/></svg>
          <span>RNE Audio</span>
        </a>
        <a href="${project.spotifyUrl}" target="_blank" rel="noopener noreferrer" class="platform-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#1DB954" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
          <span>Spotify</span>
        </a>
        <a href="${project.appleUrl}" target="_blank" rel="noopener noreferrer" class="platform-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#9933CC" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.15-.65.34-1.45.54-2.25A7.8 7.8 0 0 1 12 4.2a7.8 7.8 0 0 1 2.62 15.04c.2.8.39 1.6.54 2.25A10 10 0 0 0 12 2zm0 5.2a4.8 4.8 0 0 0-1.95 9.18c.18-.57.4-1.15.65-1.67a2.8 2.8 0 1 1 2.6 0c.25.52.47 1.1.65 1.67A4.8 4.8 0 0 0 12 7.2zm0 3.3a1.5 1.5 0 0 0-.75 2.8l-.68 4.45h2.86l-.68-4.45A1.5 1.5 0 0 0 12 10.5z"/></svg>
          <span>Apple Podcasts</span>
        </a>
        <a href="${project.ivooxUrl}" target="_blank" rel="noopener noreferrer" class="platform-chip">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#FF6B00" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.5 10.5v5.5M9.5 7.5h.01M13 10.5l2 5.5 2-5.5" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
          <span>iVoox</span>
        </a>
      </div>
    </div>
  `;
}

function switchModalTab(tab, instant = false) {
  if (!currentModalProject) return;
  if (!instant) {
    modalPointerDownOnBackdrop = false;
    suppressBackdropClickUntil = Math.max(suppressBackdropClickUntil, performance.now() + 500);
  }
  const tabChanged = currentModalTab !== tab;
  currentModalTab = tab;
  const isMedia = tab === "media";

  modalTabMedia.classList.toggle("is-active", isMedia);
  modalTabMedia.setAttribute("aria-selected", String(isMedia));
  modalTabInfo.classList.toggle("is-active", !isMedia);
  modalTabInfo.setAttribute("aria-selected", String(!isMedia));

  positionModalSegThumb(isMedia ? modalTabMedia : modalTabInfo, instant);

  const isAudio = currentModalProject.mediaType === "audio";
  const showStandardPlayer = isMedia && !isAudio;
  const showSpotifyHost = isMedia && isAudio;

  modalPlayerWrap.hidden = !showStandardPlayer;
  modalPlayerWrap.setAttribute("aria-hidden", String(!showStandardPlayer));
  modalPlayerWrap.inert = !showStandardPlayer;

  if (spotifyEmbedHost) {
    spotifyEmbedHost.hidden = !showSpotifyHost;
    spotifyEmbedHost.setAttribute("aria-hidden", String(!showSpotifyHost));
    spotifyEmbedHost.inert = !showSpotifyHost;
    spotifyEmbedHost.classList.remove("is-pane-enter");
  }

  modalBodyWrap.hidden = isMedia;
  modalBodyWrap.setAttribute("aria-hidden", String(isMedia));
  modalBodyWrap.inert = isMedia;

  modalPlayerWrap.classList.remove("is-pane-enter");
  modalBodyWrap.classList.remove("is-pane-enter");

  if (!instant && tabChanged) {
    const activePane = isMedia
      ? (isAudio && spotifyEmbedHost ? spotifyEmbedHost : modalPlayerWrap)
      : modalBodyWrap;
    if (activePane) {
      cancelAnimationFrame(modalPaneEnterRaf);
      modalPaneEnterRaf = requestAnimationFrame(() => activePane.classList.add("is-pane-enter"));
    }
  }

  if (isMedia) {
    if (isAudio) {
      renderSpotifyEpisodeEmbed(currentModalProject);
    } else if (!modalPlayerWrap.innerHTML.trim()) {
      hideSpotifyEmbedHost(true);
      if (currentModalProject.mediaType === "article") {
        renderArticlePreview(currentModalProject);
      } else if (currentModalProject.mediaType === "design") {
        renderDesignPreview(currentModalProject);
      } else {
        renderVideoEmbed(currentModalProject);
      }
    } else if (currentModalProject.mediaType === "video") {
      const iframe = modalPlayerWrap.querySelector("iframe");
      sendYtPlayerCommand(iframe, "playVideo");
    }
  } else if (currentModalProject.mediaType === "video") {
    const iframe = modalPlayerWrap.querySelector("iframe");
    sendYtPlayerCommand(iframe, "pauseVideo");
  }

  if (modalViewsStage) modalViewsStage.style.transform = "";
  if (modalScrollArea) modalScrollArea.scrollTop = 0;
}

function setModalSpatialOrigin(triggerEl) {
  if (!modalCard) return;
  if (triggerEl && typeof triggerEl.getBoundingClientRect === "function") {
    const r = triggerEl.getBoundingClientRect();
    const cardCx = r.left + r.width / 2;
    const cardCy = r.top + r.height / 2;
    const viewCx = window.innerWidth / 2;
    const viewCy = window.innerHeight / 2;
    const dx = Math.max(-42, Math.min(42, (cardCx - viewCx) * 0.08));
    const dy = Math.max(-32, Math.min(32, (cardCy - viewCy) * 0.08));
    modalCard.style.setProperty("--origin-x", `${dx.toFixed(1)}px`);
    modalCard.style.setProperty("--origin-y", `${dy.toFixed(1)}px`);
    modalCard.style.setProperty("--origin-scale", "0.96");
  } else {
    modalCard.style.setProperty("--origin-x", "0px");
    modalCard.style.setProperty("--origin-y", "14px");
    modalCard.style.setProperty("--origin-scale", "0.96");
  }
}

function rubberBandOffset(offset, maxStretch = 160) {
  const abs = Math.abs(offset);
  const damped = (1 - 1 / (abs / maxStretch + 1)) * maxStretch * 0.45;
  return Math.sign(offset) * damped;
}

function resetModalGestureProps() {
  modal.style.removeProperty("--backdrop-opacity");
  if (!modalCard) return;
  modalCard.classList.remove("is-dragging", "is-returning");
  modalCard.style.removeProperty("--drag-x");
  modalCard.style.removeProperty("--drag-y");
  modalCard.style.removeProperty("--drag-rotate");
  modalCard.style.removeProperty("--drag-scale");
  modalCard.style.removeProperty("--close-x");
  modalCard.style.removeProperty("--close-y");
  modalCard.style.removeProperty("--close-rotate");
}

function syncHistoryOnOverlayOpen(overlayType, projectId = null, replace = false) {
  if (!window.history || typeof window.history.pushState !== "function") return;
  const project =
    overlayType === "project"
      ? PROJECTS.find((p) => p.id === Number(projectId))
      : null;
  const statePayload =
    overlayType === "project"
      ? {
          cdOverlay: "project",
          projectId: Number(projectId),
          slug: project?.slug || "",
          returnSection: lastKnownSectionId || "inicio"
        }
      : { cdOverlay: "sheet", returnSection: lastKnownSectionId || "inicio" };
  const targetUrl =
    overlayType === "project"
      ? project
        ? getProjectRoutePath(project)
        : `#portfolio-${Number(projectId)}`
      : IS_HTTP_ORIGIN
      ? `${window.location.pathname}${window.location.search}#menu`
      : "#menu";

  try {
    if (overlayType === "project" && project) {
      document.title = `${stripEm(project.title)} · Carlos Delgado`;
      syncCanonicalMeta(project, true);
    }
    if (replace || window.history.state?.cdOverlay === overlayType) {
      window.history.replaceState(statePayload, "", targetUrl);
    } else {
      window.history.pushState(statePayload, "", targetUrl);
    }
  } catch (_) {
    // Ignore restricted history contexts (e.g. file://)
  }
}

let suppressNextPopstateScroll = false;
let suppressPopstateScrollTimer = 0;

function syncHistoryOnOverlayClose(overlayType, fromPopstate = false) {
  const restoreSection =
    window.history.state?.returnSection || lastKnownSectionId || currentActiveSectionId || "inicio";
  if (overlayType === "project") {
    syncDocumentTitleForSection(restoreSection);
  }
  if (fromPopstate || !window.history) return;
  const fallbackUrl = getSectionRoutePath(restoreSection);
  if (window.history.state?.cdOverlay === overlayType) {
    try {
      suppressNextPopstateScroll = true;
      clearTimeout(suppressPopstateScrollTimer);
      suppressPopstateScrollTimer = setTimeout(() => {
        suppressNextPopstateScroll = false;
      }, 400);
      window.history.back();
    } catch (_) {
      suppressNextPopstateScroll = false;
      clearTimeout(suppressPopstateScrollTimer);
      try {
        window.history.replaceState(
          { cdSection: restoreSection },
          "",
          fallbackUrl
        );
      } catch (__) {}
    }
  } else if (
    (overlayType === "project" &&
      (PROJECT_HASH_ANY_RE.test(window.location.hash) ||
        PROJECT_PATH_ANY_RE.test(window.location.pathname))) ||
    (overlayType === "sheet" && window.location.hash === "#menu")
  ) {
    try {
      window.history.replaceState(
        { cdSection: lastKnownSectionId || "inicio" },
        "",
        fallbackUrl
      );
    } catch (_) {
      // Ignore restricted history contexts (e.g. file://)
    }
  }
}

function openProjectModal(projectId, initialTab = "media", triggerEl = null, options = {}) {
  const project = PROJECTS.find((p) => p.id === Number(projectId));
  if (!project) return;
  const { skipHistory = false } = options;

  clearTimeout(modalCloseTimer);
  isClosingModal = false;
  modalPointerDownOnBackdrop = false;
  suppressBackdropClickUntil = 0;
  preloadProjectAssets(project, true);
  modal.classList.remove("is-closing");
  modalCard?.classList.remove("is-closing");
  resetModalGestureProps();

  const wasClosed = modal.hidden;
  if (wasClosed) {
    lastFocusedBeforeModal = document.activeElement;
    setModalSpatialOrigin(triggerEl);
  }
  currentModalProject = project;


  const catObj = CATEGORIES.find((c) => c.id === project.category);
  syncModalDockPlacement();
  syncModalBadgeLabel(project);
  const isAudioProject = project.mediaType === "audio";
  const isArticleProject = project.mediaType === "article";
  const isDesignProject = project.mediaType === "design";
  modalTabMediaLabel.textContent = isArticleProject ? "Artículo" : isDesignProject ? "Diseño" : isAudioProject ? "Escuchar" : "Vídeo";
  if (modalTabMediaIcon) {
    modalTabMediaIcon.innerHTML = isArticleProject ? MODAL_ARTICLE_ICON_SVG : isDesignProject ? MODAL_DESIGN_ICON_SVG : MODAL_PLAY_ICON_SVG;
  }
  if (modalTechLabel) {
    modalTechLabel.textContent = isArticleProject ? "Etiquetas editoriales" : isDesignProject ? "Técnicas y herramientas" : "Herramientas y sistemas";
  }
  if (modalSummaryLabel) {
    modalSummaryLabel.textContent = isArticleProject ? "Labor editorial y contexto" : isDesignProject ? "Proceso y contexto" : "Descripción y responsabilidades";
  }
  modalTitle.innerHTML = formatInlineEm(project.title);
  modalRoleLine.innerHTML = formatInlineEm(project.subtitle);
  modalSummary.innerHTML = formatInlineEm(project.description);

  const toolsList = Array.isArray(project.tools) && project.tools.length
    ? project.tools
    : project.contextPill.split("·").map((t) => t.trim()).filter(Boolean);

  modalTechTags.innerHTML = toolsList
    .map((tool) => `<span class="modal-tech-tag">${formatInlineEm(tool)}</span>`)
    .join("");

  const railItems = getModalRailPlaylist(project);
  const idx = railItems.findIndex((p) => p.id === project.id);
  if (modalRailNav) {
    const hasMultipleInRail = railItems.length > 1;
    modalRailNav.hidden = !hasMultipleInRail;
    modalDockBar?.classList.toggle("has-rail-nav", hasMultipleInRail);
    modalMobileDock?.classList.toggle("has-rail-nav", hasMultipleInRail);
    if (hasMultipleInRail && idx !== -1) {
      const prevItem = railItems[(idx - 1 + railItems.length) % railItems.length];
      const nextItem = railItems[(idx + 1) % railItems.length];
      if (modalCounter) {
        modalCounter.textContent = `${idx + 1}/${railItems.length}`;
      }
      modalPrevBtn?.setAttribute(
        "aria-label",
        `Anterior en ${catObj?.title || "raíl"}: ${stripEm(prevItem.title)}`
      );
      modalNextBtn?.setAttribute(
        "aria-label",
        `Siguiente en ${catObj?.title || "raíl"}: ${stripEm(nextItem.title)}`
      );
    }
  }

  modal.hidden = false;
  document.body.classList.add("has-modal-open");
  modalPlayerWrap.classList.toggle("is-audio-embed", false);
  modalPlayerWrap.classList.toggle("is-article-embed", isArticleProject);
  modalPlayerWrap.classList.toggle("is-design-embed", isDesignProject);
  if (!isAudioProject) {
    hideSpotifyEmbedHost(true);
  }

  const copyLinkChipHtml = buildCopyLinkChipHtml(project.id);
  modalExternalLinks.hidden = false;
  if (isAudioProject) {
    modalExternalLinks.innerHTML = `
      <div class="modal-actions-bar">
        ${buildAudioPlatformsHtml(project)}
        ${copyLinkChipHtml}
      </div>
    `;
  } else if (isArticleProject) {
    if (Array.isArray(project.blocks) && project.blocks.length > 0) {
      modalExternalLinks.innerHTML = `
        <div class="modal-actions-bar">
          ${copyLinkChipHtml}
        </div>
      `;
    } else {
      modalExternalLinks.innerHTML = `
        <div class="modal-actions-bar">
          <div class="modal-platforms-row is-article-links">
            ${buildArticleExternalHtml(project)}
          </div>
          ${copyLinkChipHtml}
        </div>
      `;
    }
  } else if (isDesignProject) {
    modalExternalLinks.innerHTML = `
      <div class="modal-actions-bar">
        <div class="modal-platforms-row is-design-links">
          ${buildDesignExternalHtml(project)}
        </div>
        ${copyLinkChipHtml}
      </div>
    `;
  } else {
    modalExternalLinks.innerHTML = `
      <div class="modal-actions-bar">
        <div class="modal-platforms-row">
          <a href="https://www.youtube.com/watch?v=${project.youtubeId}" target="_blank" rel="noopener noreferrer" class="platform-chip" aria-label="Ver en YouTube">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#FF0000" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            <span>YouTube</span>
          </a>
        </div>
        ${copyLinkChipHtml}
      </div>
    `;
  }

  if (initialTab === "media") {
    if (isAudioProject) {
      renderSpotifyEpisodeEmbed(project);
    } else if (isArticleProject) {
      renderArticlePreview(project);
    } else if (isDesignProject) {
      renderDesignPreview(project);
    } else {
      renderVideoEmbed(project);
    }
  } else {
    clearYtEmbedTimersAndListener();
    hideSpotifyEmbedHost(true);
    modalPlayerWrap.classList.remove("is-embed-loading");
    modalPlayerWrap.innerHTML = "";
    if (project.mediaType === "video") {
      applyModalYtPoster(project.youtubeId);
    } else {
      modalPlayerWrap.style.removeProperty("background-image");
    }
  }

  if (!skipHistory) {
    syncHistoryOnOverlayOpen("project", project.id, !wasClosed);
  }

  switchModalTab(initialTab, wasClosed);
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    positionModalSegThumb(initialTab === "media" ? modalTabMedia : modalTabInfo, true);
    if (wasClosed) {
      closeModalBtn?.focus({ preventScroll: true });
    }
  });
}

function applyModalStep(delta) {
  if (!currentModalProject || modal.hidden || isClosingModal) return;
  const railItems = getModalRailPlaylist(currentModalProject);
  if (railItems.length <= 1) return;
  const idx = railItems.findIndex((p) => p.id === currentModalProject.id);
  if (idx === -1) return;
  const nextIdx = ((idx + delta) % railItems.length + railItems.length) % railItems.length;
  const nextProject = railItems[nextIdx];
  openProjectModal(nextProject.id, currentModalTab);

  const railCard = document.querySelector(`.nf-card[data-id="${nextProject.id}"]`);
  const track = railCard?.closest(".rail-track");
  if (railCard && track) {
    const left = railCard.offsetLeft - (track.clientWidth - railCard.offsetWidth) / 2;
    track.scrollTo({ left: Math.max(0, left), behavior: "auto" });
  }

  const nextPreloadIdx = (nextIdx + 1) % railItems.length;
  const prevPreloadIdx = (nextIdx - 1 + railItems.length) % railItems.length;
  preloadProjectAssets(railItems[nextPreloadIdx], true);
  if (prevPreloadIdx !== nextPreloadIdx) {
    preloadProjectAssets(railItems[prevPreloadIdx], true);
  }

  if (modalScrollArea) {
    const animClass = delta >= 0 ? "is-step-next" : "is-step-prev";
    modalScrollArea.classList.remove("is-step-next", "is-step-prev");
    cancelAnimationFrame(modalStepAnimRaf);
    modalStepAnimRaf = requestAnimationFrame(() => modalScrollArea.classList.add(animClass));
  }
}

let modalPointerDownOnBackdrop = false;
let suppressBackdropClickUntil = 0;

function bindInstant(el, handler) {
  if (!el) return;
  let handledPointerDown = false;
  el.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    handledPointerDown = true;
    modalPointerDownOnBackdrop = false;
    suppressBackdropClickUntil = performance.now() + 550;
    e.preventDefault();
    e.stopPropagation();
    handler(e);
  });
  el.addEventListener("pointercancel", () => {
    handledPointerDown = false;
  });
  el.addEventListener("click", (e) => {
    if (handledPointerDown && e.detail !== 0) {
      handledPointerDown = false;
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    handledPointerDown = false;
    modalPointerDownOnBackdrop = false;
    suppressBackdropClickUntil = performance.now() + 250;
    e.stopPropagation();
    handler(e);
  });
}

function stepModalProject(delta) {
  if (!currentModalProject || modal.hidden || isClosingModal) return;
  applyModalStep(delta);
}

bindInstant(modalTabMedia, () => switchModalTab("media"));
bindInstant(modalTabInfo, () => switchModalTab("info"));
bindInstant(modalPrevBtn, () => stepModalProject(-1));
bindInstant(modalNextBtn, () => stepModalProject(1));

function closeProjectModal(dismissVector = null, fromPopstate = false) {
  if (modal.hidden || isClosingModal) return;
  isClosingModal = true;

  clearTimeout(modalStepDebounceTimer);
  modalStepDebounceTimer = null;
  pendingModalStepDelta = 0;
  cancelAnimationFrame(modalPaneEnterRaf);
  cancelAnimationFrame(modalStepAnimRaf);
  clearTimeout(modalCloseTimer);
  clearYtEmbedTimersAndListener();

  if (currentModalProject?.mediaType === "audio") {
    spotifyEmbedCache.forEach((entry) => sendSpotifyPause(entry.iframe));
  }

  document.body.classList.remove("has-modal-open");
  syncHistoryOnOverlayClose("project", fromPopstate);
  syncDocumentTitleForSection(lastKnownSectionId || currentActiveSectionId || "inicio");

  modal.hidden = true;
  modal.classList.remove("is-closing");
  modalCard?.classList.remove("is-dragging", "is-returning", "is-closing");
  resetModalGestureProps();

  modalPlayerWrap.innerHTML = "";
  modalPlayerWrap.classList.remove("is-audio-embed", "is-article-embed", "is-design-embed", "is-embed-loading", "is-pane-enter");
  modalPlayerWrap.style.removeProperty("background-image");
  modalBodyWrap?.classList.remove("is-pane-enter");
  hideSpotifyEmbedHost(true);
  purgePlayedSpotifyEmbeds();
  currentModalProject = null;
  isClosingModal = false;
  document.body.style.overflow = "";

  if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
    lastFocusedBeforeModal.focus({ preventScroll: true });
  }
}

let ghostShieldEl = null;
let ghostShieldTimer = null;

function activateGhostClickShield(durationMs = 320) {
  if (!ghostShieldEl) {
    ghostShieldEl = document.createElement("div");
    ghostShieldEl.setAttribute("aria-hidden", "true");
    ghostShieldEl.style.cssText =
      "position:fixed;inset:0;z-index:99999;background:transparent;pointer-events:auto;touch-action:none;";
    document.body.appendChild(ghostShieldEl);
  }
  ghostShieldEl.hidden = false;
  clearTimeout(ghostShieldTimer);
  ghostShieldTimer = setTimeout(() => {
    if (ghostShieldEl) ghostShieldEl.hidden = true;
  }, durationMs);
}

closeModalBtn?.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  activateGhostClickShield(320);
  closeProjectModal();
});
modal.addEventListener(
  "pointerdown",
  (e) => {
    if (e.target === modal) {
      modalPointerDownOnBackdrop = true;
      suppressBackdropClickUntil = 0;
    } else {
      modalPointerDownOnBackdrop = false;
    }
  },
  true
);
modal.addEventListener(
  "pointercancel",
  () => {
    modalPointerDownOnBackdrop = false;
  },
  true
);
modal.addEventListener("click", (e) => {
  if (
    e.target === modal &&
    modalPointerDownOnBackdrop &&
    performance.now() >= suppressBackdropClickUntil
  ) {
    closeProjectModal();
  }
  modalPointerDownOnBackdrop = false;
});

// Interactive iOS & HyperOS Touch Gestures on Modal (Downward & Lateral Edge/Card Swipe with Elastic Physics)
if (modalCard) {
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartTime = 0;
  let currentDx = 0;
  let currentDy = 0;
  let gestureMode = null; // "down" | "lateral-dismiss" | "tab-switch" | null
  let gestureIgnored = false;
  let tabStageTransitionTimer = 0;
  let isEdgeOrigin = false;
  let isHeaderOrigin = false;
  let canPullDownBody = false;

  modalCard.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1 || isClosingModal) {
        gestureIgnored = true;
        gestureMode = null;
        return;
      }
      if (e.target.closest("button, a, input, textarea, select, [data-no-modal-swipe], .design-compare-stage, .design-compare-range, .design-snap-row")) {
        gestureIgnored = true;
        gestureMode = null;
        return;
      }
      gestureIgnored = false;
      clearTimeout(tabStageTransitionTimer);

      const t = e.touches[0];
      dragStartX = t.clientX;
      dragStartY = t.clientY;
      dragStartTime = performance.now();
      currentDx = 0;
      currentDy = 0;
      gestureMode = null;

      const vw = window.innerWidth;
      isEdgeOrigin = dragStartX <= 36 || dragStartX >= vw - 36;
      isHeaderOrigin = Boolean(
        e.target.closest("#modalDragHeader, .modal-grabber-mobile")
      );
      const hasScrolledAncestor = (node) => {
        let el = node instanceof Element ? node : null;
        while (el && el !== modalCard) {
          const style = window.getComputedStyle(el);
          const canScrollY = /(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight + 2;
          if (canScrollY && el.scrollTop > 1) return true;
          el = el.parentElement;
        }
        return false;
      };
      canPullDownBody = isHeaderOrigin || (!hasScrolledAncestor(e.target) && (!modalScrollArea || modalScrollArea.scrollTop <= 1));

      modalCard.classList.remove("is-returning");
    },
    { passive: true }
  );

  modalCard.addEventListener(
    "touchmove",
    (e) => {
      if (gestureIgnored || e.touches.length !== 1 || isClosingModal) return;
      const t = e.touches[0];
      const rawDx = t.clientX - dragStartX;
      const rawDy = t.clientY - dragStartY;
      const absDx = Math.abs(rawDx);
      const absDy = Math.abs(rawDy);

      if (!gestureMode) {
        if (absDx < 8 && absDy < 8) return;

        if (absDx > absDy * 1.15) {
          if (isEdgeOrigin || isHeaderOrigin) {
            gestureMode = "lateral-dismiss";
          } else {
            gestureMode = "tab-switch";
          }
        } else if (isHeaderOrigin || (rawDy > 0 && canPullDownBody)) {
          gestureMode = "down";
        } else {
          gestureMode = "scroll";
        }
      }

      if (gestureMode === "scroll") return;

      if (gestureMode === "down") {
        currentDy = rawDy < 0 ? rubberBandOffset(rawDy, 140) : rawDy;
        currentDx = rawDx * 0.14;
        const progress = Math.min(1, Math.max(0, currentDy / 280));
        const scale = 1 - progress * 0.06;
        const backdropOpacity = 1 - progress * 0.48;

        modalCard.classList.add("is-dragging");
        modalCard.style.setProperty("--drag-x", `${currentDx.toFixed(1)}px`);
        modalCard.style.setProperty("--drag-y", `${currentDy.toFixed(1)}px`);
        modalCard.style.setProperty("--drag-rotate", "0deg");
        modalCard.style.setProperty("--drag-scale", scale.toFixed(4));
        modal.style.setProperty("--backdrop-opacity", backdropOpacity.toFixed(3));
      } else if (gestureMode === "lateral-dismiss") {
        // Elastic damping if swiping outward off the near edge
        const nearLeft = dragStartX <= 36 && rawDx < 0;
        const nearRight = dragStartX >= window.innerWidth - 36 && rawDx > 0;
        currentDx = nearLeft || nearRight ? rubberBandOffset(rawDx, 120) : rawDx;
        currentDy = rawDy * 0.18;

        const progress = Math.min(1, Math.abs(currentDx) / 260);
        const scale = 1 - progress * 0.055;
        const rotate = (currentDx / 280) * 3.2;
        const backdropOpacity = 1 - progress * 0.5;

        modalCard.classList.add("is-dragging");
        modalCard.style.setProperty("--drag-x", `${currentDx.toFixed(1)}px`);
        modalCard.style.setProperty("--drag-y", `${currentDy.toFixed(1)}px`);
        modalCard.style.setProperty("--drag-rotate", `${rotate.toFixed(2)}deg`);
        modalCard.style.setProperty("--drag-scale", scale.toFixed(4));
        modal.style.setProperty("--backdrop-opacity", backdropOpacity.toFixed(3));
      } else if (gestureMode === "tab-switch") {
        // Subtle elastic feedback on active pane while sliding between Vídeo & Ficha técnica
        const isAtLeftEdge = currentModalTab === "media" && rawDx > 0;
        const isAtRightEdge = currentModalTab === "info" && rawDx < 0;
        currentDx = isAtLeftEdge || isAtRightEdge ? rubberBandOffset(rawDx, 90) : rawDx * 0.35;
        if (modalViewsStage) {
          modalViewsStage.style.transform = `translate3d(${currentDx.toFixed(1)}px, 0, 0)`;
        }
      }
    },
    { passive: true }
  );

  const finishModalGesture = () => {
    if (gestureIgnored) {
      gestureIgnored = false;
      gestureMode = null;
      return;
    }
    if (!gestureMode || gestureMode === "scroll") {
      gestureMode = null;
      return;
    }

    const mode = gestureMode;
    gestureMode = null;
    const elapsed = Math.max(16, performance.now() - dragStartTime);
    const velocityX = currentDx / elapsed;
    const velocityY = currentDy / elapsed;

    modalCard.classList.remove("is-dragging");

    if (mode === "down") {
      if (currentDy > 72 || velocityY > 0.36) {
        closeProjectModal({ x: currentDx * 0.5, y: 110, rotate: 0 });
        return;
      }
    } else if (mode === "lateral-dismiss") {
      if (Math.abs(currentDx) > 76 || Math.abs(velocityX) > 0.38) {
        const dir = currentDx >= 0 ? 1 : -1;
        closeProjectModal({ x: dir * 160, y: currentDy * 0.4, rotate: dir * 4.5 });
        return;
      }
    } else if (mode === "tab-switch") {
      if (modalViewsStage) {
        modalViewsStage.style.transition = "transform 0.26s var(--spring-snappy)";
        modalViewsStage.style.transform = "";
        clearTimeout(tabStageTransitionTimer);
        tabStageTransitionTimer = setTimeout(() => {
          modalViewsStage.style.transition = "";
        }, 270);
      }
      if (currentDx < -24 || velocityX < -0.26) {
        if (currentModalTab === "media") switchModalTab("info");
      } else if (currentDx > 24 || velocityX > 0.26) {
        if (currentModalTab === "info") switchModalTab("media");
      }
      currentDx = 0;
      currentDy = 0;
      return;
    }

    // Spring back elastically if dismiss threshold was not met
    modalCard.classList.add("is-returning");
    modalCard.style.removeProperty("--drag-x");
    modalCard.style.removeProperty("--drag-y");
    modalCard.style.removeProperty("--drag-rotate");
    modalCard.style.removeProperty("--drag-scale");
    modal.style.removeProperty("--backdrop-opacity");
    setTimeout(() => {
      modalCard.classList.remove("is-returning");
    }, 350);
  };

  modalCard.addEventListener("touchend", finishModalGesture, { passive: true });
  modalCard.addEventListener("touchcancel", finishModalGesture, { passive: true });
}

// ==========================================================================
// 9. MOBILE APPLE MUSIC DOCK, iOS 27 SHEET & THEME SWITCHER
// ==========================================================================
const dockMenuBtn = document.getElementById("dockMenuBtn");
const ios27BottomSheet = document.getElementById("ios27BottomSheet");
const ios27SheetBackdrop = document.getElementById("ios27SheetBackdrop");

function openBottomSheet(skipHistory = false) {
  if (!ios27BottomSheet || !ios27SheetBackdrop) return;
  ios27BottomSheet.classList.remove("is-dragging", "is-returning");
  ios27BottomSheet.style.removeProperty("--sheet-drag-x");
  ios27BottomSheet.style.removeProperty("--sheet-drag-y");
  ios27BottomSheet.style.removeProperty("--sheet-drag-scale");
  ios27BottomSheet.hidden = false;
  ios27SheetBackdrop.hidden = false;
  document.body.classList.add("has-sheet-open");
  syncBottomSheetActiveState(currentActiveSectionId);
  dockMenuBtn?.setAttribute("aria-expanded", "true");
  if (dockMenuBtn) positionMobileDroplet(dockMenuBtn, false);
  if (!skipHistory) {
    syncHistoryOnOverlayOpen("sheet");
  }
}

function closeBottomSheet(fromPopstate = false, skipHistoryBack = false) {
  if (!ios27BottomSheet || !ios27SheetBackdrop || ios27BottomSheet.hidden) return;
  ios27BottomSheet.classList.remove("is-dragging", "is-returning");
  ios27BottomSheet.style.removeProperty("--sheet-drag-x");
  ios27BottomSheet.style.removeProperty("--sheet-drag-y");
  ios27BottomSheet.style.removeProperty("--sheet-drag-scale");
  ios27BottomSheet.hidden = true;
  ios27SheetBackdrop.hidden = true;
  document.body.classList.remove("has-sheet-open");
  dockMenuBtn?.setAttribute("aria-expanded", "false");
  const activeMobile = mobileDockTrack?.querySelector(".am-tab.is-active");
  if (activeMobile) positionMobileDroplet(activeMobile, false);
  if (skipHistoryBack) {
    if (window.history?.state?.cdOverlay === "sheet") {
      try {
        window.history.replaceState({ cdSection: lastKnownSectionId || "inicio" }, "", getSectionRoutePath(lastKnownSectionId || "inicio"));
      } catch (_) {}
    }
  } else {
    syncHistoryOnOverlayClose("sheet", fromPopstate);
  }
}

// Dismiss touch tooltip on broadcast hardware pills when tapping outside
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest(".hw-pill") && document.activeElement?.classList?.contains("hw-pill")) {
    document.activeElement.blur();
  }
});

// v58: Consola broadcast #hwReadout instantánea con transición sutil y teclado
(() => {
  const pills = Array.from(document.querySelectorAll(".hardware-pills .hw-pill"));
  const readoutEl = document.getElementById("hwReadout");
  const nameEl = document.getElementById("hwReadoutName");
  const descEl = document.getElementById("hwReadoutDesc");
  if (!pills.length || !readoutEl || !nameEl || !descEl) return;

  let activeIdx = Math.max(0, pills.findIndex((p) => p.classList.contains("is-active")));

  const activate = (pill, animate = true) => {
    const nextIdx = pills.indexOf(pill);
    if (nextIdx === -1) return;
    const changed = nextIdx !== activeIdx;
    activeIdx = nextIdx;

    pills.forEach((p, i) => {
      const isCurrent = i === nextIdx;
      p.classList.toggle("is-active", isCurrent);
      p.setAttribute("aria-selected", isCurrent ? "true" : "false");
    });

    nameEl.textContent = pill.textContent.trim();
    descEl.innerHTML = formatInlineEm(pill.dataset.desc || pill.dataset.tooltip || "");

    if (animate && changed) {
      readoutEl.classList.remove("is-swapping");
      void readoutEl.offsetWidth;
      readoutEl.classList.add("is-swapping");
    }
  };

  activate(pills[activeIdx], false);

  pills.forEach((pill, idx) => {
    pill.addEventListener("pointerenter", () => activate(pill), { passive: true });
    pill.addEventListener("focus", () => activate(pill));
    pill.addEventListener("click", () => activate(pill));
    pill.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        const next = pills[(idx + 1) % pills.length];
        next.focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = pills[(idx - 1 + pills.length) % pills.length];
        prev.focus();
      }
    });
  });
})();

// Interactive iOS & HyperOS Touch Swipe-to-Dismiss (Downward & Lateral) on Bottom Sheet
if (ios27BottomSheet) {
  let sheetStartX = 0;
  let sheetStartY = 0;
  let sheetStartTime = 0;
  let sheetDx = 0;
  let sheetDy = 0;
  let sheetAxis = null; // "down" | "lateral" | null

  ios27BottomSheet.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      sheetStartX = e.touches[0].clientX;
      sheetStartY = e.touches[0].clientY;
      sheetStartTime = performance.now();
      sheetDx = 0;
      sheetDy = 0;
      sheetAxis = null;
      ios27BottomSheet.classList.remove("is-returning");
    },
    { passive: true }
  );

  ios27BottomSheet.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length !== 1) return;
      const rawDx = e.touches[0].clientX - sheetStartX;
      const rawDy = e.touches[0].clientY - sheetStartY;

      if (!sheetAxis) {
        if (Math.abs(rawDx) < 8 && Math.abs(rawDy) < 8) return;
        sheetAxis = Math.abs(rawDx) > Math.abs(rawDy) * 1.2 ? "lateral" : "down";
      }

      if (sheetAxis === "down") {
        sheetDy = rawDy < 0 ? rubberBandOffset(rawDy, 110) : rawDy;
        sheetDx = rawDx * 0.12;
      } else {
        sheetDx = rawDx;
        sheetDy = rawDy * 0.15;
      }

      const dist = sheetAxis === "down" ? Math.max(0, sheetDy) : Math.abs(sheetDx);
      const scale = 1 - Math.min(1, dist / 280) * 0.045;

      ios27BottomSheet.classList.add("is-dragging");
      ios27BottomSheet.style.setProperty("--sheet-drag-x", `${sheetDx.toFixed(1)}px`);
      ios27BottomSheet.style.setProperty("--sheet-drag-y", `${sheetDy.toFixed(1)}px`);
      ios27BottomSheet.style.setProperty("--sheet-drag-scale", scale.toFixed(4));
    },
    { passive: true }
  );

  const finishSheetDrag = () => {
    if (!sheetAxis) return;
    const axis = sheetAxis;
    sheetAxis = null;
    const elapsed = Math.max(16, performance.now() - sheetStartTime);
    const velocityX = sheetDx / elapsed;
    const velocityY = sheetDy / elapsed;

    ios27BottomSheet.classList.remove("is-dragging");
    const shouldDismiss =
      axis === "down"
        ? sheetDy > 78 || velocityY > 0.48
        : Math.abs(sheetDx) > 95 || Math.abs(velocityX) > 0.48;

    if (shouldDismiss) {
      closeBottomSheet();
    } else {
      ios27BottomSheet.classList.add("is-returning");
      ios27BottomSheet.style.removeProperty("--sheet-drag-x");
      ios27BottomSheet.style.removeProperty("--sheet-drag-y");
      ios27BottomSheet.style.removeProperty("--sheet-drag-scale");
      setTimeout(() => {
        ios27BottomSheet.classList.remove("is-returning");
      }, 330);
    }
  };

  ios27BottomSheet.addEventListener("touchend", finishSheetDrag, { passive: true });
  ios27BottomSheet.addEventListener("touchcancel", finishSheetDrag, { passive: true });
}

dockMenuBtn?.addEventListener("click", () => {
  if (mobileDockTrack?.dataset.justDragged === "true") {
    mobileDockTrack.dataset.justDragged = "false";
    return;
  }
  if (ios27BottomSheet.hidden) {
    openBottomSheet();
  } else {
    closeBottomSheet();
  }
});

ios27SheetBackdrop?.addEventListener("click", () => closeBottomSheet());

// Synchronize Browser History API (Back button / iOS & HyperOS edge-back) with Modals & Bottom Sheet
window.addEventListener("popstate", (e) => {
  const skipScrollOnPop = suppressNextPopstateScroll;
  suppressNextPopstateScroll = false;
  clearTimeout(suppressPopstateScrollTimer);
  const targetOverlay = e.state?.cdOverlay || null;
  if (mediaLightbox && !mediaLightbox.hidden && targetOverlay !== "lightbox") {
    closeMediaLightbox(true);
    return;
  }
  if (targetOverlay === "project" && e.state?.projectId) {
    const pid = Number(e.state.projectId);
    if (PROJECTS.some((p) => p.id === pid)) {
      const triggerCard = document.querySelector(`.nf-card[data-id="${pid}"]`);
      openProjectModal(pid, "media", triggerCard, { skipHistory: true });
    }
    return;
  }
  if (targetOverlay === "sheet") {
    if (!modal.hidden) closeProjectModal(null, true);
    if (ios27BottomSheet?.hidden) openBottomSheet(true);
    return;
  }
  if (!modal.hidden) {
    closeProjectModal(null, true);
  }
  if (ios27BottomSheet && !ios27BottomSheet.hidden) {
    closeBottomSheet(true);
  }
  handleRouteNavigation(skipScrollOnPop);
  if (modal.hidden) {
    syncDocumentTitleForSection(lastKnownSectionId || currentActiveSectionId || "inicio");
  }
});

function trapFocusInContainer(e, container) {
  if (!container) return;
  const focusables = Array.from(
    container.querySelectorAll(
      'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, iframe, [contenteditable]:not([contenteditable="false"]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter(
    (el) =>
      !el.closest("[inert], [hidden], [aria-hidden='true']") &&
      el.offsetParent !== null
  );

  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;

  if (!container.contains(active)) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
    return;
  }
  if (e.shiftKey && active === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && active === last) {
    e.preventDefault();
    first.focus();
  }
}

document.addEventListener("keydown", (e) => {
  const lightboxOpen = mediaLightbox && !mediaLightbox.hidden;

  if (e.key === "Tab") {
    if (lightboxOpen) {
      trapFocusInContainer(e, mediaLightbox);
    } else if (!modal.hidden) {
      trapFocusInContainer(e, modalCard);
    } else if (ios27BottomSheet && !ios27BottomSheet.hidden) {
      trapFocusInContainer(e, ios27BottomSheet);
    }
    return;
  }

  if (e.key === "Escape") {
    if (lightboxOpen) {
      closeMediaLightbox();
    } else if (!modal.hidden) {
      closeProjectModal();
    } else if (ios27BottomSheet && !ios27BottomSheet.hidden) {
      closeBottomSheet();
    }
  } else if (!lightboxOpen && !modal.hidden && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
    const tag = document.activeElement?.tagName;
    if (tag !== "INPUT" && tag !== "TEXTAREA") {
      e.preventDefault();
      stepModalProject(e.key === "ArrowRight" ? 1 : -1);
    }
  }
});

const metaThemeColor = document.getElementById("metaThemeColor");
const themeToggleBtn = document.getElementById("themeToggle");
const dockThemeToggleBtn = document.getElementById("dockThemeToggle");

function syncThemeToggleLabels(theme) {
  const label = theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro";
  [themeToggleBtn, dockThemeToggleBtn].forEach((btn) => {
    if (!btn) return;
    btn.setAttribute("title", label);
    btn.setAttribute("aria-label", label);
  });
}

function applyTheme(theme, persist = true) {
  document.documentElement.setAttribute("data-theme", theme);
  syncThemeToggleLabels(theme);
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", theme === "dark" ? "#0A0C10" : "#F5F5F7");
  }
  if (persist) {
    try {
      localStorage.setItem("cd_portfolio_theme", theme);
    } catch (_) {}
  }
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("cd_portfolio_theme");
} catch (_) {}
if (savedTheme === "dark" || savedTheme === "light") {
  applyTheme(savedTheme, false);
} else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
  applyTheme("dark", false);
} else {
  const activeTheme = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  syncThemeToggleLabels(activeTheme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const nextTheme = current === "dark" ? "light" : "dark";
  runSmoothUpdate(() => applyTheme(nextTheme, true));
}

document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);
document.getElementById("dockThemeToggle")?.addEventListener("click", toggleTheme);

// Stabilize mobile bottom dock water droplet across address-bar hide/show & viewport resizes
if ("ResizeObserver" in window && mobileDockTrack) {
  let dockResizeRaf = 0;
  const dockResizeObserver = new ResizeObserver(() => {
    cancelAnimationFrame(dockResizeRaf);
    dockResizeRaf = requestAnimationFrame(() => {
      const targetTab =
        ios27BottomSheet && !ios27BottomSheet.hidden
          ? dockMenuBtn
          : mobileDockTrack.querySelector(".am-tab.is-active");
      if (targetTab) positionMobileDroplet(targetTab, true);
    });
  });
  dockResizeObserver.observe(mobileDockTrack);
}

renderNetflixRails();
setActiveSection("inicio", true);

// Apple macOS 27 / iPadOS 27 spatial 3D card tilt + specular highlight (desktop fine pointer only)
(function attachCardSpatialDepth() {
  const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Preload project assets immediately on hover/touch/focus
  netflixRails?.addEventListener("pointerenter", (e) => {
    const card = e.target.closest?.(".nf-card");
    if (!card) return;
    const proj = PROJECTS.find((p) => p.id === Number(card.dataset.id));
    if (proj) preloadProjectAssets(proj, true);
  }, true);

  netflixRails?.addEventListener("touchstart", (e) => {
    const card = e.target.closest?.(".nf-card");
    if (!card) return;
    const proj = PROJECTS.find((p) => p.id === Number(card.dataset.id));
    if (proj) preloadProjectAssets(proj, true);
  }, { passive: true });

  netflixRails?.addEventListener("focusin", (e) => {
    const card = e.target.closest?.(".nf-card");
    if (!card) return;
    const proj = PROJECTS.find((p) => p.id === Number(card.dataset.id));
    if (proj) preloadProjectAssets(proj, true);
  });

  // v55: Apple tvOS 26 / Netflix zero-reflow cached-rect spatial tilt, specular spotlight & press bloom
  if (!canHover || reducedMotion || !netflixRails) return;

  let activeCard = null;
  let activeRect = null;
  let tiltRaf = 0;

  const invalidateRect = () => {
    activeRect = null;
  };
  window.addEventListener("scroll", invalidateRect, { passive: true, capture: true });
  window.addEventListener("resize", invalidateRect, { passive: true });

  const resetCardTilt = (card) => {
    if (!card) return;
    card.classList.remove("is-tilting");
    card.style.removeProperty("--tilt-x");
    card.style.removeProperty("--tilt-y");
    card.style.removeProperty("--card-gx");
    card.style.removeProperty("--card-gy");
  };

  netflixRails.addEventListener(
    "pointermove",
    (e) => {
      if (!modal.hidden || (mediaLightbox && !mediaLightbox.hidden)) {
        if (activeCard) {
          resetCardTilt(activeCard);
          activeCard = null;
          activeRect = null;
        }
        return;
      }
      const card = e.target.closest?.(".nf-card");
      if (!card) {
        if (activeCard) {
          resetCardTilt(activeCard);
          activeCard = null;
          activeRect = null;
        }
        return;
      }
      if (activeCard !== card) {
        if (activeCard) resetCardTilt(activeCard);
        activeCard = card;
        activeRect = card.getBoundingClientRect();
      }

      const clientX = e.clientX;
      const clientY = e.clientY;
      cancelAnimationFrame(tiltRaf);
      tiltRaf = requestAnimationFrame(() => {
        if (activeCard !== card) return;
        if (!activeRect || !activeRect.width || !activeRect.height) {
          activeRect = card.getBoundingClientRect();
        }
        if (!activeRect.width || !activeRect.height) return;
        const nx = Math.max(0, Math.min(1, (clientX - activeRect.left) / activeRect.width));
        const ny = Math.max(0, Math.min(1, (clientY - activeRect.top) / activeRect.height));
        card.style.setProperty("--card-gx", `${(nx * 100).toFixed(1)}%`);
        card.style.setProperty("--card-gy", `${(ny * 100).toFixed(1)}%`);
      });
    },
    { passive: true }
  );

  netflixRails.addEventListener("pointerleave", () => {
    cancelAnimationFrame(tiltRaf);
    if (activeCard) {
      resetCardTilt(activeCard);
      activeCard = null;
      activeRect = null;
    }
  });
})();

// v55: Apple Liquid Glass "energize with light" fingertip press bloom on interactive controls
(function attachOpticalPressFeedback() {
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  const PRESS_SEL = ".nf-card, .modal-seg-btn, .design-mode-btn, .nf-circle-btn, .modal-step-btn, .modal-close, .platform-chip, .filter-pill";
  document.addEventListener(
    "pointerdown",
    (e) => {
      const target = e.target.closest?.(PRESS_SEL);
      if (!target) return;
      if (target.classList.contains("nf-card") && e.target.closest(".nf-circle-btn")) {
        return;
      }
      const rect = target.getBoundingClientRect();
      if (rect.width && rect.height) {
        const px = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        const py = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
        target.style.setProperty("--press-x", `${px.toFixed(1)}%`);
        target.style.setProperty("--press-y", `${py.toFixed(1)}%`);
      }
      target.classList.remove("is-just-pressed");
      requestAnimationFrame(() => {
        target.classList.add("is-just-pressed");
      });
      clearTimeout(target._pressBloomTimer);
      target._pressBloomTimer = setTimeout(() => {
        target.classList.remove("is-just-pressed");
      }, 220);
    },
    { passive: true, capture: true }
  );
})();

// v56: Foco móvil por carrusel (!canHover) + tracking global de cursor (--cx, --cy)
(function attachV56Interactions() {
  const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Móvil (!canHover): V81 — foco dinámico suave con anclaje limpio en primera y última tarjeta
  if (!canHover && !reducedMotion) {
    const updateTrackFocus = (track) => {
      const cards = track.querySelectorAll(".nf-card");
      if (!cards.length || !track.clientWidth) return;
      if (track.classList.contains("is-filtered-grid")) {
        cards.forEach((c) => c.classList.remove("is-mobile-focus"));
        return;
      }
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      let closestCard = null;
      if (cards.length === 1 || track.scrollLeft <= 6) {
        closestCard = cards[0];
      } else if (maxScroll > 0 && track.scrollLeft >= maxScroll - 6) {
        closestCard = cards[cards.length - 1];
      } else {
        const centerX = track.scrollLeft + track.clientWidth / 2;
        let closestDist = Infinity;
        cards.forEach((card) => {
          const dist = Math.abs(card.offsetLeft + card.offsetWidth / 2 - centerX);
          if (dist < closestDist) {
            closestDist = dist;
            closestCard = card;
          }
        });
      }
      cards.forEach((card) => {
        card.classList.toggle("is-mobile-focus", card === closestCard);
      });
    };

    const bindMobileRailFocus = () => {
      document.querySelectorAll(".rail-track").forEach((track) => {
        if (track.dataset.v56MobileFocusBound === "1") {
          requestAnimationFrame(() => updateTrackFocus(track));
          return;
        }
        track.dataset.v56MobileFocusBound = "1";
        let focusRaf = 0;
        track.addEventListener(
          "scroll",
          () => {
            if (focusRaf) return;
            focusRaf = requestAnimationFrame(() => {
              focusRaf = 0;
              updateTrackFocus(track);
            });
          },
          { passive: true }
        );
        requestAnimationFrame(() => updateTrackFocus(track));
      });
    };

    window.__bindMobileRailFocus = bindMobileRailFocus;
    window.addEventListener("resize", () => {
      document.querySelectorAll(".rail-track").forEach((track) => updateTrackFocus(track));
    }, { passive: true });
    bindMobileRailFocus();
  }

  // 2. Escritorio: listener delegado con WeakMap de rects (invalidado en scroll/resize) para --cx / --cy sin reflujos
  if (canHover && !reducedMotion) {
    const SPECULAR_SEL = ".filter-pill, .nav-pill, .bento-card, .career-item, .software-item, .edu-item, .cert-item";
    let rectCache = new WeakMap();
    let moveRaf = 0;
    let pendingTarget = null;
    let pendingX = 0;
    let pendingY = 0;

    const invalidateRects = () => {
      rectCache = new WeakMap();
    };
    window.addEventListener("scroll", invalidateRects, { passive: true, capture: true });
    window.addEventListener("resize", invalidateRects, { passive: true });
    document.addEventListener(
      "click",
      (e) => {
        const el = e.target.closest?.(".career-item");
        if (el) rectCache.delete(el);
      },
      { passive: true }
    );

    document.addEventListener(
      "pointermove",
      (e) => {
        const el = e.target.closest?.(SPECULAR_SEL);
        if (!el) return;
        pendingTarget = el;
        pendingX = e.clientX;
        pendingY = e.clientY;
        if (moveRaf) return;
        moveRaf = requestAnimationFrame(() => {
          moveRaf = 0;
          const target = pendingTarget;
          if (!target) return;
          let rect = rectCache.get(target);
          if (!rect) {
            rect = target.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            rectCache.set(target, rect);
          }
          const cx = Math.max(0, Math.min(100, ((pendingX - rect.left) / rect.width) * 100));
          const cy = Math.max(0, Math.min(100, ((pendingY - rect.top) / rect.height) * 100));
          target.style.setProperty("--cx", `${cx.toFixed(1)}%`);
          target.style.setProperty("--cy", `${cy.toFixed(1)}%`);
        });
      },
      { passive: true }
    );
  }
})();

// Idle background preload for article covers, local magazine, before/after & recognition proof assets
if ("requestIdleCallback" in window) {
  window.requestIdleCallback(preloadCriticalLocalAssets, { timeout: 450 });
} else {
  setTimeout(preloadCriticalLocalAssets, 450);
}

// Deep-link support for clean routes (/portfolio, /trayectoria, /herramientas, /formacion, /proyecto/<slug>),
// legacy hashes (#inicio, #portfolio, #trayectoria, #herramientas, #certificaciones, #proyecto-<id|slug>) and #menu
const SECTION_HASH_TARGETS = new Set([
  "inicio",
  "portfolio",
  "trayectoria",
  "herramientas",
  "certificaciones",
  "formacion",
  "formación"
]);

function resolveProjectFromToken(token) {
  if (!token) return null;
  let decoded = token;
  try {
    decoded = decodeURIComponent(token);
  } catch (_) {}
  if (/^\d+$/.test(decoded)) {
    const idNum = Number(decoded);
    return PROJECTS.find((p) => p.id === idNum) || null;
  }
  return PROJECT_BY_SLUG.get(decoded.toLowerCase()) || null;
}

function handleRouteNavigation(skipScroll = false) {
  const rawHash = window.location.hash || "";
  if (rawHash === "#menu") {
    if (!modal.hidden) closeProjectModal(null, true);
    if (ios27BottomSheet?.hidden) openBottomSheet(true);
    return;
  }

  // 1. Check hash-based project deep links (#<cat>-<slug>, legacy #proyecto-<id|slug>)
  const hashProjectMatch = rawHash.match(PROJECT_HASH_ANY_RE);
  if (hashProjectMatch) {
    const project = resolveProjectFromToken(hashProjectMatch[1]);
    if (project) {
      const canonical = getProjectRoutePath(project);
      if (window.history && typeof window.history.replaceState === "function") {
        try {
          window.history.replaceState(
            {
              cdOverlay: "project",
              projectId: project.id,
              slug: project.slug,
              returnSection: lastKnownSectionId || "inicio"
            },
            "",
            canonical
          );
        } catch (_) {}
      }
      const triggerCard = document.querySelector(`.nf-card[data-id="${project.id}"]`);
      openProjectModal(project.id, "media", triggerCard, { skipHistory: true });
      document.title = `${stripEm(project.title)} · Carlos Delgado`;
      syncCanonicalMeta(project, true);
      return;
    }
  }

  // 2. Check clean pathname routes (/<categoria>/<slug>, legacy /proyecto/<slug>, /trayectoria, /portfolio, /herramientas, /formacion)
  if (IS_HTTP_ORIGIN) {
    let pathname = window.location.pathname || "/";
    try {
      pathname = decodeURIComponent(pathname);
    } catch (_) {}
    const relPath = pathname.startsWith(APP_BASE_PATH)
      ? pathname.slice(APP_BASE_PATH.length)
      : pathname.replace(/^\/+/, "");
    const cleanRel = relPath.replace(/\/+$/, "").toLowerCase();

    const legacyProjectMatch = cleanRel.match(/^proyecto\/([^/]+)$/i);
    const catProjectMatch = cleanRel.match(PROJECT_REL_CAT_RE);
    if (legacyProjectMatch || catProjectMatch) {
      const token = legacyProjectMatch ? legacyProjectMatch[1] : catProjectMatch[2];
      const project = resolveProjectFromToken(token);
      if (project) {
        const canonical = getProjectRoutePath(project);
        if (window.history && typeof window.history.replaceState === "function") {
          const currentPathEncoded = window.location.pathname;
          if (legacyProjectMatch || currentPathEncoded !== canonical) {
            try {
              window.history.replaceState(
                {
                  cdOverlay: "project",
                  projectId: project.id,
                  slug: project.slug,
                  returnSection: lastKnownSectionId || "inicio"
                },
                "",
                canonical
              );
            } catch (_) {}
          }
        }
        const triggerCard = document.querySelector(`.nf-card[data-id="${project.id}"]`);
        openProjectModal(project.id, "media", triggerCard, { skipHistory: true });
        document.title = `${stripEm(project.title)} · Carlos Delgado`;
        syncCanonicalMeta(project, true);
        return;
      }
    }

    if (cleanRel && ROUTE_TO_SECTION[cleanRel]) {
      const secId = ROUTE_TO_SECTION[cleanRel];
      if (!modal.hidden) closeProjectModal(null, true);
      if (ios27BottomSheet && !ios27BottomSheet.hidden) closeBottomSheet(true);
      navigateToSection(secId, { skipHistory: true, skipScroll });
      return;
    }
  }

  // 3. Legacy hash section links (#portfolio, #trayectoria, #herramientas, #certificaciones, #formacion)
  const rawSection = rawHash.replace(/^#/, "").toLowerCase();
  if (SECTION_HASH_TARGETS.has(rawSection)) {
    const mappedSection = ROUTE_TO_SECTION[rawSection] || rawSection;
    if (!modal.hidden) closeProjectModal(null, true);
    if (ios27BottomSheet && !ios27BottomSheet.hidden) closeBottomSheet(true);
    navigateToSection(mappedSection, { skipHistory: true, skipScroll });
    return;
  }

  // 4. Root "/" without hash: ensure overlays close if popping back to root
  if (!rawHash) {
    lastKnownSectionId = "inicio";
    if (!modal.hidden) closeProjectModal(null, true);
    if (ios27BottomSheet && !ios27BottomSheet.hidden) closeBottomSheet(true);
    syncDocumentTitleForSection("inicio");
  }
}

window.addEventListener("hashchange", () => handleRouteNavigation(false));
handleRouteNavigation();
