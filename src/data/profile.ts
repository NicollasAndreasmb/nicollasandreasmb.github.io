/* ============================================================================
 * data/profile.ts
 * ----------------------------------------------------------------------------
 * Estrutura da home que não muda com o idioma: ordem e marcação das áreas,
 * datas das experiências, níveis das competências e destaque da formação.
 * Os textos correspondentes ficam nos dicionários (src/i18n/locales).
 *
 * Competências: o nível indica ONDE a ferramenta foi usada, não um percentual
 * de domínio — 3 = uso profissional, 2 = projetos próprios ou acadêmicos,
 * 1 = em estudo. O primeiro elemento é o nome literal da tecnologia ou uma
 * chave de skills.names no dicionário (nomes que mudam com o idioma).
 * ============================================================================ */

import type { Dictionary } from "@/i18n";

export const areaMeta = [
  { letter: "A", emphasis: true },
  { letter: "B", emphasis: true },
  { letter: "C", emphasis: true },
  { letter: "D", emphasis: false },
] as const;

export const jobStarts = ["2025-07", "2025-01", "2019"] as const;

export const highlightedEducation = 0;

export type SkillLevel = 1 | 2 | 3;
type SkillNameKey = keyof Dictionary["skills"]["names"];
type GroupKey = keyof Dictionary["skills"]["groups"];

export interface SkillGroup {
  id: GroupKey;
  skills: [name: SkillNameKey | (string & {}), level: SkillLevel][];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "data",
    skills: [
      ["SQL", 3],
      ["PostgreSQL", 3],
      ["Python", 3],
      ["MySQL", 2],
      ["Pandas", 2],
      ["Matplotlib", 2],
      ["BigQuery", 2],
      ["Power BI", 2],
    ],
  },
  {
    id: "systems",
    skills: [
      ["crm", 3],
      ["restApis", 3],
      ["dataModeling", 2],
      ["architecture", 2],
      ["Supabase", 2],
      ["Laravel", 2],
      ["ASP.NET Core", 2],
    ],
  },
  {
    id: "automation",
    skills: [
      ["Python", 3],
      ["JavaScript", 3],
      ["TypeScript", 3],
      ["n8n", 1],
      ["Power Automate", 2],
    ],
  },
  {
    id: "development",
    skills: [
      ["JavaScript", 3],
      ["PHP", 3],
      ["htmlCss", 3],
      ["TypeScript", 3],
      ["React · Next.js", 2],
      ["Vue · Angular", 2],
      ["C#", 2],
      ["Java · C++", 1],
    ],
  },
  {
    id: "infra",
    skills: [
      ["git", 3],
      ["Figma", 3],
      ["Docker", 2],
      ["GitHub Actions", 2],
      ["Linux", 1],
    ],
  },
  {
    id: "method",
    skills: [
      ["requirements", 3],
      ["processes", 3],
      ["inconsistencies", 3],
      ["testing", 2],
      ["ux", 2],
    ],
  },
];

export function skillName(name: string, dict: Dictionary): string {
  return (dict.skills.names as Record<string, string>)[name] ?? name;
}
