/* ============================================================================
 * i18n/index.ts
 * ----------------------------------------------------------------------------
 * Acesso aos textos por idioma. Cada dicionário junta os textos de interface
 * (src/i18n/locales, tipo UiDictionary definido em pt.ts, verificado em
 * compilação) com o conteúdo editável da home (src/content/home, validado
 * no build). Os componentes leem tudo por useTranslations.
 * ============================================================================ */

import pt, { type Dictionary as UiDictionary } from "./locales/pt";
import en from "./locales/en";
import es from "./locales/es";
import ko from "./locales/ko";
import { langs, type Lang } from "./config";
import { homeContent, type HomeContent } from "@/lib/content/home";

export * from "./config";

export type Dictionary = UiDictionary & HomeContent;

const ui: Record<Lang, UiDictionary> = { pt, en, es, ko };

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function merge(base: Record<string, unknown>, extra: Record<string, unknown>): Record<string, unknown> {
  const out = { ...base };
  for (const [key, value] of Object.entries(extra)) {
    out[key] = isObject(value) && isObject(out[key]) ? merge(out[key], value) : value;
  }
  return out;
}

const dictionaries = Object.fromEntries(
  langs.map((lang) => [lang, merge(ui[lang], homeContent[lang]) as Dictionary]),
) as Record<Lang, Dictionary>;

export function useTranslations(lang: Lang): Dictionary {
  return dictionaries[lang];
}

export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
}
