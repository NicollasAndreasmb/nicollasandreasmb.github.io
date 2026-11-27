/* ============================================================================
 * content/projects/index.ts
 * ----------------------------------------------------------------------------
 * Junta a parte fixa de cada projeto (base.ts) com o texto do idioma pedido.
 * Usado pelas páginas e componentes; nenhum componente importa os arquivos
 * de idioma diretamente.
 * ============================================================================ */

import type { Lang } from "@/i18n/config";
import { projectBases } from "./base";
import type { Project, ProjectText } from "./types";
import pt from "./pt";
import en from "./en";
import es from "./es";
import ko from "./ko";

export * from "./types";
export { projectSlugs, type ProjectSlug } from "./base";

const texts = { pt, en, es, ko } satisfies Record<Lang, Record<string, ProjectText>>;

export function getProjects(lang: Lang): Project[] {
  return projectBases.map((base) => ({ ...base, ...texts[lang][base.slug] }));
}

export function getFeaturedProjects(lang: Lang): Project[] {
  return getProjects(lang).filter((project) => project.featured);
}
