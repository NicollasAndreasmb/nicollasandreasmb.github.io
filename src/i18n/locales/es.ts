/* ============================================================================
 * i18n/locales/es.ts
 * ----------------------------------------------------------------------------
 * Diccionario en español. Debe seguir exactamente la forma de pt.ts
 * (tipo Dictionary).
 * ============================================================================ */

import type { Dictionary } from "./pt";

const es: Dictionary = {
  meta: {
    homeTitle: "Nicollas Andreas | Analista de Sistemas y Datos · SQL, Automatización e Integración",
    homeDescription:
      "Nicollas Andreas — estudiante de Ciencias de la Computación con experiencia práctica en integración de sistemas, SQL, PostgreSQL y automatización de procesos. Enfocado en análisis de sistemas, análisis de datos y calidad de la información.",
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
    kicker: "Abierto a oportunidades · Jaboticabal, Brasil · remoto",
    roles: ["Analista de Sistemas", "Analista de Datos", "Desarrollador"],
    statement: ["Comprender sistemas. Interpretar datos.", "Anticipar problemas."],
    lead: "Estudiante de Ciencias de la Computación con experiencia práctica en integración de sistemas, bases de datos y automatización. Antes de construir una solución, busco entender el proceso: por dónde pasa la información, dónde se pierde o se contradice y qué puede salir mal en el camino.",
    focus: ["Análisis de Sistemas", "Inteligencia de Datos", "Automatización", "Integridad de la Información"],
    ctaProjects: "Ver proyectos",
    ctaResume: "Currículum (PDF, portugués)",
    ctaContact: "Contacto",
    status: "En actividad",
    facts: [
      { label: "Actual", value: "Agente de Registro", detail: "Certificación Digital · RV Unitas" },
      { label: "Formación", value: "Ciencias de la Computación", detail: "Centro Universitário Barão de Mauá" },
      { label: "Base técnica", value: "SQL · PostgreSQL · Python · APIs REST", detail: "" },
      { label: "Destacado", value: "Hack Barão 2026", detail: "2.º lugar general" },
    ],
  },
  profile: {
    label: "Perfil",
    title: "Cómo pienso y trabajo",
    intro:
      "Una solución es tan buena como la comprensión del problema que la originó. Mi trabajo sigue cuatro pasos, en este orden.",
    pillars: [
      {
        title: "Observar",
        lead: "Comprender sistemas, procesos y flujos de información.",
        detail: "Quién usa el sistema, de dónde viene cada dato y en qué etapa se crea, se modifica o se consulta.",
      },
      {
        title: "Analizar",
        lead: "Interpretar datos, identificar patrones e investigar inconsistencias.",
        detail:
          "Cruzar registros con SQL, comparar lo que dice el sistema con lo que realmente ocurre y entender la causa de la diferencia.",
      },
      {
        title: "Anticipar",
        lead: "Reconocer vulnerabilidades, posibles fallas y riesgos operativos.",
        detail:
          "Preguntar qué pasa cuando el dato llega incompleto, duplicado, desactualizado o de una fuente que no debería.",
      },
      {
        title: "Mejorar",
        lead: "Desarrollar soluciones y hacer los sistemas más confiables.",
        detail: "Automatizar lo repetitivo y convertir verificaciones manuales en reglas que el propio sistema garantiza.",
      },
    ],
    insightTitle: "Los sistemas los operan personas",
    insightText:
      "Me interesa entender cómo alguien lee una pantalla, interpreta un estado y decide el siguiente paso, porque muchas inconsistencias nacen ahí y no en el código. Estudiar el comportamiento humano me ayuda a diseñar flujos que reducen el margen de error en lugar de depender de la atención de quien los usa.",
  },
  areas: {
    label: "Áreas",
    title: "Áreas en las que trabajo",
    intro:
      "La programación atraviesa todas ellas, pero como herramienta: para investigar, integrar, automatizar y convertir información en resultados.",
    items: [
      {
        title: "Análisis de Sistemas",
        badge: "Práctica",
        description: "Entender cómo funciona un sistema, cómo se conecta con otros y dónde falla.",
        items: [
          "Levantamiento y análisis de requisitos",
          "Integración entre sistemas",
          "Modelado y organización de datos",
          "Arquitectura de aplicaciones",
          "Identificación de fallas e inconsistencias",
          "Análisis de procesos y flujos operativos",
        ],
      },
      {
        title: "Análisis de Datos",
        badge: "Práctica y estudio",
        description: "Hacer preguntas a los datos y verificar que las respuestas sean confiables antes de usarlas.",
        items: [
          "Consultas SQL",
          "Exploración e interpretación de datos",
          "Identificación de patrones e inconsistencias",
          "Tratamiento y calidad de datos",
          "Informes e indicadores",
          "Apoyo a la toma de decisiones",
        ],
      },
      {
        title: "Automatización e Inteligencia Operativa",
        badge: "Práctica",
        description: "Eliminar el trabajo repetitivo y las etapas donde el error manual es más probable.",
        items: [
          "Automatización de procesos",
          "Integración de APIs",
          "Desarrollo de herramientas internas",
          "Procesamiento de información",
          "Optimización de actividades operativas",
          "Reducción de errores manuales",
        ],
      },
      {
        title: "Integridad, Seguridad y Prevención",
        badge: "En desarrollo",
        description:
          "Área de interés y estudio que ya orienta decisiones en mis proyectos: datos correctos, accesos controlados y fallas previstas.",
        items: [
          "Integridad de la información",
          "Control de acceso",
          "Privacidad y protección de datos",
          "Identificación de vulnerabilidades",
          "Prevención de fallas operativas",
          "Trazabilidad y análisis de riesgos",
        ],
      },
    ],
  },
  experience: {
    label: "Experiencia",
    title: "Trayectoria profesional",
    jobs: [
      {
        title: "Agente de Registro — Certificación Digital",
        organization: "RV Unitas Administradora e Corretora de Seguros (corredora de seguros)",
        period: "Jul 2025 — actualidad",
        place: "Jaboticabal, Brasil · presencial",
        description:
          "Trabajo en los procesos de certificación digital (atención, validación documental y emisión) y, al mismo tiempo, en la capa técnica que sostiene esa operación: integración entre sistemas, organización de los datos y automatización de rutinas.",
        columns: [
          {
            title: "Datos y análisis",
            items: [
              "Consultas SQL y vistas en PostgreSQL",
              "Informes de renovaciones por estado, tipo e indicadores",
              "Identificación de registros duplicados",
              "Corrección de inconsistencias de clasificación",
              "Organización y tratamiento de información",
            ],
          },
          {
            title: "Sistemas y automatización",
            items: [
              "Implementación e integración del CRM",
              "Integración entre CRM, sistemas internos y aplicaciones web",
              "Desarrollo e integración de automatizaciones",
              "Captura y organización de leads del sitio institucional",
              "Herramientas internas de apoyo a la operación",
            ],
          },
        ],
        tags: ["PostgreSQL", "SQL", "CRM", "APIs REST", "Automatización"],
      },
      {
        title: "Desarrollador Full Stack y Soporte de TI",
        organization: "Maxcon Consórcios",
        period: "Ene 2025 — Jul 2025",
        place: "Ribeirão Preto, Brasil",
        description:
          "Desarrollo de herramientas que convierten reglas de negocio del consorcio en cálculos automáticos: un combinador de cartas de crédito que encuentra combinaciones de cuotas para el monto buscado y un control de inventario de cartas adjudicadas con cálculo del costo final. Participación desde el levantamiento de requisitos hasta el mantenimiento, con integración de APIs, bases de datos relacionales y automatizaciones en Python.",
        columns: [],
        tags: ["Python", "JavaScript", "SQL", "PHP", "APIs REST", "WordPress"],
      },
      {
        title: "Proyectos académicos, extensión y hackathons",
        organization: "Centro Universitário Barão de Mauá · Senac",
        period: "2019 — actualidad",
        place: "Académico y competencias",
        description:
          "Análisis de requisitos, modelado de datos, prototipado y desarrollo en equipos multidisciplinarios, siempre a partir de un problema real: atención en restaurantes (Kiosk by F.I.R.M.A.), negociación de insumos (BARGANHA) y gestión de clínicas ABA (L.U.M.E.).",
        columns: [],
        tags: ["Análisis de requisitos", "Figma", "Next.js", "React", "Supabase"],
      },
    ],
  },
  skills: {
    label: "Competencias",
    title: "Herramientas, por contexto de uso",
    intro:
      "Agrupadas por el tipo de problema que ayudan a resolver. El indicador muestra dónde se usó cada una, no un porcentaje de dominio.",
    levels: { 3: "Uso profesional", 2: "Proyectos propios o académicos", 1: "En estudio" },
    groups: {
      data: { title: "Datos y bases de datos", description: "Consultar, cruzar e interpretar información." },
      systems: { title: "Sistemas e integraciones", description: "Conectar aplicaciones y estructurar datos." },
      automation: { title: "Automatización", description: "Reducir trabajo repetitivo y errores manuales." },
      development: { title: "Desarrollo", description: "Construir las soluciones." },
      infra: { title: "Infraestructura y herramientas", description: "Versionar, empaquetar y prototipar." },
      method: { title: "Análisis y método", description: "Lo que viene antes del código." },
    },
    names: {
      restApis: "APIs REST",
      crm: "Integración con CRM",
      dataModeling: "Modelado de datos",
      architecture: "Arquitectura de sistemas",
      htmlCss: "HTML y CSS",
      git: "Git y GitHub",
      requirements: "Análisis de requisitos",
      processes: "Análisis de procesos",
      inconsistencies: "Tratamiento de inconsistencias",
      testing: "Pruebas automatizadas",
      ux: "UX y prototipado",
    },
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
    intro:
      "Soy Nicollas Andreas, estudiante de Ciencias de la Computación en el Centro Universitário Barão de Mauá y técnico en Informática por el Senac.",
    paragraphs: [
      "Empecé por el desarrollo de software, construyendo sitios, sistemas y automatizaciones para clientes y proyectos académicos.",
      "Con el tiempo me di cuenta de que la parte del trabajo que más me atrapa ocurre antes del código: descubrir por qué dos sistemas no coinciden sobre el mismo cliente, por qué un informe no cuadra o en qué etapa un registro se clasificó mal. Hoy, en el área de Certificación Digital, trabajo justamente en esa capa, con SQL, PostgreSQL, integración con CRM y automatización de rutinas.",
      "Por eso estoy orientando mi carrera hacia el análisis de sistemas y de datos, con especial atención a la calidad y la integridad de la información, la seguridad y la prevención de riesgos. También me interesan la psicología y el comportamiento humano, que ayudan a entender cómo las personas leen la información, usan las interfaces y toman decisiones dentro de un sistema.",
      "La programación sigue siendo una parte central de mi formación, pero como medio: para investigar, probar hipótesis y construir lo que hace que un proceso sea más confiable.",
    ],
    interestsTitle: "Intereses actuales",
    interests: [
      "Calidad de datos",
      "Análisis de procesos",
      "Seguridad de la información",
      "Privacidad",
      "Comportamiento humano",
      "Inteligencia operativa",
    ],
    profilesTitle: "Perfiles",
  },
  education: {
    label: "Formación",
    title: "Formación y logros",
    items: [
      { period: "Abr 2026", title: "Hack Barão 2026 — 2.º lugar general", detail: "Equipo F.I.R.M.A., con el proyecto BARGANHA.", tag: "Logro" },
      { period: "2024 — actualidad", title: "Licenciatura en Ciencias de la Computación", detail: "Centro Universitário Barão de Mauá · Ribeirão Preto, Brasil", tag: "Grado" },
      { period: "2021 — 2023", title: "Técnico en Informática", detail: "Senac", tag: "Técnico" },
      { period: "2024", title: "Laboratorio de Inteligencia Artificial y Visión por Computadora (PDI)", detail: "Centro Universitário Barão de Mauá", tag: "Investigación" },
      { period: "2025", title: "Hackathon Tecnología y Salud Mental", detail: "Centro Universitário Barão de Mauá", tag: "Hackathon" },
      { period: "2024", title: "Hackathon Tecnología en la Educación", detail: "Centro Universitário Barão de Mauá", tag: "Hackathon" },
    ],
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
