/* ============================================================================
 * i18n/locales/pt.ts
 * ----------------------------------------------------------------------------
 * Dicionário em português (idioma padrão e referência). Define a forma
 * (tipo Dictionary) que en.ts, es.ts e ko.ts precisam seguir: qualquer
 * chave ausente ou a mais nas traduções falha a verificação de tipos.
 *
 * Contém textos de interface e todo o conteúdo da home (perfil, áreas,
 * experiência, competências, sobre, formação, contato). Os estudos de caso
 * ficam em src/content/projects/<idioma>.ts.
 * ============================================================================ */

const pt = {
  meta: {
    homeTitle: "Nicollas Andreas | Analista de Sistemas e Dados · SQL, Automação e Integração",
    homeDescription:
      "Nicollas Andreas — estudante de Ciência da Computação com experiência em integração de sistemas, SQL, PostgreSQL e automação de processos. Foco em análise de sistemas, análise de dados e qualidade da informação.",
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
    kicker: "Aberto a oportunidades · Jaboticabal, SP · remoto",
    roles: ["Analista de Sistemas", "Analista de Dados", "Desenvolvedor"],
    statement: ["Compreender sistemas. Interpretar dados.", "Antecipar problemas."],
    lead: "Estudante de Ciência da Computação com experiência prática em integração de sistemas, bancos de dados e automação. Antes de construir uma solução, procuro entender o processo: por onde a informação passa, onde ela se perde ou se contradiz e o que pode dar errado no caminho.",
    focus: ["Análise de Sistemas", "Inteligência de Dados", "Automação", "Integridade da Informação"],
    ctaProjects: "Ver projetos",
    ctaResume: "Currículo (PDF)",
    ctaContact: "Contato",
    status: "Em atividade",
    facts: [
      { label: "Atual", value: "Agente de Registro", detail: "Certificação Digital · RV Unitas" },
      { label: "Formação", value: "Ciência da Computação", detail: "Centro Universitário Barão de Mauá" },
      { label: "Base técnica", value: "SQL · PostgreSQL · Python · APIs REST", detail: "" },
      { label: "Destaque", value: "Hack Barão 2026", detail: "2º lugar geral" },
    ],
  },
  profile: {
    label: "Perfil",
    title: "Como penso e atuo",
    intro:
      "Uma solução só é tão boa quanto o entendimento do problema que a originou. Meu trabalho segue quatro movimentos, nessa ordem.",
    pillars: [
      {
        title: "Observar",
        lead: "Compreender sistemas, processos e fluxos de informação.",
        detail: "Quem usa o sistema, de onde vem cada dado e em que etapa ele é criado, alterado ou consultado.",
      },
      {
        title: "Analisar",
        lead: "Interpretar dados, identificar padrões e investigar inconsistências.",
        detail:
          "Cruzar registros com SQL, comparar o que o sistema diz com o que de fato acontece e entender a causa da divergência.",
      },
      {
        title: "Antecipar",
        lead: "Reconhecer vulnerabilidades, possíveis falhas e riscos operacionais.",
        detail:
          "Perguntar o que acontece quando o dado chega incompleto, duplicado, desatualizado ou de uma fonte que não deveria.",
      },
      {
        title: "Aprimorar",
        lead: "Desenvolver soluções e tornar os sistemas mais confiáveis.",
        detail: "Automatizar o que é repetitivo e transformar conferências manuais em regras que o próprio sistema garante.",
      },
    ],
    insightTitle: "Sistemas são operados por pessoas",
    insightText:
      "Me interessa entender como alguém lê uma tela, interpreta um status e decide o próximo passo, porque muitas inconsistências nascem nesse ponto e não no código. Estudar comportamento humano me ajuda a desenhar fluxos que reduzem a margem para erro em vez de depender da atenção de quem usa.",
  },
  areas: {
    label: "Atuação",
    title: "Áreas em que trabalho",
    intro:
      "A programação atravessa todas elas, mas como ferramenta: para investigar, integrar, automatizar e transformar informação em resultado.",
    items: [
      {
        title: "Análise de Sistemas",
        badge: "Prática",
        description: "Entender como um sistema funciona, como ele se conecta a outros e onde ele falha.",
        items: [
          "Levantamento e análise de requisitos",
          "Integração entre sistemas",
          "Modelagem e organização de dados",
          "Arquitetura de aplicações",
          "Identificação de falhas e inconsistências",
          "Análise de processos e fluxos operacionais",
        ],
      },
      {
        title: "Análise de Dados",
        badge: "Prática e estudo",
        description: "Fazer perguntas aos dados e verificar se as respostas são confiáveis antes de usá-las.",
        items: [
          "Consultas SQL",
          "Exploração e interpretação de dados",
          "Identificação de padrões e de inconsistências",
          "Tratamento e qualidade de dados",
          "Relatórios e indicadores",
          "Apoio à tomada de decisões",
        ],
      },
      {
        title: "Automação e Inteligência Operacional",
        badge: "Prática",
        description: "Tirar do caminho o trabalho repetitivo e as etapas em que o erro manual é mais provável.",
        items: [
          "Automação de processos",
          "Integração de APIs",
          "Desenvolvimento de ferramentas internas",
          "Processamento de informações",
          "Otimização de atividades operacionais",
          "Redução de erros manuais",
        ],
      },
      {
        title: "Integridade, Segurança e Prevenção",
        badge: "Em desenvolvimento",
        description:
          "Área de interesse e estudo, que já orienta decisões nos meus projetos: dados corretos, acessos controlados e falhas previstas.",
        items: [
          "Integridade das informações",
          "Controle de acesso",
          "Privacidade e proteção de dados",
          "Identificação de vulnerabilidades",
          "Prevenção de falhas operacionais",
          "Rastreabilidade e análise de riscos",
        ],
      },
    ],
  },
  experience: {
    label: "Experiência",
    title: "Trajetória profissional",
    jobs: [
      {
        title: "Agente de Registro — Certificação Digital",
        organization: "RV Unitas Administradora e Corretora de Seguros",
        period: "Jul 2025 — atual",
        place: "Jaboticabal, SP · presencial",
        description:
          "Atuo nos processos de certificação digital (atendimento, validação documental e emissão) e, ao mesmo tempo, na camada técnica que sustenta essa operação: integração entre sistemas, organização dos dados e automação de rotinas.",
        columns: [
          {
            title: "Dados e análise",
            items: [
              "Consultas SQL e views em PostgreSQL",
              "Relatórios de renovações por status, tipo e indicadores",
              "Identificação de registros duplicados",
              "Correção de inconsistências de classificação",
              "Organização e tratamento de informações",
            ],
          },
          {
            title: "Sistemas e automação",
            items: [
              "Implementação e integração do CRM",
              "Integração entre CRM, sistemas internos e aplicações web",
              "Desenvolvimento e integração de automações",
              "Captura e organização de leads do site institucional",
              "Ferramentas internas de apoio à operação",
            ],
          },
        ],
        tags: ["PostgreSQL", "SQL", "CRM", "APIs REST", "Automação"],
      },
      {
        title: "Desenvolvedor Full Stack e Suporte de TI",
        organization: "Maxcon Consórcios",
        period: "Jan 2025 — Jul 2025",
        place: "Ribeirão Preto, SP",
        description:
          "Desenvolvimento de ferramentas que traduzem regras de negócio do consórcio em cálculos automáticos: um combinador de cartas de crédito que encontra combinações de cotas para o valor procurado e um controle de estoque de cartas contempladas com cálculo do custo final. Participação do levantamento de requisitos à manutenção, com integração de APIs, bancos de dados relacionais e automações em Python.",
        columns: [],
        tags: ["Python", "JavaScript", "SQL", "PHP", "APIs REST", "WordPress"],
      },
      {
        title: "Projetos acadêmicos, extensão e hackathons",
        organization: "Centro Universitário Barão de Mauá · Senac",
        period: "2019 — atual",
        place: "Acadêmico e competições",
        description:
          "Análise de requisitos, modelagem de dados, prototipação e desenvolvimento em equipes multidisciplinares, sempre a partir de um problema real: atendimento em restaurantes (Kiosk by F.I.R.M.A.), negociação de insumos (BARGANHA) e gestão de clínicas ABA (L.U.M.E.).",
        columns: [],
        tags: ["Análise de requisitos", "Figma", "Next.js", "React", "Supabase"],
      },
    ],
  },
  skills: {
    label: "Competências",
    title: "Ferramentas, por contexto de uso",
    intro:
      "Agrupadas pelo tipo de problema que ajudam a resolver. O indicador mostra onde cada uma foi usada, não um percentual de domínio.",
    levels: { 3: "Uso profissional", 2: "Projetos próprios ou acadêmicos", 1: "Em estudo" },
    groups: {
      data: { title: "Dados e bancos de dados", description: "Consultar, cruzar e interpretar informação." },
      systems: { title: "Sistemas e integrações", description: "Conectar aplicações e estruturar dados." },
      automation: { title: "Automação", description: "Reduzir trabalho repetitivo e erro manual." },
      development: { title: "Desenvolvimento", description: "Construir as soluções." },
      infra: { title: "Infraestrutura e ferramentas", description: "Versionar, empacotar e prototipar." },
      method: { title: "Análise e método", description: "O que vem antes do código." },
    },
    names: {
      restApis: "APIs REST",
      crm: "Integração com CRM",
      dataModeling: "Modelagem de dados",
      architecture: "Arquitetura de sistemas",
      htmlCss: "HTML e CSS",
      git: "Git e GitHub",
      requirements: "Análise de requisitos",
      processes: "Análise de processos",
      inconsistencies: "Tratamento de inconsistências",
      testing: "Testes automatizados",
      ux: "UX e prototipação",
    },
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
    intro:
      "Sou Nicollas Andreas, estudante de Ciência da Computação no Centro Universitário Barão de Mauá e técnico em Informática pelo Senac.",
    paragraphs: [
      "Comecei pelo desenvolvimento de software, construindo sites, sistemas e automações para clientes e projetos acadêmicos.",
      "Com o tempo, percebi que a parte do trabalho que mais me prende acontece antes do código: descobrir por que dois sistemas discordam sobre o mesmo cliente, por que um relatório não fecha ou em que etapa um registro foi classificado errado. Hoje, no setor de Certificação Digital, trabalho exatamente nessa camada, com SQL, PostgreSQL, integração com CRM e automação de rotinas.",
      "Por isso estou direcionando a carreira para análise de sistemas e de dados, com atenção especial à qualidade e à integridade da informação, à segurança e à prevenção de riscos. Também me interesso por psicologia e comportamento humano, que ajudam a entender como as pessoas leem informações, usam interfaces e tomam decisões dentro de um sistema.",
      "A programação continua sendo parte central da minha formação, mas como meio: para investigar, testar hipóteses e construir o que torna um processo mais confiável.",
    ],
    interestsTitle: "Interesses atuais",
    interests: [
      "Qualidade de dados",
      "Análise de processos",
      "Segurança da informação",
      "Privacidade",
      "Comportamento humano",
      "Inteligência operacional",
    ],
    profilesTitle: "Perfis",
  },
  education: {
    label: "Formação",
    title: "Formação e conquistas",
    items: [
      { period: "Abr 2026", title: "Hack Barão 2026 — 2º lugar geral", detail: "Equipe F.I.R.M.A., com o projeto BARGANHA.", tag: "Conquista" },
      { period: "2024 — atual", title: "Bacharelado em Ciência da Computação", detail: "Centro Universitário Barão de Mauá · Ribeirão Preto, SP", tag: "Graduação" },
      { period: "2021 — 2023", title: "Técnico em Informática", detail: "Senac", tag: "Técnico" },
      { period: "2024", title: "Laboratório de Inteligência Artificial e Visão Computacional (PDI)", detail: "Centro Universitário Barão de Mauá", tag: "Pesquisa" },
      { period: "2025", title: "Hackathon Tecnologia e Saúde Mental", detail: "Centro Universitário Barão de Mauá", tag: "Hackathon" },
      { period: "2024", title: "Hackathon Tecnologia na Educação", detail: "Centro Universitário Barão de Mauá", tag: "Hackathon" },
    ],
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
