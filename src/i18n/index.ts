/* ============================================================================
 * i18n/index.ts
 * ----------------------------------------------------------------------------
 * Acesso aos dicionários por idioma e utilitários de tradução usados pelos
 * componentes. Todos os dicionários seguem o tipo Dictionary (pt.ts), então
 * uma tradução incompleta é erro de compilação, não texto faltando no site.
 * ============================================================================ */

import pt, { type Dictionary } from "./locales/pt";
import en from "./locales/en";
import es from "./locales/es";
import ko from "./locales/ko";
import type { Lang } from "./config";

export * from "./config";
export type { Dictionary };

const dictionaries: Record<Lang, Dictionary> = { pt, en, es, ko };

export function useTranslations(lang: Lang): Dictionary {
  return dictionaries[lang];
}

export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
}
