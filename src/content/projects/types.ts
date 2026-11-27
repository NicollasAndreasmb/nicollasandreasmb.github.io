/* ============================================================================
 * content/projects/types.ts
 * ----------------------------------------------------------------------------
 * Tipos dos estudos de caso. Cada projeto tem uma parte que não depende do
 * idioma (ProjectBase: slug, tipo, imagem, links, pendências) e uma parte
 * textual (ProjectText) escrita em cada idioma em content/projects/<lang>.ts.
 *
 * Blocos do estudo de caso, nesta ordem: context, problem, objective,
 * analysis, solution, stack, decisions, result, learnings. Um bloco null não
 * aparece no site. Regra de conteúdo: nada é inventado — "result" só recebe
 * o que pode ser verificado.
 * ============================================================================ */

export type Category = "professional" | "academic" | "personal" | "experimental";
export type LinkKind = "demo" | "code" | "live" | "site" | "page";

export interface ProjectLink {
  kind: LinkKind;
  url: `https://${string}`;
}

export interface ProjectBase {
  slug: string;
  category: Category;
  featured: boolean;
  confidential: boolean;
  /** Nome do arquivo em src/assets/projects/ (otimizado no build). */
  image: string | null;
  links: ProjectLink[];
  /** O que o autor ainda precisa complementar (listado por `npm run validate`). */
  pending: string[];
}

export interface ProjectText {
  title: string;
  status: string;
  year: string;
  role: string;
  organization: string | null;
  areas: string[];
  summary: string;
  alt: string;
  context: string | null;
  problem: string | null;
  objective: string | null;
  analysis: string[] | null;
  solution: string[] | null;
  stack: string[];
  decisions: string[] | null;
  result: string[] | null;
  learnings: string[] | null;
}

export type Project = ProjectBase & ProjectText;

export const caseBlocks = [
  "context",
  "problem",
  "objective",
  "analysis",
  "solution",
  "stack",
  "decisions",
  "result",
  "learnings",
] as const satisfies ReadonlyArray<keyof ProjectText>;

export type CaseBlock = (typeof caseBlocks)[number];
