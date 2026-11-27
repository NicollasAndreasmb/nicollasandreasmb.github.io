/* ============================================================================
 * i18n/config.ts
 * ----------------------------------------------------------------------------
 * Idiomas do site e rotas localizadas. Português (pt-BR) é o idioma padrão e
 * fica na raiz; os demais ficam sob prefixo (/en, /es, /ko). Cada página
 * informa suas versões equivalentes ("alternates"), usadas no seletor de
 * idioma e nas tags hreflang.
 * ============================================================================ */

export const langs = ["pt", "en", "es", "ko"] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = "pt";

export const langMeta: Record<Lang, { label: string; short: string; htmlLang: string; ogLocale: string }> = {
  pt: { label: "Português", short: "PT", htmlLang: "pt-BR", ogLocale: "pt_BR" },
  en: { label: "English", short: "EN", htmlLang: "en", ogLocale: "en_US" },
  es: { label: "Español", short: "ES", htmlLang: "es", ogLocale: "es_ES" },
  ko: { label: "한국어", short: "KO", htmlLang: "ko", ogLocale: "ko_KR" },
};

const projectsSegment: Record<Lang, string> = {
  pt: "projetos",
  en: "projects",
  es: "proyectos",
  ko: "projects",
};

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (langs as readonly string[]).includes(value);
}

export function projectsSegmentOf(lang: Lang): string {
  return projectsSegment[lang];
}

export const routes = {
  home: (lang: Lang) => (lang === defaultLang ? "/" : `/${lang}`),
  projects: (lang: Lang) => (lang === defaultLang ? "" : `/${lang}`) + `/${projectsSegment[lang]}`,
  project: (lang: Lang, slug: string) => `${routes.projects(lang)}/${slug}`,
  anchor: (lang: Lang, id: string) => (lang === defaultLang ? `/#${id}` : `/${lang}#${id}`),
};

export type Alternates = Record<Lang, string>;

export function alternatesFor(build: (lang: Lang) => string): Alternates {
  return Object.fromEntries(langs.map((lang) => [lang, build(lang)])) as Alternates;
}

/** Idiomas servidos pelas rotas dinâmicas src/pages/[lang] (todos menos o padrão). */
export const prefixedLangs = ["en", "es", "ko"] as const satisfies readonly Lang[];
export type PrefixedLang = (typeof prefixedLangs)[number];
