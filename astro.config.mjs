// ============================================================================
// astro.config.mjs
// ----------------------------------------------------------------------------
// Configuração do Astro. Cada página é pré-renderizada no build (HTML pronto
// para buscadores e carregamento rápido no Cloudflare Pages) e recebe apenas
// o JavaScript de que precisa. "format: file" gera /projetos.html e
// /projetos/insureflow.html, que o Cloudflare serve como /projetos e
// /projetos/insureflow, sem redirecionar para barra final. Scripts e estilos
// nunca são embutidos no HTML (assetsInlineLimit: 0), para que a CSP do
// public/_headers funcione sem 'unsafe-inline'.
// ============================================================================

import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://nicollasdev.com.br",
  trailingSlash: "never",
  prefetch: {
    prefetchAll: false,
    defaultStrategy: "hover",
  },
  image: {
    responsiveStyles: false,
  },
  build: {
    format: "file",
    inlineStylesheets: "never",
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404") && !page.endsWith("/projeto"),
    }),
  ],
});
