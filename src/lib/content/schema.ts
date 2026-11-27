/* ============================================================================
 * lib/content/schema.ts
 * ----------------------------------------------------------------------------
 * Contrato do conteúdo editável em src/content/ (o mesmo que o painel em
 * /admin grava). Todo JSON passa por estes esquemas no build: campo
 * faltando, tipo errado ou idioma ausente fazem o build falhar com o nome do
 * arquivo e do campo.
 * ============================================================================ */

import { z } from "astro/zod";
import { langs, type Lang } from "@/i18n/config";

const text = z.string().refine((value) => value.trim().length > 0, "não pode ficar vazio");
const optionalText = z.preprocess(
  (value) => (value === undefined || (typeof value === "string" && value.trim() === "") ? null : value),
  text.nullable(),
);
const optionalList = z.preprocess(
  (value) => (value === undefined || (Array.isArray(value) && value.length === 0) ? null : value),
  z.array(text).nullable(),
);
/** Largura aproximada no resultado de busca: Hangul/CJK ocupam duas posições. */
export const displayWidth = (value: string) =>
  [...value].reduce((width, char) => width + (/[ᄀ-ᇿ　-鿿가-힯＀-￯]/.test(char) ? 2 : 1), 0);
export const metaDescriptionMax = 160;

const httpsUrl =z.url().refine((value) => value.startsWith("https://"), "precisa começar com https://");

export const categories = ["professional", "academic", "personal", "experimental"] as const;
export const linkKinds = ["demo", "code", "live", "site", "page"] as const;

export const projectTextSchema = z.object({
  title: text,
  status: text,
  year: text,
  role: text,
  organization: optionalText,
  areas: z.array(text),
  summary: text,
  description: optionalText.refine(
    (value) => value === null || displayWidth(value) <= metaDescriptionMax,
    `descrição para buscadores acima de ${metaDescriptionMax} caracteres (em coreano, cerca de 80)`,
  ),
  alt: z.string().default(""),
  context: optionalText,
  problem: optionalText,
  objective: optionalText,
  analysis: optionalList,
  solution: optionalList,
  stack: z.array(text),
  decisions: optionalList,
  result: optionalList,
  learnings: optionalList,
});

export const projectBaseSchema = z.object({
  order: z.number().int().positive(),
  category: z.enum(categories),
  featured: z.boolean(),
  confidential: z.boolean(),
  image: z.preprocess((value) => (value === undefined || value === "" ? null : value), z.string().nullable()),
  links: z.array(z.object({ kind: z.enum(linkKinds), url: httpsUrl })).default([]),
  pending: z.array(text).default([]),
});

export const projectFileSchema = z.object({
  pt: projectBaseSchema.extend(projectTextSchema.shape),
  en: projectTextSchema,
  es: projectTextSchema,
  ko: projectTextSchema,
});

export const homeSchema = z.object({
  hero: z.object({
    availability: text,
    location: text,
    roles: z.array(text).min(1),
    statement: z.tuple([text, text]),
    lead: text,
    focus: z.array(text),
    status: text,
    facts: z.array(z.object({ label: text, value: text, detail: z.string().default("") })),
  }),
  profile: z.object({
    intro: text,
    pillars: z.array(z.object({ title: text, lead: text, detail: text })),
    insightTitle: text,
    insightText: text,
  }),
  areas: z.object({
    intro: text,
    items: z.array(
      z.object({ title: text, badge: text, emphasis: z.boolean(), description: text, items: z.array(text) }),
    ),
  }),
  experience: z.object({
    jobs: z.array(
      z.object({
        title: text,
        organization: text,
        period: text,
        start: z.string().regex(/^\d{4}(-\d{2})?$/, "use AAAA ou AAAA-MM"),
        place: text,
        description: text,
        columns: z.array(z.object({ title: text, items: z.array(text) })).default([]),
        tags: z.array(text).default([]),
      }),
    ),
  }),
  skills: z.object({
    intro: text,
    groups: z.array(
      z.object({
        title: text,
        description: text,
        skills: z.array(z.object({ name: text, level: z.union([z.literal(1), z.literal(2), z.literal(3)]) })),
      }),
    ),
  }),
  about: z.object({
    intro: text,
    paragraphs: z.array(text).min(1),
    interests: z.array(text),
  }),
  education: z.object({
    items: z.array(z.object({ period: text, title: text, detail: text, tag: text, highlight: z.boolean().default(false) })),
  }),
});

export const settingsSchema = z.object({
  openToWork: z.boolean(),
  jobTitle: text,
  employer: text,
  email: z.email(),
  whatsapp: z.object({ label: text, url: httpsUrl }),
  profiles: z
    .array(z.object({ id: text, label: text, url: httpsUrl, detail: text }))
    .refine((list) => ["linkedin", "github"].every((id) => list.some((p) => p.id === id)), "precisa ter os perfis linkedin e github"),
});

export const testimonialsSchema = z.object({
  items: z
    .array(z.object({ quote: z.string().default(""), author: text, role: z.string().default(""), approved: z.boolean() }))
    .refine((list) => list.every((item) => !item.approved || item.quote.trim()), "depoimento aprovado precisa de texto"),
});

export type ProjectText = z.infer<typeof projectTextSchema>;
export type ProjectBase = z.infer<typeof projectBaseSchema>;
export type HomeContent = z.infer<typeof homeSchema>;
export type Settings = z.infer<typeof settingsSchema>;
export type Testimonial = z.infer<typeof testimonialsSchema>["items"][number];

export function parseContent<T extends z.ZodType>(schema: T, data: unknown, file: string): z.infer<T> {
  const result = schema.safeParse(data);
  if (!result.success) throw new Error(`Conteúdo inválido em src/content/${file}:\n${z.prettifyError(result.error)}`);
  return result.data;
}

export function perLang<T>(build: (lang: Lang) => T): Record<Lang, T> {
  return Object.fromEntries(langs.map((lang) => [lang, build(lang)])) as Record<Lang, T>;
}
