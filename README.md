# Nicollas Andreas — Portfólio

Portfólio profissional de **Nicollas Andreas**: estudante de Ciência da
Computação, com experiência em integração de sistemas, SQL, PostgreSQL e
automação, direcionando a carreira para **análise de sistemas e análise de
dados**. Publicado em [nicollasdev.com.br](https://nicollasdev.com.br).

## Stack

- **[Astro 7](https://astro.build) + TypeScript (strict)**: páginas
  pré-renderizadas no build, uma por estudo de caso e por idioma, e só o
  JavaScript necessário em cada página
- **4 idiomas**: português (raiz), inglês (`/en`), espanhol (`/es`) e coreano
  (`/ko`), com hreflang, Open Graph e dados estruturados por idioma
- **astro:assets**: imagens em AVIF e WebP, em vários tamanhos
- **Fontes no próprio site** (`@fontsource`, só o subconjunto latino, ~70 KB);
  em coreano, o Hangul usa a fonte do sistema
- **@astrojs/sitemap**: sitemap gerado a partir das rotas
- **FormSubmit** (contato), **Plausible** (analytics)
- **Cloudflare Workers** (hospedagem estática; cabeçalhos de segurança e cache em `public/_headers`)
- **GitHub Actions**: checagem de tipos, build e validação a cada push e PR

## Estrutura

```
.
├── astro.config.mjs          Site, formato das URLs, prefetch, sitemap, sem inline de scripts (CSP)
├── tsconfig.json             TypeScript strict + alias @/ → src/
├── public/                   _headers (CSP/cache), robots.txt, manifest, og-image por idioma, currículo
├── scripts/validate.mjs      Valida dist/: links, âncoras, CSP, páginas × idiomas, hreflang, sitemap
└── src/
    ├── i18n/
    │   ├── config.ts         Idiomas, rotas localizadas (/projetos, /en/projects, /es/proyectos, /ko/projects)
    │   ├── index.ts          useTranslations(lang), format()
    │   └── locales/          pt.ts (referência e tipo Dictionary), en.ts, es.ts, ko.ts
    ├── content/projects/
    │   ├── base.ts           Parte fixa: slug, tipo, imagem, links, pendências
    │   ├── pt.ts en.ts es.ts ko.ts   Texto de cada estudo de caso por idioma
    │   ├── types.ts          Project, ProjectText, blocos do estudo de caso
    │   └── index.ts          getProjects(lang), getFeaturedProjects(lang)
    ├── data/
    │   ├── site.ts           Identidade, contatos, perfis
    │   ├── profile.ts        Estrutura da home independente de idioma (níveis, datas…)
    │   └── testimonials.ts   Depoimentos (só os aprovados aparecem)
    ├── views/                HomePage, ProjectsPage, CasePage (recebem lang)
    ├── pages/
    │   ├── index.astro, projetos.astro, projetos/[slug].astro     português (raiz)
    │   ├── [lang]/index.astro, [lang]/[section].astro, [lang]/[section]/[slug].astro   en, es, ko
    │   ├── projeto.astro     compatibilidade com links antigos (projeto.html?p=)
    │   └── 404.astro
    ├── layouts/BaseLayout.astro   <head> com SEO, hreflang e JSON-LD; cabeçalho; rodapé
    ├── components/           Header, LanguageSwitcher, Footer, SectionHead, ProjectCard, Icon, home/*
    ├── scripts/              TypeScript do navegador: tema, navegação, carrossel, filtros, contato
    ├── assets/               Retrato e capas de projeto (otimizados no build)
    ├── lib/images.ts
    └── styles/global.css     Design tokens, temas, responsividade, ajustes para coreano
```

## Desenvolvimento

Requer **Node.js 22.12+** (`.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # verificação de tipos (astro check)
npm run build      # gera dist/
npm run validate   # valida dist/
npm run ci         # check + build + validate
```

## Publicar no Cloudflare Workers (plano gratuito)

O site é servido como arquivos estáticos por um Worker, configurado em
`wrangler.jsonc` (pasta `dist`, `public/_headers` e página 404 própria).

1. Cloudflare → **Workers & Pages → Create → Import a repository** e
   selecione este repositório.
2. **Build command:** `npm run build` · **Deploy command:** `npx wrangler deploy`.
3. Em **Variables**, defina `NODE_VERSION = 22` para o build.
4. Em **Settings → Domains & Routes**, adicione `nicollasdev.com.br` (e `www`).
   O domínio precisa estar com o DNS na Cloudflare. O `www` redireciona para o
   domínio raiz por uma Redirect Rule da Cloudflare (ver `docs/ROADMAP.md`).
5. Cada push na `main` publica a nova versão. O GitHub Actions (`ci.yml`)
   apenas valida; não publica.

Deploy manual, sem integração com o Git: `npm run build && npx wrangler deploy`.

Rotas no servidor (por exemplo, um endpoint próprio para o formulário) podem
ser adicionadas depois com o adapter `@astrojs/cloudflare`, sem reescrever as
páginas.

## Como manter o conteúdo

| O que mudar | Onde |
| --- | --- |
| Textos da home e da interface | `src/i18n/locales/<idioma>.ts` |
| Estudos de caso | `src/content/projects/<idioma>.ts` (+ `base.ts` para links e imagem) |
| Projetos em destaque na home | `featured: true` em `content/projects/base.ts` |
| Capa de um projeto | arquivo em `src/assets/projects/` + campo `image` em `base.ts` |
| Níveis de competências, datas | `src/data/profile.ts` |
| Contatos e perfis | `src/data/site.ts` |
| Depoimentos | `src/data/testimonials.ts` (`approved: true`) |
| Cores, fontes e espaçamentos | `:root` e `.theme-light` em `src/styles/global.css` |
| Novo serviço externo (script, fonte, formulário) | CSP em `public/_headers` |
| Currículo | substituir `public/assets/curriculo-nicollas-andreas.pdf` |

### Estudos de caso

Cada projeto segue a mesma sequência: contexto, problema identificado,
objetivo, análise realizada, solução proposta, tecnologias, decisões
técnicas, resultado comprovado e aprendizados. Blocos `null` não aparecem.
O campo `pending` registra o que falta complementar, e `npm run validate`
lista essas pendências.

Regra: nenhum resultado, métrica ou funcionalidade é inventado. Só entra em
"Resultado comprovado" o que pode ser verificado.

### Traduções

`pt.ts` é a referência: ele define o tipo `Dictionary`, e `en.ts`, `es.ts` e
`ko.ts` precisam ter exatamente as mesmas chaves. O mesmo vale para os
estudos de caso (`Record<ProjectSlug, ProjectText>`). Uma tradução faltando
quebra `npm run check` em vez de aparecer vazia no site.

Para adicionar um idioma: inclua o código em `langs` e `langMeta`
(`src/i18n/config.ts`), o segmento da listagem em `projectsSegment`, o
código em `prefixedLangs`, um dicionário em `locales/` e os textos em
`content/projects/`.

O currículo em PDF existe só em português; as versões traduzidas indicam
isso no botão.

### Competências

O nível indica onde a ferramenta foi usada (3 = uso profissional,
2 = projetos próprios ou acadêmicos, 1 = em estudo), nunca um percentual.

## Contato

- **E-mail:** contatonicdev@gmail.com
- **GitHub:** [NicollasAndreasmb](https://github.com/NicollasAndreasmb)
- **LinkedIn:** [Nicollas Andreas Marques Barros](https://www.linkedin.com/in/nicollas-andreas-marques-barros-131034263/)
