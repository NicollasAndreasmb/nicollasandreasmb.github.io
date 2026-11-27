/* ============================================================================
 * data/site.ts
 * ----------------------------------------------------------------------------
 * Identidade e contatos que não mudam com o idioma: URL, nomes, e-mail,
 * WhatsApp, perfis externos, currículo e endpoint do formulário. Textos
 * traduzíveis ficam em src/i18n/locales.
 * ============================================================================ */

export const site = {
  url: "https://nicollasdev.com.br",
  name: "Nicollas Andreas",
  fullName: "Nicollas Andreas Marques Barros",
  handle: "nicollasdev",
  location: { city: "Jaboticabal", region: "SP", country: "BR" },
  email: "contatonicdev@gmail.com",
  whatsapp: { label: "+55 14 99181-7771", url: "https://wa.me/5514991817771" },
  resume: "/assets/curriculo-nicollas-andreas.pdf",
  portrait: "/assets/img/nicollas-retrato.jpg",
  formEndpoint: "https://formsubmit.co/contatonicdev@gmail.com",
  employer: "RV Unitas Administradora e Corretora de Seguros",
  jobTitle: "Agente de Registro",
  profiles: [
    { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/nicollas-andreas-marques-barros-131034263/", detail: "Nicollas Andreas Marques Barros" },
    { id: "github", label: "GitHub", url: "https://github.com/NicollasAndreasmb", detail: "NicollasAndreasmb" },
    { id: "huggingface", label: "Hugging Face", url: "https://huggingface.co/NicollasMarques", detail: "NicollasMarques" },
    { id: "figma", label: "Figma", url: "https://www.figma.com/@nicollasamb", detail: "@nicollasamb" },
  ],
} as const;

export function ogImageFor(lang: string): string {
  return lang === "pt" ? "/assets/og-image.png" : `/assets/og-image-${lang}.png`;
}
