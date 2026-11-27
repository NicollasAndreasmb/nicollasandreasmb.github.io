/* ============================================================================
 * content/projects/es.ts
 * ----------------------------------------------------------------------------
 * Textos de los casos de estudio en español. Mismas claves y hechos que
 * pt.ts: traducir, nunca agregar afirmaciones que el original no hace.
 * ============================================================================ */

import type { ProjectSlug } from "./base";
import type { ProjectText } from "./types";

const texts: Record<ProjectSlug, ProjectText> = {
  "integracao-automacao-processos": {
    title: "Integración de Sistemas y Automatización de Procesos",
    status: "En curso",
    year: "2025 – actualidad",
    role: "Agente de Registro — Certificación Digital",
    organization: "RV Unitas Administradora e Corretora de Seguros",
    areas: ["Datos", "Integración", "Procesos"],
    summary:
      "Consultas, informes e integraciones que conectan el CRM, los sistemas internos y PostgreSQL para dar seguimiento a las renovaciones de certificados digitales y corregir inconsistencias en los registros.",
    alt: "",
    context:
      "El área de Certificación Digital gestiona emisiones, validaciones documentales y renovaciones de certificados. La información de clientes y pedidos circula entre el CRM, los sistemas internos, las aplicaciones web y la base de datos, y debe ser coherente para que el seguimiento de las renovaciones funcione.",
    problem:
      "Con la información distribuida en más de un sistema, aparecían registros duplicados y clasificaciones divergentes, lo que dificultaba saber con certeza qué certificados estaban próximos a renovarse y en qué estado se encontraban.",
    objective:
      "Centralizar la información, automatizar etapas operativas y mejorar la consistencia de los datos usados en el seguimiento de las renovaciones.",
    analysis: [
      "Relevamiento de cómo circula la información entre el CRM, los sistemas internos, el sitio institucional y la base de datos.",
      "Consultas SQL para cruzar registros, localizar duplicados e identificar clasificaciones inconsistentes.",
      "Desgloses de las renovaciones por estado y por tipo de certificado.",
    ],
    solution: [
      "Integración entre el CRM, los sistemas internos y las aplicaciones web, con APIs para la comunicación entre aplicaciones.",
      "Consultas, vistas e informes en PostgreSQL para el seguimiento de las renovaciones, clasificadas por estado y tipo.",
      "Tratamiento de registros duplicados y corrección de inconsistencias de clasificación.",
      "Captura y organización de leads desde el sitio institucional.",
      "Automatización de etapas operativas y de los flujos de información entre sistemas.",
    ],
    stack: ["PostgreSQL", "SQL", "APIs REST", "Integración con CRM", "Automatización de procesos"],
    decisions: null,
    result: null,
    learnings: null,
  },
  "consulta-ibs-cbs": {
    title: "Consulta IBS/CBS",
    status: "Publicado · código abierto",
    year: "2026",
    role: "Autor — análisis, arquitectura y desarrollo",
    organization: null,
    areas: ["Datos", "Calidad de la información", "Privacidad"],
    summary:
      "Consulta masiva de la opción de empresas brasileñas del Simples Nacional por el régimen regular del IBS y la CBS: recibe una planilla de CNPJ (identificación fiscal) y devuelve la misma planilla con el resultado de cada empresa.",
    alt: "",
    context:
      "A partir de 2027, las empresas del régimen Simples Nacional de Brasil pueden optar por pagar los nuevos tributos IBS y CBS en el régimen regular. Estudios contables, corredoras y equipos comerciales necesitan saber qué clientes tomaron esa opción.",
    problem:
      "El portal oficial consulta un CNPJ a la vez y exige captcha, lo que hace inviable verificar carteras completas de clientes.",
    objective:
      "Automatizar la verificación de carteras completas sin eludir ninguna protección, usando proveedores de datos que exponen esa información, y sin sacar conclusiones que los datos no respaldan.",
    analysis: [
      "Las planillas reales rara vez siguen un patrón: la hoja, la fila del encabezado y las columnas de CNPJ cambian de un archivo a otro.",
      "Las sucursales comparten la raíz del CNPJ con la casa matriz, y la opción por el régimen es de la persona jurídica.",
      "Los proveedores de datos imponen límites de solicitudes y pueden devolver información desactualizada.",
      "La ausencia de eventos en la fuente no equivale a una respuesta negativa.",
    ],
    solution: [
      "Lectura de la planilla en el navegador, con detección automática de la hoja, el encabezado y las columnas de CNPJ, empresa y responsable.",
      "Plan de consultas con una consulta por empresa: los CNPJ duplicados se consultan una vez y las sucursales reutilizan el resultado de la casa matriz.",
      "Cola que respeta el límite de cada proveedor, se pausa ante respuestas 429, reintenta con espera creciente y retoma el progreso si se cierra la pestaña.",
      "Devolución de la misma planilla, preservando valores, fórmulas y formato, con columnas de IBS, CBS, estado, fuente y fecha del dato.",
    ],
    stack: ["Next.js", "TypeScript", "ExcelJS", "Zod", "Vitest", "Playwright", "GitHub Actions"],
    decisions: [
      "Conclusiones prudentes: \"sin eventos\" nunca se interpreta como \"no optó\", y los datos antiguos de la fuente no generan conclusiones.",
      "Privacidad por defecto: la planilla no sale del navegador y no hay cookies ni rastreadores.",
      "Las claves de proveedores pagos quedan solo en el servidor; el navegador envía únicamente el CNPJ.",
      "Validación de archivos y de todas las respuestas de los proveedores con Zod; los logs solo contienen el CNPJ enmascarado.",
      "CSP con nonce por solicitud, HSTS y demás encabezados de seguridad.",
      "Proveedores intercambiables por variable de entorno, incluido un modo de demostración sin red.",
    ],
    result: [
      "Aplicación publicada, con código abierto bajo licencia MIT.",
      "145 pruebas unitarias y 10 pruebas de extremo a extremo ejecutadas en GitHub Actions en cada push.",
      "En una prueba de carga documentada en el repositorio, atendió a 100 usuarios simultáneos sin fallas.",
    ],
    learnings: null,
  },
  insureflow: {
    title: "InsureFlow",
    status: "Finalizado",
    year: "2026",
    role: "Autor — análisis, modelado y desarrollo",
    organization: null,
    areas: ["Sistemas", "Modelado de datos", "Integridad"],
    summary:
      "Sistema de gestión para corredoras de seguros — clientes, pólizas, cuotas, siniestros y auditoría — con las reglas del negocio garantizadas por la aplicación y por la propia base de datos.",
    alt: "Panel de InsureFlow con los indicadores de la cartera",
    context:
      "Una corredora da seguimiento a cientos de pólizas de varias aseguradoras, cada una con su vigencia, cuotas y, a veces, siniestros en curso.",
    problem:
      "Con planillas y correos, las renovaciones vencen, las cuotas atrasadas pasan desapercibidas y no queda registro de quién modificó qué.",
    objective:
      "Reunir la cartera en un solo lugar y garantizar las reglas del negocio de forma que ninguna vía de escritura pueda eludirlas.",
    analysis: [
      "Modelado del dominio en torno a la póliza, que vincula cliente, aseguradora, ramo y corredor y concentra coberturas, cuotas y siniestros.",
      "Mapeo de las transiciones de estado válidas para pólizas y siniestros, incluidas las condiciones que dependen de fechas.",
      "Identificación de datos que, si se guardaran por separado, podrían divergir: comisión y estado de atraso de las cuotas.",
    ],
    solution: [
      "API REST en Laravel con SPA en Vue en el mismo dominio, autenticación por sesión (Sanctum) y tres perfiles con permisos aplicados en el backend.",
      "Cuotas generadas a partir de la prima, con redondeo controlado para que la suma siempre cierre.",
      "Siniestros aceptados solo dentro de la vigencia, con número de protocolo secuencial e historial de estados inmutable.",
      "Registro de auditoría de todas las operaciones, con usuario y campos modificados.",
      "Panel con indicadores calculados en la base de datos y vencimiento automático diario de las pólizas vencidas.",
    ],
    stack: ["PHP", "Laravel", "Vue 3", "PostgreSQL", "Docker", "PHPUnit", "Vitest"],
    decisions: [
      "PostgreSQL como guardián de las invariantes: restricciones CHECK, índices únicos parciales, columna generada y triggers, cubiertos por pruebas que intentan grabar datos inválidos.",
      "Comisión como columna generada (prima × tasa), para que el valor nunca diverja de los datos de origen.",
      "Estado \"atrasado\" derivado en la consulta, nunca grabado, para no depender de un proceso que puede fallar.",
      "Transiciones de estado definidas en los enums, como fuente única de la máquina de estados.",
      "La API indica qué acciones son posibles en cada registro; el frontend no replica reglas de negocio.",
      "Sesión en cookie HttpOnly con protección CSRF, sin tokens expuestos a JavaScript.",
    ],
    result: [
      "Sistema completo y documentado (arquitectura, reglas de dominio, decisiones y seguridad) con entorno reproducible en Docker.",
      "Pruebas automatizadas en el backend (PHPUnit) y en el frontend (Vitest), incluidas pruebas de autorización por perfil.",
    ],
    learnings: null,
  },
  cotacore: {
    title: "CotaCore",
    status: "En desarrollo",
    year: "2026",
    role: "Autor — arquitectura y desarrollo backend",
    organization: null,
    areas: ["Sistemas", "Modelado de datos", "Reglas de negocio"],
    summary:
      "Plataforma para la gestión operativa de cuotas de consorcio: centraliza la información, organiza el inventario de cuotas y ayuda a los corredores a analizar y combinar oportunidades.",
    alt: "",
    context:
      "En el mercado de consorcios, los corredores trabajan con inventarios de cuotas que deben organizarse, analizarse y combinarse para alcanzar el monto de crédito que busca cada cliente.",
    problem: null,
    objective:
      "Centralizar la información operativa de las cuotas y estructurar las reglas de gestión y combinación en una aplicación preparada para evolucionar.",
    analysis: null,
    solution: [
      "Aplicación con arquitectura Modular Monolith, con las reglas de negocio organizadas por módulo.",
      "APIs REST para la comunicación entre módulos y servicios.",
      "Modelado de datos para la gestión de cuotas e información operativa.",
      "Integración prevista con herramientas de procesamiento y análisis de datos en Python.",
    ],
    stack: ["C#", "ASP.NET Core", "PostgreSQL", "APIs REST"],
    decisions: [
      "Modular Monolith en lugar de microservicios: separación de responsabilidades sin el costo operativo de varios servicios.",
      "Arquitectura pensada para una futura evolución hacia una plataforma SaaS multi-tenant.",
    ],
    result: null,
    learnings: null,
  },
  "combinador-cartas-credito": {
    title: "Combinador de Cartas de Crédito",
    status: "En producción",
    year: "2025",
    role: "Desarrollador full stack",
    organization: "Maxcon Consórcios",
    areas: ["Reglas de negocio", "Procesamiento de datos"],
    summary:
      "Herramienta que genera combinaciones de cuotas de consorcio adjudicadas que alcanzan el crédito buscado por el cliente, con cálculo de valores y filtros, integrada al sitio de la empresa.",
    alt: "Pantalla del combinador de cartas de crédito",
    context:
      "Maxcon trabaja con cartas de crédito de consorcio adjudicadas. Es raro que un cliente encuentre una sola carta con el valor exacto que necesita.",
    problem: "Encontrar manualmente qué cuotas suman el valor deseado es un trabajo combinatorio lento y propenso a errores.",
    objective:
      "Permitir que el propio cliente encuentre combinaciones de cuotas que alcancen el valor buscado, a partir del catálogo disponible.",
    analysis: null,
    solution: [
      "Generación de las combinaciones posibles a partir del catálogo de cuotas, con cálculo de los valores resultantes.",
      "Filtros interactivos por valor.",
      "Integración al sitio WordPress existente de la empresa.",
    ],
    stack: ["JavaScript", "Python", "SQL", "HTML", "CSS", "WordPress"],
    decisions: null,
    result: ["Herramienta publicada y en uso en el sitio de la empresa."],
    learnings: null,
  },
  "kiosk-firma": {
    title: "Kiosk by F.I.R.M.A.",
    status: "Presentado",
    year: "2026",
    role: "Desarrollador — equipo F.I.R.M.A.",
    organization: "Centro Universitário Barão de Mauá · Fábrica de Software III",
    areas: ["Requisitos", "Sistemas", "Experiencia de uso"],
    summary:
      "Sistema de atención y gestión para restaurantes, con módulos separados de atención y administración, creado a partir de una necesidad observada en Riomar Oriental.",
    alt: "Portada del proyecto Kiosk by F.I.R.M.A.",
    context:
      "Proyecto de la asignatura Fábrica de Software III, construido a partir de una necesidad real observada en el restaurante Riomar Oriental: modernizar la atención y la gestión.",
    problem: "El proceso de pedidos debía digitalizarse para dar más control a la operación y reducir errores en la atención.",
    objective: "Digitalizar el proceso de pedidos y dar más control a la operación, manteniendo un uso sencillo para el equipo del restaurante.",
    analysis: [
      "Levantamiento de requisitos basado en la operación real del restaurante.",
      "Separación entre quien hace el pedido y quien administra el menú y la operación.",
    ],
    solution: [
      "Módulo de atención para el cliente y módulo administrativo para el equipo.",
      "Base de datos PostgreSQL mediante Supabase para pedidos, menú y operación.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    decisions: null,
    result: ["Proyecto presentado a profesores, compañeros y visitantes."],
    learnings: null,
  },
  barganha: {
    title: "BARGANHA",
    status: "Prototipo · 2.º lugar",
    year: "2026",
    role: "Desarrollador — equipo F.I.R.M.A.",
    organization: "Hack Barão 2026",
    areas: ["Datos para decidir", "Negociación"],
    summary:
      "Plataforma que consolida la demanda de pequeños restaurantes para aumentar su poder de negociación con los proveedores. 2.º lugar general en el Hack Barão 2026.",
    alt: "Portada del proyecto BARGANHA",
    context:
      "Los restaurantes pequeños y medianos compran insumos en volúmenes bajos y, por eso, negocian en desventaja en un mercado presionado por costos, logística y desperdicio.",
    problem: "Por separado, cada negocio no tiene volumen ni información suficientes para negociar mejores precios.",
    objective:
      "Aumentar el poder de negociación de los restaurantes y reducir los costos de compra, validando la idea y el modelo de negocio en el tiempo del hackathon.",
    analysis: null,
    solution: [
      "Consolidación de la demanda de varios negocios para negociar con proveedores.",
      "Uso de datos e inteligencia artificial para apoyar la toma de decisiones en las negociaciones.",
      "Simulador interactivo de ahorro.",
    ],
    stack: ["React", "JavaScript", "IA aplicada"],
    decisions: null,
    result: ["2.º lugar general en el Hack Barão 2026 (abril de 2026), con el modelo de negocio presentado al jurado."],
    learnings: null,
  },
  lume: {
    title: "L.U.M.E.",
    status: "Presentado",
    year: "2026",
    role: "Desarrollador — proyecto de extensión F.I.R.M.A.",
    organization: "Centro Universitário Barão de Mauá · Extensión 2026.2",
    areas: ["Análisis de sistemas", "Arquitectura", "Aislamiento de datos"],
    summary:
      "Plataforma de gestión para clínicas de Análisis Conductual Aplicado (ABA), con arquitectura multi-tenant y aislamiento de la información de cada clínica.",
    alt: "",
    context:
      "Las clínicas que trabajan con Análisis Conductual Aplicado (ABA) necesitan centralizar información y organizar procesos administrativos.",
    problem: null,
    objective:
      "Atender a varias clínicas en la misma plataforma, manteniendo separados los datos de cada una y organizado el ingreso de nuevas clínicas.",
    analysis: ["Análisis de requisitos y modelado de datos orientados a las necesidades del sector."],
    solution: [
      "Arquitectura multi-tenant con separación lógica de datos y control de contexto por organización.",
      "Mecanismos de configuración e inicialización de nuevas clínicas.",
      "Funcionalidades operativas para la gestión de la plataforma.",
    ],
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    decisions: ["Multi-tenant con aislamiento por contexto organizacional, priorizando seguridad y mantenibilidad."],
    result: null,
    learnings: null,
  },
  "estoque-financeiro": {
    title: "Sistema de Inventario Financiero",
    status: "En producción",
    year: "2025",
    role: "Desarrollador full stack",
    organization: "Maxcon Consórcios",
    areas: ["Consistencia de datos", "Gestión operativa"],
    summary:
      "Control del inventario de cartas adjudicadas con suma automática de valores y cálculo del costo final, en reemplazo de controles manuales.",
    alt: "Panel del sistema de inventario financiero",
    context: "La gestión de las cartas adjudicadas exigía controlar valores y costos de forma centralizada.",
    problem:
      "Sumar valores y calcular costos manualmente, en planillas, deja margen para diferencias entre el inventario real y el informado.",
    objective: "Mantener los valores del inventario consistentes y fáciles de actualizar, con totales calculados automáticamente.",
    analysis: null,
    solution: [
      "Control de inventario con suma automática de valores.",
      "Cálculo automático del costo final, integrado al entorno de la empresa.",
    ],
    stack: ["PHP", "SQL", "WordPress"],
    decisions: null,
    result: ["Sistema publicado y en uso en el sitio de la empresa."],
    learnings: null,
  },
  "site-certificacao-digital": {
    title: "Sitio de Certificación Digital",
    status: "Publicado",
    year: "2024",
    role: "Diseño y desarrollo front-end",
    organization: "VLL",
    areas: ["Arquitectura de información", "Captación"],
    summary:
      "Sitio informativo de cuatro páginas que explica la certificación digital y capta contactos de interesados mediante un formulario.",
    alt: "Página del sitio de certificación digital",
    context: "El cliente necesitaba explicar qué es la certificación digital y captar contactos de posibles interesados.",
    problem: null,
    objective: "Organizar la información en pocas páginas claras y convertir visitas en contactos.",
    analysis: null,
    solution: ["Diseño creado en Figma.", "Sitio informativo de cuatro páginas con formulario de contacto integrado."],
    stack: ["HTML", "CSS", "JavaScript", "Figma"],
    decisions: null,
    result: ["Sitio publicado."],
    learnings: null,
  },
  "site-floricultura": {
    title: "Sitio Institucional de Floristería",
    status: "Publicado",
    year: "2024",
    role: "Desarrollador WordPress",
    organization: "Bothânica Floricultura",
    areas: ["Presencia digital"],
    summary: "Sitio de cuatro páginas con información institucional y catálogo para una floristería local.",
    alt: "Página de inicio del sitio de la floristería",
    context: "La floristería necesitaba presencia propia en internet para presentar la marca y los productos.",
    problem: null,
    objective: "Entregar un sitio institucional fácil de mantener, con una identidad alineada a la marca.",
    analysis: null,
    solution: ["Sitio de cuatro páginas en WordPress con información institucional y catálogo."],
    stack: ["WordPress"],
    decisions: null,
    result: ["Sitio publicado."],
    learnings: null,
  },
  "app-educacional-infantil": {
    title: "Aplicación Educativa Infantil",
    status: "Prototipo",
    year: "2024",
    role: "UX/UI",
    organization: null,
    areas: ["Experiencia de uso", "Prototipado"],
    summary:
      "Prototipo navegable en Figma de una aplicación que cubre las materias generales de la educación primaria, pensada para niños.",
    alt: "Pantallas del prototipo de la aplicación educativa",
    context: "Concepto para hacer más atractivo el estudio de las materias de primaria para los niños.",
    problem: null,
    objective: "Crear una interfaz intuitiva y lúdica, adecuada para quienes todavía están aprendiendo a leer y navegar.",
    analysis: null,
    solution: ["Prototipo navegable en Figma con las materias generales, enfocado en la usabilidad infantil."],
    stack: ["Figma"],
    decisions: null,
    result: null,
    learnings: null,
  },
};

export default texts;
