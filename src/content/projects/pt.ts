/* ============================================================================
 * content/projects/pt.ts
 * ----------------------------------------------------------------------------
 * Textos dos estudos de caso em português (idioma de referência).
 * ============================================================================ */

import type { ProjectSlug } from "./base";
import type { ProjectText } from "./types";

const texts: Record<ProjectSlug, ProjectText> = {
  "integracao-automacao-processos": {
    title: "Integração de Sistemas e Automação de Processos",
    status: "Em andamento",
    year: "2025 – atual",
    role: "Agente de Registro — Certificação Digital",
    organization: "RV Unitas Administradora e Corretora de Seguros",
    areas: [
      "Dados",
      "Integração",
      "Processos"
    ],
    summary: "Consultas, relatórios e integrações que conectam CRM, sistemas internos e PostgreSQL para acompanhar renovações de certificados digitais e tratar inconsistências nos registros.",
    alt: "",
    context: "O setor de Certificação Digital lida com emissões, validações documentais e renovações de certificados. As informações de clientes e pedidos circulam entre CRM, sistemas internos, aplicações web e banco de dados, e precisam estar coerentes entre si para que o acompanhamento das renovações funcione.",
    problem: "Com informações distribuídas em mais de um sistema, surgiam registros duplicados e classificações divergentes, o que dificultava saber com segurança quais certificados estavam próximos da renovação e em qual situação estavam.",
    objective: "Centralizar informações, automatizar etapas operacionais e melhorar a consistência dos dados usados no acompanhamento das renovações.",
    analysis: [
      "Levantamento de como as informações circulam entre CRM, sistemas internos, site institucional e banco de dados.",
      "Consultas SQL para cruzar registros, localizar duplicidades e identificar classificações inconsistentes.",
      "Recortes das renovações por status e por tipo de certificado."
    ],
    solution: [
      "Integração entre CRM, sistemas internos e aplicações web, com APIs para a comunicação entre aplicações.",
      "Consultas, views e relatórios em PostgreSQL para acompanhamento das renovações, classificadas por status e tipo.",
      "Tratamento de registros duplicados e correção de inconsistências de classificação.",
      "Captura e organização de leads a partir do site institucional.",
      "Automação de etapas operacionais e dos fluxos de informação entre sistemas."
    ],
    stack: [
      "PostgreSQL",
      "SQL",
      "APIs REST",
      "Integração com CRM",
      "Automação de processos"
    ],
    decisions: null,
    result: null,
    learnings: null
  },
  "consulta-ibs-cbs": {
    title: "Consulta IBS/CBS",
    status: "Publicado · open source",
    year: "2026",
    role: "Autor — análise, arquitetura e desenvolvimento",
    organization: null,
    areas: [
      "Dados",
      "Qualidade da informação",
      "Privacidade"
    ],
    summary: "Consulta em lote da opção de empresas do Simples Nacional pelo regime regular do IBS e da CBS: recebe uma planilha de CNPJs e devolve a mesma planilha com o resultado de cada empresa.",
    alt: "",
    context: "A partir de 2027, empresas do Simples Nacional podem optar por recolher o IBS e a CBS pelo regime regular. Escritórios contábeis, corretoras e equipes comerciais precisam saber quais clientes fizeram essa opção.",
    problem: "O portal oficial consulta um CNPJ por vez e exige captcha, o que torna inviável conferir carteiras inteiras de clientes.",
    objective: "Automatizar a conferência de carteiras completas sem contornar nenhuma proteção, usando provedores de dados que expõem essa informação, e sem tirar conclusões que os dados não sustentam.",
    analysis: [
      "Planilhas reais raramente seguem um padrão: a aba, a linha do cabeçalho e as colunas de CNPJ mudam de arquivo para arquivo.",
      "Filiais compartilham a raiz do CNPJ com a matriz, e a opção pelo regime é da pessoa jurídica.",
      "Provedores de dados impõem limites de requisição e podem devolver informação desatualizada.",
      "Ausência de eventos na fonte não equivale a uma resposta negativa."
    ],
    solution: [
      "Leitura da planilha no navegador, com detecção automática da aba, do cabeçalho e das colunas de CNPJ, empresa e produtor.",
      "Plano de consultas com uma consulta por empresa: CNPJs duplicados são consultados uma vez e filiais reaproveitam o resultado da matriz.",
      "Fila que respeita o limite de cada provedor, pausa em respostas 429, tenta de novo com espera crescente e retoma o progresso se a aba for fechada.",
      "Devolução da mesma planilha, preservando valores, fórmulas e formatação, com colunas de IBS, CBS, status, fonte e data do dado."
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "ExcelJS",
      "Zod",
      "Vitest",
      "Playwright",
      "GitHub Actions"
    ],
    decisions: [
      "Conclusões prudentes: \"sem eventos\" nunca é tratado como \"não optou\", e dados antigos da fonte não geram conclusão.",
      "Privacidade por padrão: a planilha não sai do navegador e não há cookies nem rastreadores.",
      "Chaves de provedores pagos ficam apenas no servidor; o navegador envia somente o CNPJ.",
      "Validação de arquivos e de todas as respostas dos provedores com Zod; logs apenas com CNPJ mascarado.",
      "CSP com nonce por requisição, HSTS e demais cabeçalhos de segurança.",
      "Provedores intercambiáveis por variável de ambiente, incluindo um modo de demonstração sem rede."
    ],
    result: [
      "Aplicação publicada, com código aberto sob licença MIT.",
      "145 testes unitários e 10 testes de ponta a ponta executados no GitHub Actions a cada push.",
      "Em teste de carga documentado no repositório, atendeu 100 usuários simultâneos sem falhas."
    ],
    learnings: null
  },
  insureflow: {
    title: "InsureFlow",
    status: "Concluído",
    year: "2026",
    role: "Autor — análise, modelagem e desenvolvimento",
    organization: null,
    areas: [
      "Sistemas",
      "Modelagem de dados",
      "Integridade"
    ],
    summary: "Sistema de gestão para corretoras de seguros — clientes, apólices, parcelas, sinistros e auditoria — com as regras do negócio garantidas pela aplicação e pelo próprio banco de dados.",
    alt: "Dashboard do InsureFlow com indicadores da carteira de apólices",
    context: "Uma corretora acompanha centenas de apólices de várias seguradoras, cada uma com vigência, parcelas e, às vezes, sinistros em andamento.",
    problem: "Em planilhas e e-mails, renovações passam do prazo, parcelas atrasadas não são percebidas e não existe registro de quem alterou o quê.",
    objective: "Reunir a carteira em um só lugar e garantir as regras do negócio de forma que nenhuma via de escrita consiga burlá-las.",
    analysis: [
      "Modelagem do domínio em torno da apólice, que liga cliente, seguradora, modalidade e corretor e concentra coberturas, parcelas e sinistros.",
      "Mapeamento das transições de status válidas para apólices e sinistros, incluindo condições que dependem de datas.",
      "Identificação de dados que, se gravados à parte, poderiam divergir: comissão e situação de atraso das parcelas."
    ],
    solution: [
      "API REST em Laravel com SPA em Vue no mesmo domínio, autenticação por sessão (Sanctum) e três perfis com permissões aplicadas no backend.",
      "Parcelas geradas a partir do prêmio, com arredondamento controlado para que a soma sempre feche.",
      "Sinistros aceitos apenas dentro da vigência, com protocolo sequencial e histórico de status imutável.",
      "Trilha de auditoria de todas as operações, com usuário e campos alterados.",
      "Dashboard com indicadores calculados no banco e expiração automática diária das apólices vencidas."
    ],
    stack: [
      "PHP",
      "Laravel",
      "Vue 3",
      "PostgreSQL",
      "Docker",
      "PHPUnit",
      "Vitest"
    ],
    decisions: [
      "PostgreSQL como guardião das invariantes: CHECK constraints, índices únicos parciais, coluna gerada e triggers, cobertos por testes que tentam gravar dados inválidos.",
      "Comissão como coluna gerada (prêmio × taxa), para que o valor nunca diverja dos dados de origem.",
      "Situação \"atrasada\" derivada na consulta, nunca gravada, para não depender de um job que pode falhar.",
      "Transições de status definidas nos enums, como fonte única da máquina de estados.",
      "A API informa quais ações são possíveis em cada registro; o frontend não replica regras de negócio.",
      "Sessão em cookie HttpOnly com CSRF, sem tokens expostos ao JavaScript."
    ],
    result: [
      "Sistema completo e documentado (arquitetura, regras de domínio, decisões e segurança) com ambiente reproduzível em Docker.",
      "Testes automatizados no backend (PHPUnit) e no frontend (Vitest), incluindo testes de autorização por perfil."
    ],
    learnings: null
  },
  cotacore: {
    title: "CotaCore",
    status: "Em desenvolvimento",
    year: "2026",
    role: "Autor — arquitetura e desenvolvimento backend",
    organization: null,
    areas: [
      "Sistemas",
      "Modelagem de dados",
      "Regras de negócio"
    ],
    summary: "Plataforma para gestão operacional de cotas de consórcio: centraliza informações, organiza o estoque de cotas e apoia corretores na análise e combinação de oportunidades.",
    alt: "",
    context: "No segmento de consórcios, corretores trabalham com estoques de cotas que precisam ser organizados, analisados e combinados para atender ao valor de crédito que cada cliente procura.",
    problem: null,
    objective: "Centralizar as informações operacionais das cotas e estruturar as regras de gestão e combinação em uma aplicação preparada para evoluir.",
    analysis: null,
    solution: [
      "Aplicação em arquitetura Modular Monolith, com regras de negócio organizadas por módulo.",
      "APIs REST para comunicação entre módulos e serviços.",
      "Modelagem de dados para gestão de cotas e informações operacionais.",
      "Integração planejada com ferramentas de processamento e análise de dados em Python."
    ],
    stack: [
      "C#",
      "ASP.NET Core",
      "PostgreSQL",
      "APIs REST"
    ],
    decisions: [
      "Modular Monolith em vez de microsserviços: separação de responsabilidades sem o custo operacional de vários serviços.",
      "Arquitetura concebida para uma futura evolução como plataforma SaaS multi-tenant."
    ],
    result: null,
    learnings: null
  },
  "combinador-cartas-credito": {
    title: "Combinador de Cartas de Crédito",
    status: "Em produção",
    year: "2025",
    role: "Desenvolvedor full stack",
    organization: "Maxcon Consórcios",
    areas: [
      "Regras de negócio",
      "Processamento de dados"
    ],
    summary: "Ferramenta que gera combinações de cotas contempladas que atendem ao crédito procurado pelo cliente, com cálculo de valores e filtros, integrada ao site da empresa.",
    alt: "Tela do combinador de cartas de crédito",
    context: "A Maxcon trabalha com cartas de crédito de consórcio contempladas. Um cliente raramente encontra uma única carta com o valor exato de que precisa.",
    problem: "Encontrar, manualmente, quais cotas somadas chegam ao valor desejado é um trabalho combinatório lento e sujeito a erro.",
    objective: "Permitir que o próprio cliente encontre combinações de cotas que atendam ao valor procurado, a partir do catálogo disponível.",
    analysis: null,
    solution: [
      "Geração das combinações possíveis a partir do catálogo de cotas, com cálculo dos valores resultantes.",
      "Filtros interativos por valor.",
      "Integração ao site WordPress já existente da empresa."
    ],
    stack: [
      "JavaScript",
      "Python",
      "SQL",
      "HTML",
      "CSS",
      "WordPress"
    ],
    decisions: null,
    result: [
      "Ferramenta publicada e em uso no site da empresa."
    ],
    learnings: null
  },
  "kiosk-firma": {
    title: "Kiosk by F.I.R.M.A.",
    status: "Apresentado",
    year: "2026",
    role: "Desenvolvedor — equipe F.I.R.M.A.",
    organization: "Centro Universitário Barão de Mauá · Fábrica de Software III",
    areas: [
      "Requisitos",
      "Sistemas",
      "Experiência de uso"
    ],
    summary: "Sistema de atendimento e gestão para restaurantes, com módulos separados de atendimento e administração, criado a partir de uma necessidade observada no Riomar Oriental.",
    alt: "Capa do projeto Kiosk by F.I.R.M.A.",
    context: "Projeto da disciplina Fábrica de Software III, construído a partir de uma necessidade real observada no restaurante Riomar Oriental: modernizar o atendimento e a gestão.",
    problem: "O processo de pedidos precisava ser digitalizado para dar mais controle à operação e reduzir erros no atendimento.",
    objective: "Digitalizar o processo de pedidos e dar mais controle à operação, mantendo o uso simples para a equipe do restaurante.",
    analysis: [
      "Levantamento de requisitos com base na operação real do restaurante.",
      "Separação entre quem faz o pedido e quem administra o cardápio e a operação."
    ],
    solution: [
      "Módulo de atendimento para o cliente e módulo administrativo para a equipe.",
      "Banco de dados PostgreSQL via Supabase para pedidos, cardápio e operação."
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS"
    ],
    decisions: null,
    result: [
      "Projeto apresentado a professores, colegas e visitantes do curso."
    ],
    learnings: null
  },
  barganha: {
    title: "BARGANHA",
    status: "Protótipo · 2º lugar",
    year: "2026",
    role: "Desenvolvedor — equipe F.I.R.M.A.",
    organization: "Hack Barão 2026",
    areas: [
      "Dados para decisão",
      "Negociação"
    ],
    summary: "Plataforma que consolida a demanda de pequenos restaurantes para aumentar o poder de negociação com fornecedores. 2º lugar geral no Hack Barão 2026.",
    alt: "Capa do projeto BARGANHA",
    context: "Pequenos e médios restaurantes compram insumos em volumes baixos e, por isso, negociam em desvantagem em um mercado pressionado por custos, logística e desperdício.",
    problem: "Isoladamente, cada estabelecimento não tem volume nem informação suficientes para negociar preços melhores.",
    objective: "Aumentar o poder de negociação dos restaurantes e reduzir custos de aquisição, validando a ideia e o modelo de negócio no tempo do hackathon.",
    analysis: null,
    solution: [
      "Consolidação das demandas de vários estabelecimentos para negociar com fornecedores.",
      "Uso de dados e de inteligência artificial para apoiar a tomada de decisão nas negociações.",
      "Simulador interativo de economia."
    ],
    stack: [
      "React",
      "JavaScript",
      "IA aplicada"
    ],
    decisions: null,
    result: [
      "2º lugar geral no Hack Barão 2026 (abril de 2026), com o modelo de negócio apresentado à banca avaliadora."
    ],
    learnings: null
  },
  lume: {
    title: "L.U.M.E.",
    status: "Apresentado",
    year: "2026",
    role: "Desenvolvedor — projeto de extensão F.I.R.M.A.",
    organization: "Centro Universitário Barão de Mauá · Extensão 2026.2",
    areas: [
      "Análise de sistemas",
      "Arquitetura",
      "Isolamento de dados"
    ],
    summary: "Plataforma de gestão para clínicas de Análise do Comportamento Aplicada (ABA), com arquitetura multi-tenant e isolamento das informações de cada clínica.",
    alt: "",
    context: "Clínicas que trabalham com Análise do Comportamento Aplicada (ABA) precisam centralizar informações e organizar processos administrativos.",
    problem: null,
    objective: "Atender várias clínicas na mesma plataforma, mantendo os dados de cada uma separados e o processo de entrada de novas clínicas organizado.",
    analysis: [
      "Análise de requisitos e modelagem de dados voltadas às necessidades do segmento."
    ],
    solution: [
      "Arquitetura multi-tenant com separação lógica de dados e controle de contexto por organização.",
      "Mecanismos de configuração e inicialização de novas clínicas.",
      "Funcionalidades operacionais para gestão da plataforma."
    ],
    stack: [
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL"
    ],
    decisions: [
      "Multi-tenant com isolamento por contexto organizacional, priorizando segurança e manutenção."
    ],
    result: null,
    learnings: null
  },
  "estoque-financeiro": {
    title: "Sistema de Estoque Financeiro",
    status: "Em produção",
    year: "2025",
    role: "Desenvolvedor full stack",
    organization: "Maxcon Consórcios",
    areas: [
      "Consistência de dados",
      "Gestão operacional"
    ],
    summary: "Controle do estoque de cartas contempladas com soma automática de valores e cálculo do custo final, substituindo controles manuais.",
    alt: "Painel do sistema de estoque financeiro",
    context: "A gestão das cartas contempladas exigia controlar valores e custos de forma centralizada.",
    problem: "Somar valores e calcular custos manualmente, em planilhas, abre espaço para divergências entre o estoque real e o informado.",
    objective: "Manter os valores do estoque consistentes e fáceis de atualizar, com totais calculados automaticamente.",
    analysis: null,
    solution: [
      "Controle de estoque com soma automática de valores.",
      "Cálculo automático do custo final, integrado ao ambiente da empresa."
    ],
    stack: [
      "PHP",
      "SQL",
      "WordPress"
    ],
    decisions: null,
    result: [
      "Sistema publicado e em uso no site da empresa."
    ],
    learnings: null
  },
  "site-certificacao-digital": {
    title: "Site de Certificação Digital",
    status: "Publicado",
    year: "2024",
    role: "Design e desenvolvimento front-end",
    organization: "VLL",
    areas: [
      "Arquitetura de informação",
      "Captação"
    ],
    summary: "Site informativo de quatro páginas que explica a certificação digital e capta contatos de interessados por meio de formulário.",
    alt: "Página do site de certificação digital",
    context: "O cliente precisava explicar o que é certificação digital e captar contatos de potenciais interessados.",
    problem: null,
    objective: "Organizar a informação em poucas páginas claras e transformar visitas em contatos.",
    analysis: null,
    solution: [
      "Layout desenhado no Figma.",
      "Site informativo de quatro páginas com formulário de contato integrado."
    ],
    stack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Figma"
    ],
    decisions: null,
    result: [
      "Site publicado."
    ],
    learnings: null
  },
  "site-floricultura": {
    title: "Site Institucional de Floricultura",
    status: "Publicado",
    year: "2024",
    role: "Desenvolvedor WordPress",
    organization: "Bothânica Floricultura",
    areas: [
      "Presença digital"
    ],
    summary: "Site de quatro páginas com informações institucionais e catálogo para uma floricultura local.",
    alt: "Página inicial do site da floricultura",
    context: "A floricultura precisava de presença online própria para apresentar a marca e os produtos.",
    problem: null,
    objective: "Entregar um site institucional simples de manter, com identidade alinhada à marca.",
    analysis: null,
    solution: [
      "Site de quatro páginas em WordPress com informações institucionais e catálogo."
    ],
    stack: [
      "WordPress"
    ],
    decisions: null,
    result: [
      "Site publicado."
    ],
    learnings: null
  },
  "app-educacional-infantil": {
    title: "Aplicativo Educacional Infantil",
    status: "Protótipo",
    year: "2024",
    role: "UX/UI",
    organization: null,
    areas: [
      "Experiência de uso",
      "Prototipação"
    ],
    summary: "Protótipo navegável no Figma de um aplicativo que cobre as matérias gerais do ensino fundamental, pensado para o público infantil.",
    alt: "Telas do protótipo do aplicativo educacional",
    context: "Conceito para tornar o estudo das matérias do ensino fundamental mais atrativo para crianças.",
    problem: null,
    objective: "Criar uma interface intuitiva e lúdica, adequada a quem ainda está aprendendo a ler e navegar.",
    analysis: null,
    solution: [
      "Protótipo navegável no Figma cobrindo as matérias gerais, com foco em usabilidade infantil."
    ],
    stack: [
      "Figma"
    ],
    decisions: null,
    result: null,
    learnings: null
  }
};

export default texts;
