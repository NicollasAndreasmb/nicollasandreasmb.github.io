/* ============================================================================
 * data/site.ts
 * ----------------------------------------------------------------------------
 * Identidade e contatos que não mudam com o idioma. URL, nomes, currículo
 * e a chave pública do Turnstile (formulário de contato) ficam aqui; cargo,
 * empregador, e-mail, WhatsApp, perfis externos e "aberto a oportunidades" vêm de src/content/settings.json
 * (editável no painel). Textos traduzíveis ficam em src/i18n/locales e
 * src/content/home.
 * ============================================================================ */

import { settings } from "@/lib/content/settings";

export const site = {
  url: "https://nicollasdev.com.br",
  name: "Nicollas Andreas",
  fullName: "Nicollas Andreas Marques Barros",
  handle: "nicollasdev",
  location: { city: "Jaboticabal", region: "SP", country: "BR" },
  email: settings.email,
  whatsapp: settings.whatsapp,
  resume: "/assets/curriculo-nicollas-andreas.pdf",
  portrait: "/assets/img/nicollas-retrato.jpg",
  turnstileSiteKey: "0x4AAAAAAGV_yFvSECFKRnkc",
  employer: settings.employer,
  jobTitle: settings.jobTitle,
  openToWork: settings.openToWork,
  profiles: settings.profiles,
};

export function ogImageFor(lang: string): string {
  return lang === "pt" ? "/assets/og-image.png" : `/assets/og-image-${lang}.png`;
}
