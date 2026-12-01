export const perfil = {
  nombre: "Anaís Urbano",
  alias: "Punta y Tacón",
  lema: "Siempre brillando, nunca llorando",
  correo: "urbanoanais2@gmail.com",
  instagram: "https://www.instagram.com/anaisurbano2/",
  usuarioInstagram: "@anaisurbano2",
  // Agrega aquí el número de WhatsApp con código de país, solo dígitos (ej: "584121234567").
  whatsapp: "",
  tiktok: "",
  youtube: "",
  facebook: "",
};

export const cifras = [
  { valor: "300K", etiqueta: "Seguidores en Instagram" },
  { valor: "470+", etiqueta: "Publicaciones" },
  { valor: "76K", etiqueta: "Likes en un solo reel" },
  { valor: "6.6K", etiqueta: "Comentarios en un solo reel" },
];

export type Publicacion = {
  id: string;
  url: string;
  imagen: string;
  titulo: string;
  descripcion: string;
  etiqueta?: string;
  marca?: string;
  likes?: string;
};

const ig = (ruta: string) => `https://www.instagram.com/${ruta}/`;

export const publicidades: Publicacion[] = [
  {
    id: "DgaK43qx0OQ",
    url: ig("anaisurbano2/reel/DgaK43qx0OQ"),
    imagen: "/fotos/mundo-electronica-oster.jpg",
    marca: "Mundo Electrónica",
    titulo: "Electrodomésticos Oster con Cashea",
    descripcion:
      "Reel patrocinado presentando la línea de electrodomésticos Oster y la promoción para comprar con Cashea.",
    etiqueta: "Publicidad",
  },
  {
    id: "DgYt_S1t_yJ",
    url: ig("mundoelectronica.aa/reel/DgYt_S1t_yJ"),
    imagen: "/fotos/mundo-electronica-navidad.jpg",
    marca: "Mundo Electrónica",
    titulo: "Cuña navideña",
    descripcion:
      "Participación en la cuña navideña de la marca, con canción propia para prender la rumba navideña.",
    etiqueta: "Comercial",
  },
  {
    id: "DgYy0BRxmz2",
    url: ig("anaisurbano2/reel/DgYy0BRxmz2"),
    imagen: "/fotos/entrevista-donde-estaba-dios.jpg",
    marca: "¿Dónde estaba Dios? · Anna Vaccarella",
    titulo: "Entrevista en podcast",
    descripcion:
      "Entrevista con la periodista Anna Vaccarella sobre su historia, su infancia y el sueño de vivir del arte.",
    etiqueta: "Prensa",
  },
];

export const destacados: Publicacion[] = [
  {
    id: "DcGqZPfRk6L",
    url: ig("anaisurbano2/reel/DcGqZPfRk6L"),
    imagen: "/fotos/llego-el-gas.jpg",
    titulo: "Llegó el gas",
    descripcion: "No se pierdan el final 🇻🇪",
    likes: "76K",
  },
  {
    id: "DfntLCIx1ly",
    url: ig("anaisurbano2/reel/DfntLCIx1ly"),
    imagen: "/fotos/mi-casa-carapita.jpg",
    titulo: "Mi casa en las Lomas de Carapita",
    descripcion: "El video que tanto me pedían: la primera casa de mis hijos.",
    likes: "61K",
  },
  {
    id: "DFJH02ZRD3G",
    url: ig("anaisurbano2/reel/DFJH02ZRD3G"),
    imagen: "/fotos/decisiones-del-darien.jpg",
    titulo: "Decisiones del Darién",
    descripcion: "Capítulo 1 de la serie.",
    likes: "29K",
  },
  {
    id: "DgVCMlCRQVO",
    url: ig("anaisurbano2/reel/DgVCMlCRQVO"),
    imagen: "/fotos/maquillaje-quinceanera.jpg",
    titulo: "Maquillando a una quinceañera del barrio",
    descripcion: "Hay cosas que no se hacen por profesión, sino por el corazón.",
    likes: "18K",
  },
  {
    id: "DgVnoYYgUpZ",
    url: ig("anaisurbano2/reel/DgVnoYYgUpZ"),
    imagen: "/fotos/hada-madrina-quinceanera.jpg",
    titulo: "Hada madrina de quinceañera",
    descripcion: "Mi tercera quinceañera como hada madrina ✨",
    likes: "11K",
  },
  {
    id: "DgZ-xsykVlr",
    url: ig("anaisurbano2/p/DgZ-xsykVlr"),
    imagen: "/fotos/con-anna-vaccarella.jpg",
    titulo: "Con Anna Vaccarella",
    descripcion: "Un pedacito de mi historia.",
    likes: "10K",
  },
  {
    id: "DgUEBxbxI0Z",
    url: ig("anaisurbano2/reel/DgUEBxbxI0Z"),
    imagen: "/fotos/quinceanera-barrio.jpg",
    titulo: "Fiesta de 15 en el barrio",
    descripcion: "Y además yo arreglé a la quinceañera.",
    likes: "8.6K",
  },
  {
    id: "DgRF6gOxUPP",
    url: ig("anaisurbano2/reel/DgRF6gOxUPP"),
    imagen: "/fotos/viernes-en-el-barrio.jpg",
    titulo: "Viernes en el barrio",
    descripcion: "Ponte bella 👠 y da punta y tacón.",
    likes: "5K",
  },
];

export const series = [
  {
    titulo: "Decisiones del Darién",
    descripcion:
      "Serie de comedia por capítulos sobre las decisiones (y desventuras) de cruzar la selva del Darién.",
    imagen: "/fotos/decisiones-del-darien.jpg",
    url: ig("anaisurbano2/reel/DFJH02ZRD3G"),
    estado: "Capítulo 1 disponible",
  },
  {
    titulo: "Mi Casa",
    descripcion:
      "La historia real de la primera casa propia de sus hijos en las Lomas de Carapita, sin filtros.",
    imagen: "/fotos/mi-casa-carapita.jpg",
    url: ig("anaisurbano2/reel/DfntLCIx1ly"),
    estado: "Historias destacadas",
  },
  {
    titulo: "Punta y Tacón en el barrio",
    descripcion:
      "Humor, baile y vida cotidiana en Caracas: quinceañeras, viernes de barrio y el día a día con sus vecinos.",
    imagen: "/fotos/viernes-en-el-barrio.jpg",
    url: ig("anaisurbano2"),
    estado: "Nuevos episodios cada semana",
  },
];

export const shows = {
  nombre: "Show sin Tarima",
  descripcion:
    "Un show cercano, sin escenario y sin filtros: humor, baile y conversación directa con el público. Disponible para eventos, fiestas, quinceañeras, activaciones de marca y presentaciones.",
  imagen: "/fotos/show-sin-tarima.jpg",
  // Agrega fechas así: { fecha: "2027-01-20", ciudad: "Caracas", lugar: "Teatro X", entradas: "https://..." }
  fechas: [] as { fecha: string; ciudad: string; lugar: string; entradas?: string }[],
};

export const servicios = [
  {
    titulo: "Publicidad en redes",
    texto: "Reels, historias y publicaciones patrocinadas para tu marca, con el humor y la cercanía de Punta y Tacón.",
  },
  {
    titulo: "Colaboraciones",
    texto: "Contenido junto a otros creadores, podcasts, entrevistas y proyectos audiovisuales.",
  },
  {
    titulo: "Shows y eventos",
    texto: "Show sin Tarima, animación de eventos, quinceañeras y activaciones presenciales.",
  },
  {
    titulo: "Actuación y series",
    texto: "Participación en series, sketches, comerciales y cuñas de radio o TV.",
  },
];
