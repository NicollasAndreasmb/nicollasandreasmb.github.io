/* ============================================================================
 * i18n/locales/es.ts
 * ----------------------------------------------------------------------------
 * Diccionario en español. Debe seguir exactamente la forma de pt.ts
 * (tipo Dictionary).
 * ============================================================================ */

import type { Dictionary } from "./pt";

const es: Dictionary = {
  meta: {
    homeTitle: "Nicollas Andreas | Analista de Sistemas",
    homeDescription:
      "Estudiante de Ciencias de la Computación con experiencia en integración de sistemas, SQL, PostgreSQL, APIs REST y automatización de procesos. Conoce mis proyectos.",
    projectsTitle: "Proyectos y casos de estudio | Nicollas Andreas",
    projectsDescription:
      "Casos de estudio de Nicollas Andreas: integración de sistemas, análisis y calidad de datos, automatización de procesos, modelado de datos y aplicaciones web — profesionales, académicos y personales.",
    caseTitle: "caso de estudio",
    notFoundTitle: "Página no encontrada | Nicollas Andreas",
    ogAlt: "Nicollas Andreas — Analista de Sistemas, Analista de Datos y Desarrollador",
    personDescription:
      "Estudiante de Ciencias de la Computación con experiencia en integración de sistemas, SQL, PostgreSQL y automatización de procesos, orientando su carrera hacia el análisis de sistemas y el análisis de datos.",
  },
  a11y: {
    skip: "Saltar al contenido",
    mainNav: "Navegación principal",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    themeToLight: "Activar tema claro",
    themeToDark: "Activar tema oscuro",
    language: "Idioma",
    toTop: "Volver arriba",
    prevProjects: "Proyectos anteriores",
    nextProjects: "Siguientes proyectos",
    featured: "Proyectos destacados",
    filterBy: "Filtrar por tipo de proyecto",
    projectList: "Lista de proyectos",
    profileSummary: "Resumen profesional",
    focusAreas: "Áreas de enfoque",
    technologies: "Tecnologías",
    legend: "Leyenda",
    caseSections: "Secciones del caso de estudio",
    contactForm: "Formulario de contacto",
    portraitAlt: "Retrato de Nicollas Andreas",
  },
  nav: {
    profile: "Perfil",
    areas: "Áreas",
    experience: "Experiencia",
    projects: "Proyectos",
    about: "Sobre mí",
    contact: "Contacto",
  },
  hero: {
    ctaProjects: "Ver proyectos",
    ctaResume: "Currículum (PDF, portugués)",
    ctaContact: "Contacto",
  },
  profile: {
    label: "Perfil",
    title: "Cómo pienso y trabajo",
  },
  areas: {
    label: "Áreas",
    title: "Áreas en las que trabajo",
  },
  experience: {
    label: "Experiencia",
    title: "Trayectoria profesional",
  },
  skills: {
    label: "Competencias",
    title: "Herramientas, por contexto de uso",
    levels: { 3: "Uso profesional", 2: "Proyectos propios o académicos", 1: "En estudio" },
  },
  projects: {
    label: "Proyectos",
    title: "Casos de estudio",
    intro:
      "Cada proyecto parte de un problema concreto. Los casos de estudio muestran el contexto, el análisis, las decisiones técnicas y lo que se puede comprobar.",
    viewAll: "Ver todos los proyectos →",
    pageOf: "{from}–{to} de {total}",
    categories: { professional: "Profesional", academic: "Académico", personal: "Personal", experimental: "Experimental" },
    coverConfidential: "confidencial · sin capturas de pantalla",
    coverNoImage: "sin capturas de pantalla",
    all: "Todos",
    empty: "No hay proyectos en esta categoría.",
  },
  projectsPage: {
    back: "← Inicio",
    eyebrow: "Portafolio",
    title: "Proyectos y casos de estudio",
    lead: "Trabajos profesionales, académicos y personales, organizados según el problema que resuelven. Cada caso de estudio separa lo que se analizó, lo que se decidió y lo que se puede comprobar.",
  },
  caseStudy: {
    back: "← Todos los proyectos",
    eyebrow: "Caso de estudio",
    facts: { type: "Tipo", period: "Período", role: "Rol", status: "Estado" },
    blocks: {
      context: "Contexto",
      problem: "Problema identificado",
      objective: "Objetivo",
      analysis: "Análisis realizado",
      solution: "Solución propuesta",
      stack: "Tecnologías utilizadas",
      decisions: "Decisiones técnicas",
      result: "Resultados comprobados",
      learnings: "Aprendizajes",
    },
    confidential:
      "Experiencia profesional descrita sin datos, pantallas ni nombres de clientes, por la confidencialidad de la información de la empresa.",
    noLink: "Sin enlace público",
    talk: "Conversar sobre este proyecto",
    next: "Siguiente caso de estudio",
    breadcrumbHome: "Inicio",
    breadcrumbProjects: "Proyectos",
    links: { demo: "Ver demostración", code: "Código en GitHub", live: "Abrir la herramienta", site: "Ver sitio", page: "Ver página" },
  },
  about: {
    label: "Sobre mí",
    title: "Entender el problema antes de la solución",
    interestsTitle: "Intereses actuales",
    profilesTitle: "Perfiles",
  },
  education: {
    label: "Formación",
    title: "Formación y logros",
  },
  testimonials: {
    label: "Testimonios",
    title: "Lo que dicen sobre el trabajo",
  },
  contact: {
    label: "Contacto",
    title: "¿Hablamos de sistemas, datos y soluciones?",
    intro:
      "Estoy abierto a oportunidades en análisis de sistemas, análisis de datos y desarrollo, y a conversaciones sobre procesos que necesitan ser más confiables.",
    channels: { email: "Correo", linkedin: "LinkedIn", github: "GitHub", whatsapp: "WhatsApp", resume: "Currículum" },
    resumeValue: "Descargar PDF (portugués)",
    copied: "Correo copiado ✓",
    form: {
      name: "Nombre",
      namePlaceholder: "Tu nombre",
      email: "Correo electrónico",
      emailPlaceholder: "nombre@empresa.com",
      message: "Mensaje",
      messagePlaceholder: "Cuéntame un poco sobre la oportunidad, el sistema o el proceso.",
      submit: "Enviar mensaje",
      sending: "Enviando…",
      success: "Mensaje enviado. Te respondo pronto.",
      error: "No se pudo enviar ahora. Inténtalo de nuevo o usa el correo.",
      subject: "Contacto desde el portafolio (ES) — nicollasdev.com.br",
    },
  },
  footer: {
    home: "Inicio",
    projects: "Proyectos",
    contact: "Contacto",
  },
  notFound: {
    eyebrow: "Error",
    home: "Volver al inicio",
    title: "Página no encontrada",
    lead: "La dirección que buscabas no existe o fue movida.",
    projects: "Ver proyectos",
  },
};

export default es;
