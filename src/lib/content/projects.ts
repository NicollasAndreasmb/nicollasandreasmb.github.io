/* ============================================================================
 * lib/content/projects.ts
 * ----------------------------------------------------------------------------
 * Estudos de caso: um arquivo por projeto em src/content/projects/<slug>.json,
 * com os quatro idiomas (pt, en, es, ko). A parte que não depende do idioma
 * (ordem, tipo, imagem, links, pendências) fica em "pt". Blocos do estudo de
 * caso, nesta ordem: caseBlocks. Um bloco vazio não aparece no site. Regra de
 * conteúdo: nada é inventado — "result" só recebe o que pode ser verificado.
 * ============================================================================ */

import type { Lang } from "@/i18n/config";
import { parseContent, perLang, projectFileSchema, type ProjectBase, type ProjectText } from "./schema";

export type { ProjectBase, ProjectText };
export type Category = ProjectBase["category"];
export type LinkKind = ProjectBase["links"][number]["kind"];
export type ProjectSlug = string;
export type Project = ProjectBase & ProjectText & { slug: ProjectSlug };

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

const files = import.meta.glob<unknown>("../../content/projects/*.json", { eager: true, import: "default" });

const entries = Object.entries(files)
  .map(([path, data]) => {
    const slug = path.split("/").pop()!.replace(/\.json$/, "");
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error(`Nome de arquivo inválido: src/content/projects/${slug}.json`);
    return { slug, ...parseContent(projectFileSchema, data, `projects/${slug}.json`) };
  })
  .sort((a, b) => a.pt.order - b.pt.order);

const orders = entries.map((entry) => entry.pt.order);
if (new Set(orders).size !== orders.length) throw new Error("src/content/projects: dois projetos com o mesmo 'order'");

const byLang = perLang((lang) =>
  entries.map(({ slug, pt, ...others }): Project => {
    const { order, category, featured, confidential, image, links, pending, ...ptText } = pt;
    const text = lang === "pt" ? ptText : (others as Record<Exclude<Lang, "pt">, ProjectText>)[lang];
    return { slug, order, category, featured, confidential, image, links, pending, ...text };
  }),
);

export const projectSlugs: ProjectSlug[] = entries.map((entry) => entry.slug);

export function getProjects(lang: Lang): Project[] {
  return byLang[lang];
}

export function getFeaturedProjects(lang: Lang): Project[] {
  return getProjects(lang).filter((project) => project.featured);
}
