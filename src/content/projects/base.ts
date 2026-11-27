/* ============================================================================
 * content/projects/base.ts
 * ----------------------------------------------------------------------------
 * Parte dos projetos que não depende do idioma, na ordem de exibição. Para
 * adicionar um projeto: inclua-o aqui e escreva seu texto em pt.ts, en.ts,
 * es.ts e ko.ts (a verificação de tipos exige os quatro).
 * ============================================================================ */

import type { ProjectBase } from "./types";

export const projectSlugs = [
  "integracao-automacao-processos",
  "consulta-ibs-cbs",
  "insureflow",
  "cotacore",
  "combinador-cartas-credito",
  "kiosk-firma",
  "barganha",
  "lume",
  "estoque-financeiro",
  "site-certificacao-digital",
  "site-floricultura",
  "app-educacional-infantil"
] as const;

export type ProjectSlug = (typeof projectSlugs)[number];

export const projectBases: (ProjectBase & { slug: ProjectSlug })[] = [
  {
    slug: "integracao-automacao-processos",
    category: "professional",
    featured: true,
    confidential: true,
    image: null,
    links: [],
    pending: [
      "Decisões técnicas (por que views, como as integrações foram desenhadas)",
      "Resultado comprovado (ex.: volume de registros tratados, tempo economizado)",
      "Aprendizados"
    ]
  },
  {
    slug: "consulta-ibs-cbs",
    category: "personal",
    featured: true,
    confidential: false,
    image: null,
    links: [
      {
        kind: "demo",
        url: "https://consulta-ibs-cbs.vercel.app"
      },
      {
        kind: "code",
        url: "https://github.com/NicollasAndreasmb/consulta-ibs-cbs-public"
      }
    ],
    pending: [
      "Aprendizados",
      "Imagem de capa (captura da tela de resultado)"
    ]
  },
  {
    slug: "insureflow",
    category: "personal",
    featured: true,
    confidential: false,
    image: "insureflow.jpg",
    links: [
      {
        kind: "code",
        url: "https://github.com/NicollasAndreasmb/insureflow"
      }
    ],
    pending: [
      "Aprendizados"
    ]
  },
  {
    slug: "cotacore",
    category: "personal",
    featured: false,
    confidential: false,
    image: null,
    links: [],
    pending: [
      "Problema identificado (qual dor operacional originou o projeto)",
      "Análise realizada",
      "Resultado e estágio atual",
      "Aprendizados",
      "Link do repositório (se for público) e imagem de capa"
    ]
  },
  {
    slug: "combinador-cartas-credito",
    category: "professional",
    featured: true,
    confidential: false,
    image: "maxcon-combinador.jpg",
    links: [
      {
        kind: "live",
        url: "https://www.maxconconsorcios.com.br/busque-cotas-imoveis/"
      }
    ],
    pending: [
      "Análise realizada (como o espaço de combinações foi limitado, critérios de ordenação)",
      "Decisões técnicas",
      "Aprendizados"
    ]
  },
  {
    slug: "kiosk-firma",
    category: "academic",
    featured: true,
    confidential: false,
    image: "kiosk.jpg",
    links: [],
    pending: [
      "Decisões técnicas",
      "Aprendizados",
      "Problema validado com o restaurante (confirmar descrição)"
    ]
  },
  {
    slug: "barganha",
    category: "academic",
    featured: true,
    confidential: false,
    image: "barganha.jpg",
    links: [],
    pending: [
      "Análise realizada",
      "Decisões técnicas",
      "Aprendizados"
    ]
  },
  {
    slug: "lume",
    category: "academic",
    featured: false,
    confidential: false,
    image: null,
    links: [],
    pending: [
      "Problema identificado",
      "Resultado",
      "Aprendizados",
      "Imagem de capa"
    ]
  },
  {
    slug: "estoque-financeiro",
    category: "professional",
    featured: false,
    confidential: false,
    image: "maxcon-estoque.jpg",
    links: [
      {
        kind: "page",
        url: "https://www.maxconconsorcios.com.br/cartas-contempladas/"
      }
    ],
    pending: [
      "Análise realizada",
      "Decisões técnicas",
      "Aprendizados"
    ]
  },
  {
    slug: "site-certificacao-digital",
    category: "professional",
    featured: false,
    confidential: false,
    image: "vll-certificacao.jpg",
    links: [
      {
        kind: "site",
        url: "https://vllnet.com.br/"
      }
    ],
    pending: [
      "Problema identificado",
      "Decisões técnicas",
      "Aprendizados"
    ]
  },
  {
    slug: "site-floricultura",
    category: "professional",
    featured: false,
    confidential: false,
    image: "floricultura.jpg",
    links: [
      {
        kind: "site",
        url: "https://bothanicafloricultura.com/"
      }
    ],
    pending: [
      "Problema identificado",
      "Aprendizados"
    ]
  },
  {
    slug: "app-educacional-infantil",
    category: "experimental",
    featured: false,
    confidential: false,
    image: "projeto-educacional.jpg",
    links: [],
    pending: [
      "Origem do projeto (confirmar se foi o Hackathon Tecnologia na Educação 2024)",
      "Resultado",
      "Aprendizados"
    ]
  }
];
