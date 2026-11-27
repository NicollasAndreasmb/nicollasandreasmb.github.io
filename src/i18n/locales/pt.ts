/* ============================================================================
 * i18n/locales/pt.ts
 * ----------------------------------------------------------------------------
 * Dicionário em português (idioma padrão e referência). Define a forma
 * (tipo Dictionary) que en.ts, es.ts e ko.ts precisam seguir: qualquer
 * chave ausente ou a mais nas traduções falha a verificação de tipos.
 *
 * Contém os textos de interface: títulos de seção, botões, rótulos,
 * metadados e formulário. O conteúdo editável no painel (perfil, áreas,
 * experiência, competências, sobre, formação e estudos de caso) fica em
 * src/content/ e é validado no build por src/lib/content/schema.ts.
 * ============================================================================ */

const pt = {
  meta: {
    homeTitle: "Nicollas Andreas | Analista de Sistemas",
    homeDescription:
      "Estudante de Ciência da Computação com experiência em integração de sistemas, SQL, PostgreSQL, APIs REST e automação de processos. Conheça meus projetos.",
    projectsTitle: "Projetos e estudos de caso | Nicollas Andreas",
    projectsDescription:
      "Estudos de caso de Nicollas Andreas: integração de sistemas, análise e qualidade de dados, automação de processos, modelagem de dados e aplicações web — profissionais, acadêmicos e pessoais.",
    caseTitle: "estudo de caso",
    notFoundTitle: "Página não encontrada | Nicollas Andreas",
    ogAlt: "Nicollas Andreas — Analista de Sistemas, Analista de Dados e Desenvolvedor",
    personDescription:
      "Estudante de Ciência da Computação com experiência em integração de sistemas, SQL, PostgreSQL e automação de processos, direcionando a carreira para análise de sistemas e análise de dados.",
  },
  a11y: {
    skip: "Pular para o conteúdo",
    mainNav: "Navegação principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    themeToLight: "Ativar tema claro",
    themeToDark: "Ativar tema escuro",
    language: "Idioma",
    toTop: "Voltar ao topo",
    prevProjects: "Projetos anteriores",
    nextProjects: "Próximos projetos",
    featured: "Projetos em destaque",
    filterBy: "Filtrar por tipo de projeto",
    projectList: "Lista de projetos",
    profileSummary: "Resumo profissional",
    focusAreas: "Áreas de foco",
    technologies: "Tecnologias",
    legend: "Legenda",
    caseSections: "Seções do estudo de caso",
    contactForm: "Formulário de contato",
    portraitAlt: "Retrato de Nicollas Andreas",
  },
  nav: {
    profile: "Perfil",
    areas: "Atuação",
    experience: "Experiência",
    projects: "Projetos",
    about: "Sobre",
    contact: "Contato",
  },
  hero: {
    ctaProjects: "Ver projetos",
    ctaResume: "Currículo (PDF)",
    ctaContact: "Contato",
  },
  profile: {
    label: "Perfil",
    title: "Como penso e atuo",
  },
  areas: {
    label: "Atuação",
    title: "Áreas em que trabalho",
  },
  experience: {
    label: "Experiência",
    title: "Trajetória profissional",
  },
  skills: {
    label: "Competências",
    title: "Ferramentas, por contexto de uso",
    levels: { 3: "Uso profissional", 2: "Projetos próprios ou acadêmicos", 1: "Em estudo" },
  },
  projects: {
    label: "Projetos",
    title: "Estudos de caso",
    intro:
      "Cada projeto parte de um problema concreto. Os estudos de caso mostram o contexto, a análise, as decisões técnicas e o que pode ser comprovado.",
    viewAll: "Ver todos os projetos →",
    pageOf: "{from}–{to} de {total}",
    categories: { professional: "Profissional", academic: "Acadêmico", personal: "Pessoal", experimental: "Experimental" },
    coverConfidential: "confidencial · sem capturas de tela",
    coverNoImage: "sem capturas de tela",
    all: "Todos",
    empty: "Nenhum projeto nesta categoria.",
  },
  projectsPage: {
    back: "← Início",
    eyebrow: "Portfólio",
    title: "Projetos e estudos de caso",
    lead: "Trabalhos profissionais, acadêmicos e pessoais, organizados pelo problema que resolvem. Cada estudo de caso separa o que foi analisado, o que foi decidido e o que pode ser comprovado.",
  },
  caseStudy: {
    back: "← Todos os projetos",
    eyebrow: "Estudo de caso",
    facts: { type: "Tipo", period: "Período", role: "Papel", status: "Situação" },
    blocks: {
      context: "Contexto",
      problem: "Problema identificado",
      objective: "Objetivo",
      analysis: "Análise realizada",
      solution: "Solução proposta",
      stack: "Tecnologias utilizadas",
      decisions: "Decisões técnicas",
      result: "Resultado comprovado",
      learnings: "Aprendizados",
    },
    confidential:
      "Experiência profissional descrita sem dados, telas ou nomes de clientes, por confidencialidade das informações da empresa.",
    noLink: "Sem link público",
    talk: "Conversar sobre este projeto",
    next: "Próximo estudo de caso",
    breadcrumbHome: "Início",
    breadcrumbProjects: "Projetos",
    links: { demo: "Ver demonstração", code: "Código no GitHub", live: "Ver ferramenta", site: "Ver site", page: "Ver página" },
  },
  about: {
    label: "Sobre",
    title: "Entender o problema antes da solução",
    interestsTitle: "Interesses atuais",
    profilesTitle: "Perfis",
  },
  education: {
    label: "Formação",
    title: "Formação e conquistas",
  },
  testimonials: {
    label: "Depoimentos",
    title: "O que dizem sobre o trabalho",
  },
  contact: {
    label: "Contato",
    title: "Vamos conversar sobre sistemas, dados e soluções?",
    intro:
      "Estou aberto a oportunidades em análise de sistemas, análise de dados e desenvolvimento, e a conversas sobre processos que precisam ficar mais confiáveis.",
    channels: { email: "E-mail", linkedin: "LinkedIn", github: "GitHub", whatsapp: "WhatsApp", resume: "Currículo" },
    resumeValue: "Baixar PDF",
    copied: "E-mail copiado ✓",
    form: {
      name: "Nome",
      namePlaceholder: "Seu nome",
      email: "E-mail",
      emailPlaceholder: "nome@empresa.com",
      message: "Mensagem",
      messagePlaceholder: "Conte um pouco sobre a oportunidade, o sistema ou o processo.",
      submit: "Enviar mensagem",
      sending: "Enviando…",
      success: "Mensagem enviada. Respondo em breve.",
      error: "Não foi possível enviar agora. Tente de novo ou use o e-mail ao lado.",
      subject: "Contato pelo portfólio — nicollasdev.com.br",
    },
  },
  footer: {
    home: "Início",
    projects: "Projetos",
    contact: "Contato",
  },
  notFound: {
    eyebrow: "Erro",
    home: "Voltar para o início",
    title: "Página não encontrada",
    lead: "O endereço que você procurou não existe ou foi movido.",
    projects: "Ver projetos",
  },
};

export type Dictionary = typeof pt;
export default pt;
