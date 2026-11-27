// ============================================================================
// astro.config.mjs
// ----------------------------------------------------------------------------
// Configuração do Astro. Cada página é pré-renderizada no build (HTML pronto
// para buscadores e carregamento rápido no Cloudflare Workers) e recebe apenas
// o JavaScript de que precisa. "format: file" gera /projetos.html e
// /projetos/insureflow.html, que o Cloudflare serve como /projetos e
// /projetos/insureflow, sem redirecionar para barra final. O sitemap sai em
// /sitemap-index.xml (referenciado no robots.txt e no BaseLayout) e deixa de
// fora as páginas noindex. Scripts e estilos
// nunca são embutidos no HTML (assetsInlineLimit: 0), para que a CSP do
// public/_headers funcione sem 'unsafe-inline'.
// ============================================================================

import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

const noindexPaths = new Set(["/404", "/projeto"]);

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
      filter: (page) => !noindexPaths.has(new URL(page).pathname),
    }),
  ],
});
