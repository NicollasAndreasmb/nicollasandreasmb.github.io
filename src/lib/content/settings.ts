/* ============================================================================
 * lib/content/settings.ts
 * ----------------------------------------------------------------------------
 * Configurações editáveis que não mudam com o idioma
 * (src/content/settings.json) e depoimentos (src/content/testimonials.json).
 * Depoimentos ficam no idioma em que o cliente escreveu e só aparecem com
 * approved: true, para que nenhum texto não confirmado vá ao ar.
 * ============================================================================ */

import { parseContent, settingsSchema, testimonialsSchema } from "./schema";
import settingsData from "../../content/settings.json";
import testimonialsData from "../../content/testimonials.json";

export const settings = parseContent(settingsSchema, settingsData, "settings.json");
export const testimonials = parseContent(testimonialsSchema, testimonialsData, "testimonials.json").items;
