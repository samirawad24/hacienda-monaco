export type Photo = {
  src: string;
  alt: string;
  category: "alojamiento" | "naturaleza" | "eventos" | "museo";
  featured?: boolean;
};

export const links = {
  whatsapp: "https://wa.me/message/RD2JR42HZDJHG1",
  booking:
    "https://docs.google.com/forms/d/e/1FAIpQLScgNpKqS-xdifYpHzfqToapPZA8KSuUVLt-gMJatOX-a4_Z5g/viewform?usp=dialog",
  maps: "https://maps.app.goo.gl/Rs2EHXrqJMfVN9T86?g_st=aw",
  facebook: "https://www.facebook.com/haciendamonacopereira/",
  instagram: "https://www.instagram.com/_haciendamonaco",
  youtube: "https://www.youtube.com/@Monaco_pereira",
};

export const hero = {
  eyebrow: "Eje Cafetero · a 10 km de Pereira",
  title: "Hacienda Mónaco",
  subtitle:
    "Una hacienda centenaria entre guaduales, aves y café. Ven por un día o quédate toda la semana.",
  ctaPrimary: "Reservar por WhatsApp",
  ctaSecondary: "Recorrer la finca",
  scrollHint: "Desliza para entrar",
};

export type Chapter = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
  photos: string[];
  align: "left" | "right";
};

export const chapters: Chapter[] = [
  {
    id: "aves",
    eyebrow: "Pasadía y avistamiento",
    title: "El jardín despierta a las seis",
    body:
      "Guacamayas, barranqueros y carpinteros bajan al jardín cada mañana. Camina los senderos, baja al río y pasa el día entre zonas verdes con almuerzo típico de la región.",
    cta: { label: "Ver la galería de aves", href: "#galeria" },
    photos: [
      "/images/pasadia/guacamaya.webp",
      "/images/pasadia/barranquero.webp",
      "/images/pasadia/flores.webp",
    ],
    align: "left",
  },
  {
    id: "casa",
    eyebrow: "Alojamiento",
    title: "La casa te espera con la piscina lista",
    body:
      "Corredores de hacienda, mesa de billar y habitaciones para toda la familia. Reserva una habitación o alquila la finca completa para tu grupo.",
    cta: { label: "Conocer el alojamiento", href: "#alojamiento" },
    photos: [
      "/images/alojamiento/piscina.webp",
      "/images/alojamiento/corredor.webp",
      "/images/alojamiento/cuarto-cama-doble.webp",
    ],
    align: "right",
  },
  {
    id: "eventos",
    eyebrow: "Eventos",
    title: "Celebra con el valle de fondo",
    body:
      "Bodas, cumpleaños y retiros corporativos entre jardines y atardeceres. Nuestro equipo arma la logística contigo: espacio, comida y música.",
    cta: { label: "Planear un evento", href: "#eventos" },
    photos: [
      "/images/eventos/musica.webp",
      "/images/eventos/comida.webp",
      "/images/eventos/integracion.webp",
    ],
    align: "left",
  },
  {
    id: "museo",
    eyebrow: "Museo del Café",
    title: "Cien años de café en una sala",
    body:
      "La colección reúne más de un siglo de historia cafetera de la región: máquinas, herramientas y fotografías. Cierra la visita con el atardecer sobre el valle.",
    cta: { label: "Reservar tu visita", href: "#contacto" },
    photos: [
      "/images/pasadia/museo-1.webp",
      "/images/pasadia/museo-2.webp",
      "/images/pasadia/atardecer.webp",
    ],
    align: "right",
  },
];

export const about = {
  eyebrow: "Nosotros",
  title: "Un refugio en el corazón del Eje Cafetero",
  paragraphs: [
    "A diez kilómetros de Pereira, la carretera se vuelve verde y aparece Hacienda Mónaco. Aquí el día empieza con el canto de los alcaravanes y termina con el sol cayendo detrás del valle.",
    "La casa conserva la arquitectura cafetera de hace un siglo: corredores amplios, techos altos y jardines que atraen tucanes, guacamayas y barranqueros durante todo el año.",
    "Ven a pasar el día, celebra tu boda o alquila la finca completa. Nuestro equipo vive aquí y te recibe como en casa.",
  ],
  stats: [
    { value: "10 km", label: "de Pereira" },
    { value: "+100", label: "años de historia cafetera" },
    { value: "+30", label: "especies de aves en el jardín" },
  ],
  montage: [
    "/images/hero/vista-monaco.webp",
    "/images/pasadia/grupo-jardin.webp",
    "/images/alojamiento/corredor-piscina.webp",
    "/images/pasadia/atardecer-2.webp",
  ],
};

export const experiences = {
  eyebrow: "Experiencias",
  title: "Cuatro maneras de vivir la hacienda",
  items: [
    {
      id: "pasadia",
      title: "Pasadía",
      body: "Un día de sol, río y zonas verdes. Trae a tu familia, almuerza aquí y vuelve a la ciudad antes de la noche.",
      image: "/images/hero/pasadia.webp",
      tags: ["Río", "Senderos", "Almuerzo típico"],
    },
    {
      id: "avistamiento",
      title: "Avistamiento de aves",
      body: "Tucanes, guacamayas, barranqueros y carpinteros visitan el jardín. Las primeras horas de la mañana son las mejores.",
      image: "/images/pasadia/avistamiento.webp",
      tags: ["+30 especies", "Guía local", "Amanecer"],
    },
    {
      id: "eventos",
      title: "Bodas y eventos",
      body: "El jardín recibe hasta cientos de invitados con el valle de fondo. Nos encargamos del montaje, la comida y la música.",
      image: "/images/hero/eventos.webp",
      tags: ["Bodas", "Corporativos", "Cumpleaños"],
    },
    {
      id: "museo",
      title: "Museo del Café",
      body: "Más de cien años de historia cafetera en máquinas, herramientas y fotografías de la región.",
      image: "/images/hero/museo.webp",
      tags: ["Historia", "Tradición", "Visita guiada"],
    },
  ],
};

export const lodging = {
  eyebrow: "Alojamiento",
  title: "Duerme en una casa de hacienda",
  body:
    "Habitaciones con camas dobles y sencillas, baños amplios, cocina completa y corredores con vista al jardín. Alquila por habitación o toma la finca entera para tu grupo.",
  cta: { label: "Consultar disponibilidad", href: "#contacto" },
  features: [
    { title: "Piscina privada", image: "/images/alojamiento/piscina-2.webp" },
    { title: "Corredores de hacienda", image: "/images/alojamiento/corredor-2.webp" },
    { title: "Habitaciones familiares", image: "/images/alojamiento/cuarto-2-camas.webp" },
    { title: "Cocina y comedor completos", image: "/images/alojamiento/comedor.webp" },
    { title: "Mesa de billar", image: "/images/alojamiento/corredor-billar.webp" },
    { title: "Baños amplios", image: "/images/alojamiento/banos-social.webp" },
  ],
};

export const testimonials = {
  eyebrow: "Testimonios",
  title: "Lo que dicen nuestros visitantes",
  items: [
    {
      quote:
        "Un lugar increíble para desconectar. La atención fue excelente y el paisaje es de ensueño. ¡Volveremos sin duda!",
      author: "Familia González",
    },
    {
      quote:
        "Celebramos nuestra boda aquí y fue mágico. El equipo se encargó de todo y el lugar es simplemente perfecto. ¡Gracias!",
      author: "Sofía y Carlos",
    },
    {
      quote:
        "El pasadía fue genial. La naturaleza es espectacular y la comida deliciosa. Un plan 10/10 para el fin de semana.",
      author: "Grupo de amigos",
    },
    {
      quote:
        "El avistamiento de aves fue una experiencia única. Vimos tucanes y muchas otras especies. ¡Un paraíso para los amantes de la naturaleza!",
      author: "Ana y David",
    },
    {
      quote:
        "El museo de la hacienda es fascinante. Aprendimos mucho sobre la historia de la región. ¡Una visita muy recomendada!",
      author: "Familia Pérez",
    },
    {
      quote:
        "Realizamos nuestro evento corporativo aquí y fue todo un éxito. El espacio es ideal para que los colaboradores se relajen y conecten.",
      author: "Juanita, evento corporativo",
    },
  ],
};

export const contact = {
  eyebrow: "Contacto",
  title: "Reserva tu visita",
  body:
    "Escríbenos por WhatsApp y te respondemos el mismo día. También puedes llenar el formulario de reserva o visitarnos: estamos a diez kilómetros de Pereira.",
  whatsappLabel: "Escribir por WhatsApp",
  bookingLabel: "Formulario de reserva",
  mapsLabel: "Cómo llegar",
};

export const gallery: Photo[] = [
  // naturaleza
  { src: "/images/pasadia/guacamaya.webp", alt: "Guacamaya en el jardín", category: "naturaleza", featured: true },
  { src: "/images/pasadia/barranquero.webp", alt: "Barranquero, ave insignia de la región", category: "naturaleza" },
  { src: "/images/pasadia/carpintero.webp", alt: "Pájaro carpintero", category: "naturaleza" },
  { src: "/images/pasadia/canario.webp", alt: "Canario silvestre", category: "naturaleza" },
  { src: "/images/pasadia/canario-2.webp", alt: "Canarios en las ramas", category: "naturaleza" },
  { src: "/images/pasadia/lorito.webp", alt: "Lorito en los guaduales", category: "naturaleza" },
  { src: "/images/pasadia/alcaraban.webp", alt: "Alcaraván en el prado", category: "naturaleza" },
  { src: "/images/pasadia/liberal.webp", alt: "Ave liberal de colores intensos", category: "naturaleza" },
  { src: "/images/pasadia/avistamiento.webp", alt: "Avistamiento de aves al amanecer", category: "naturaleza", featured: true },
  { src: "/images/pasadia/avistamiento-2.webp", alt: "Grupo de avistamiento en el jardín", category: "naturaleza" },
  { src: "/images/pasadia/flores.webp", alt: "Flores del jardín", category: "naturaleza" },
  { src: "/images/pasadia/caminatas.webp", alt: "Caminatas por los senderos", category: "naturaleza" },
  { src: "/images/pasadia/grupo-jardin.webp", alt: "Visitantes en el jardín", category: "naturaleza" },
  { src: "/images/pasadia/atardecer.webp", alt: "Atardecer sobre el valle", category: "naturaleza", featured: true },
  { src: "/images/pasadia/atardecer-2.webp", alt: "Cielo al caer la tarde", category: "naturaleza" },
  // alojamiento
  { src: "/images/alojamiento/piscina.webp", alt: "Piscina de la hacienda", category: "alojamiento", featured: true },
  { src: "/images/alojamiento/piscina-2.webp", alt: "Piscina rodeada de jardín", category: "alojamiento" },
  { src: "/images/alojamiento/piscina-3.webp", alt: "Zona de piscina", category: "alojamiento" },
  { src: "/images/alojamiento/corredor.webp", alt: "Corredor principal de la casa", category: "alojamiento", featured: true },
  { src: "/images/alojamiento/corredor-2.webp", alt: "Corredor con vista al jardín", category: "alojamiento" },
  { src: "/images/alojamiento/corredor-3.webp", alt: "Corredor lateral", category: "alojamiento" },
  { src: "/images/alojamiento/corredor-4.webp", alt: "Corredor al atardecer", category: "alojamiento" },
  { src: "/images/alojamiento/corredor-piscina.webp", alt: "Corredor junto a la piscina", category: "alojamiento" },
  { src: "/images/alojamiento/corredor-billar.webp", alt: "Mesa de billar en el corredor", category: "alojamiento" },
  { src: "/images/alojamiento/cuarto.webp", alt: "Habitación principal", category: "alojamiento" },
  { src: "/images/alojamiento/cuarto-cama-doble.webp", alt: "Habitación con cama doble", category: "alojamiento" },
  { src: "/images/alojamiento/cuarto-2-camas.webp", alt: "Habitación con dos camas", category: "alojamiento" },
  { src: "/images/alojamiento/cama-doble-2.webp", alt: "Cama doble", category: "alojamiento" },
  { src: "/images/alojamiento/cocina.webp", alt: "Cocina completa", category: "alojamiento" },
  { src: "/images/alojamiento/comedor.webp", alt: "Comedor familiar", category: "alojamiento" },
  { src: "/images/alojamiento/bano-2.webp", alt: "Baño de habitación", category: "alojamiento" },
  { src: "/images/alojamiento/bano-cuarto.webp", alt: "Baño privado", category: "alojamiento" },
  { src: "/images/alojamiento/banos-social.webp", alt: "Baños del área social", category: "alojamiento" },
  // eventos
  { src: "/images/eventos/musica.webp", alt: "Música en vivo en un evento", category: "eventos", featured: true },
  { src: "/images/eventos/comida.webp", alt: "Banquete para eventos", category: "eventos" },
  { src: "/images/eventos/comida-2.webp", alt: "Comida típica de la región", category: "eventos" },
  { src: "/images/eventos/cumpleanos.webp", alt: "Celebración de cumpleaños", category: "eventos" },
  { src: "/images/eventos/cursos.webp", alt: "Cursos y talleres", category: "eventos" },
  { src: "/images/eventos/integracion.webp", alt: "Integración corporativa", category: "eventos" },
  // museo
  { src: "/images/pasadia/museo-1.webp", alt: "Sala del Museo del Café", category: "museo", featured: true },
  { src: "/images/pasadia/museo-2.webp", alt: "Colección del Museo del Café", category: "museo" },
  { src: "/images/pasadia/museo-3.webp", alt: "Piezas históricas del museo", category: "museo" },
];

export const galleryCategories = [
  { id: "todas", label: "Todas" },
  { id: "naturaleza", label: "Naturaleza y aves" },
  { id: "alojamiento", label: "Alojamiento" },
  { id: "eventos", label: "Eventos" },
  { id: "museo", label: "Museo del Café" },
] as const;

export const nav = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Experiencias", href: "#eventos" },
  { label: "Alojamiento", href: "#alojamiento" },
  { label: "Galería", href: "#galeria" },
  { label: "Contacto", href: "#contacto" },
];

export const footer = {
  tagline: "Naturaleza y eventos en el corazón del Eje Cafetero.",
  location: "Vereda a 10 km de Pereira, Risaralda, Colombia",
  rights: `© ${new Date().getFullYear()} Hacienda Mónaco. Todos los derechos reservados.`,
};
