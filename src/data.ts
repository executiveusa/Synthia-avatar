import { BtnListType, ProjectListType } from "./types";

export const projectsData: ProjectListType[] = [
  {
    id: 1,
    name: "KUPURI Media",
    subHeading: "Estudio de Estrategia Creativa · CDMX / PV / Seattle",
    description:
      "Dirección creativa directa con Ivette Milo: marca, contenido editorial y sitios web claros con asistente de brief y escalación directa a WhatsApp.",
    demoLink: "https://kupurimediacreativo-j9wg.vercel.app/",
    sourceLink: "https://kupurimediacreativo-j9wg.vercel.app/es/equipo/",
    techStack: ["Estrategia Creativa", "Editorial Web", "Bilingüe ES/EN"],
  },
  {
    id: 2,
    name: "Indigo Azul™",
    subHeading: "Boutique de Semillas Raras y de Herencia · México",
    description:
      "Catálogo botánico de 159 variedades documentadas sobre por sobre con guías de siembra para México, Colección 01 y arquitectura editorial.",
    demoLink: "https://indigo-azul-catalog.vercel.app/",
    sourceLink: "https://indigo-azul-catalog.vercel.app/coleccion-01",
    techStack: ["Identidad", "Catálogo Botánico", "E-commerce MX"],
  },
  {
    id: 3,
    name: "Recetario Vivo",
    subHeading: "Plataforma Culinaria · PWA & MCP",
    description:
      "Biblioteca culinaria interactiva preparada para buscadores de IA, instalación móvil y curaduría gastronómica.",
    demoLink: "https://kupuri-recetario-vivo.vercel.app/",
    sourceLink: "https://kupuri-recetario-vivo.vercel.app/",
    techStack: ["Gastronomía", "PWA", "AI Discovery"],
  },
  {
    id: 4,
    name: "La Pizza Cubana & La Rebanada",
    subHeading: "Hospitalidad y Cultura Gastronómica",
    description:
      "Dirección visual, fotografía editorial de horno de leña y directorio curado de pizzerías artesanales.",
    demoLink: "https://la-pizza-cubana.vercel.app/",
    sourceLink: "https://rebanada-world-pizza-hub.vercel.app/",
    techStack: ["Hospitalidad", "Dirección Visual", "Web Editorial"],
  },
  {
    id: 5,
    name: "Verified Vallarta & La Monarca",
    subHeading: "Turismo Curado y Cultura Local · Puerto Vallarta",
    description:
      "Directorios bilingües de experiencias botánicas, gastronomía local y turismo cultural en Bahía de Banderas.",
    demoLink: "https://vallarta-voyage-explorer.vercel.app/",
    sourceLink: "https://lamonarchaintl-six.vercel.app/",
    techStack: ["Turismo Curado", "Bilingüe", "Contenido Editorial"],
  },
  {
    id: 6,
    name: "Tecito de la Verdad",
    subHeading: "Marca Editorial y Ritual de Té",
    description:
      "Dirección de arte minimalista y experiencia digital enfocada en calma, claridad y narrativa auténtica.",
    demoLink: "https://tecitodelaverdad.vercel.app/",
    sourceLink: "https://tecitodelaverdad.vercel.app/",
    techStack: ["Marca", "Dirección de Arte", "Web"],
  },
  {
    id: 7,
    name: "Breathe International",
    subHeading: "Real Estate & Hospitalidad · Zanzíbar, Tanzania",
    description:
      "Portada interactiva y narrativa editorial frente al Océano Índico para desarrollo residencial y hospitalidad internacional.",
    demoLink: "https://breatheinternational-delta.vercel.app/en",
    sourceLink: "https://kupurimediacreativo-j9wg.vercel.app/es/proyectos/breathe-international/",
    techStack: ["Estrategia Creativa", "Real Estate", "Web Interactiva"],
  },
  {
    id: 8,
    name: "Sweet Psilocybe",
    subHeading: "Universo Botánico 3D · Pacífico Noroeste (18+)",
    description:
      "Portal inmersivo 3D enfocado en educación micológica y mercancía responsable con dirección visual atmosférica.",
    demoLink: "https://sweetpsilocybe.com/",
    sourceLink: "https://kupurimediacreativo-j9wg.vercel.app/es/proyectos/sweet-psilocybe/",
    techStack: ["Dirección Creativa", "WebGL 3D", "Marca"],
  },
];

export const BtnList: BtnListType[] = [
  {
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/ivette-milo-546440168/",
    icon: "linkedin",
    newTab: true,
    isLocked: false,
  },
  {
    label: "X / Twitter",
    link: "https://x.com",
    icon: "twitter",
    newTab: true,
    isLocked: true,
  },
  {
    label: "Instagram",
    link: "https://instagram.com",
    icon: "instagram",
    newTab: true,
    isLocked: true,
  },
  {
    label: "YouTube",
    link: "https://youtube.com",
    icon: "youtube",
    newTab: true,
    isLocked: true,
  },
  {
    label: "Blog",
    link: "/blog",
    icon: "blog",
    newTab: false,
    isLocked: true,
  },
  {
    label: "Proyectos",
    link: "/projects",
    icon: "projects",
    newTab: false,
    isLocked: false,
  },
  {
    label: "Acerca de",
    link: "/about",
    icon: "about",
    newTab: false,
    isLocked: false,
  },
  {
    label: "Contacto",
    link: "/contact",
    icon: "contact",
    newTab: false,
    isLocked: false,
  },
];
