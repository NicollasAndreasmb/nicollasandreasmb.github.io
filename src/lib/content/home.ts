/* ============================================================================
 * lib/content/home.ts
 * ----------------------------------------------------------------------------
 * Conteúdo editável da home em src/content/home.json, com os quatro idiomas
 * (pt, en, es, ko) no mesmo arquivo. Os idiomas precisam ter a mesma
 * estrutura: mesma quantidade de experiências, áreas, competências e itens
 * de formação, com as mesmas datas, níveis e destaques. Só o texto muda.
 * ============================================================================ */

import { z } from "astro/zod";
import { langs, defaultLang } from "@/i18n/config";
import { homeSchema, parseContent, type HomeContent } from "./schema";
import raw from "../../content/home.json";

export type { HomeContent };

export const homeContent = parseContent(
  z.object({ pt: homeSchema, en: homeSchema, es: homeSchema, ko: homeSchema }),
  raw,
  "home.json",
);

const structure = (home: HomeContent) => ({
  facts: home.hero.facts.length,
  pillars: home.profile.pillars.length,
  areas: home.areas.items.map((item) => item.emphasis),
  jobs: home.experience.jobs.map((job) => [job.start, job.columns.length]),
  skills: home.skills.groups.map((group) => group.skills.map((skill) => skill.level)),
  education: home.education.items.map((item) => item.highlight),
});

const reference = JSON.stringify(structure(homeContent[defaultLang]));
for (const lang of langs) {
  if (JSON.stringify(structure(homeContent[lang])) !== reference) {
    throw new Error(
      `src/content/home.json: "${lang}" tem estrutura diferente de "${defaultLang}" ` +
        "(quantidade de itens, datas de início, níveis de competência ou destaques).",
    );
  }
}
