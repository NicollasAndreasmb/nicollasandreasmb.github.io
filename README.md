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
- **Formulário de contato**: rota `/api/contact` no Worker (`worker/index.ts`), protegida por **Cloudflare Turnstile**, que repassa a mensagem ao **FormSubmit**
- **Plausible** (analytics)
- **Cloudflare Workers** (hospedagem estática; cabeçalhos de segurança e cache em `public/_headers`)
- **GitHub Actions**: checagem de tipos, build e validação a cada push e PR
- **Sveltia CMS** em `/admin`: painel para editar o conteúdo, salvo como commit no GitHub

## Estrutura

```
.
├── astro.config.mjs          Site, formato das URLs, prefetch, sitemap, sem inline de scripts (CSP)
├── tsconfig.json             TypeScript strict + alias @/ → src/
├── public/                   _headers (CSP/cache), robots.txt, manifest, og-image por idioma, currículo
│   └── admin/                Painel (Sveltia CMS): index.html e config.yml
├── scripts/validate.mjs      Valida dist/: links, âncoras, CSP, páginas × idiomas, hreflang, sitemap
└── src/
    ├── i18n/
    │   ├── config.ts         Idiomas, rotas localizadas (/projetos, /en/projects, /es/proyectos, /ko/projects)
    │   ├── index.ts          useTranslations(lang), format()
    │   └── locales/          Textos de interface: pt.ts (referência), en.ts, es.ts, ko.ts
    ├── content/              Conteúdo editável no painel (JSON, 4 idiomas por arquivo)
    │   ├── projects/<slug>.json   Um estudo de caso por arquivo
    │   ├── home.json         Apresentação, perfil, áreas, experiência, competências, sobre, formação
    │   ├── settings.json     Aberto a oportunidades, cargo, contatos, perfis
    │   └── testimonials.json Depoimentos (só os aprovados aparecem)
    ├── lib/content/          Esquemas Zod (schema.ts) e leitura do conteúdo; validam no build
    ├── data/site.ts          Identidade fixa (URL, nome) + configurações de settings.json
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

### Formulário de contato

Só `/api/*` executa código (`worker/index.ts`); o resto do site é estático.
`POST /api/contact` confere origem, campos, honeypot e o token do Turnstile
(no servidor) antes de repassar a mensagem ao FormSubmit.

- **Chave pública** do widget Turnstile: `turnstileSiteKey` em
  `src/data/site.ts`. O `npm run validate` falha se ela estiver vazia ou
  for uma chave de teste.
- **Segredos do Worker** (painel da Cloudflare → Worker → Settings →
  Variables and Secrets, tipo *Secret*): `TURNSTILE_SECRET_KEY` e
  `FORMSUBMIT_ENDPOINT` (`https://formsubmit.co/ajax/<alias>`).
- **Teste local** com as chaves de teste do Turnstile:
  `PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA npm run build` e
  `npx wrangler dev --var TURNSTILE_SECRET_KEY:1x0000000000000000000000000000000AA --var FORMSUBMIT_ENDPOINT:<url>`
  (use uma URL de teste para não enviar e-mails de verdade).

## Como manter o conteúdo

| O que mudar | Onde |
| --- | --- |
| Conteúdo da home, estudos de caso, contatos, depoimentos, "aberto a oportunidades" | Painel em `/admin` (ou os JSON em `src/content/`) |
| Textos de interface (botões, títulos de seção, metadados, formulário) | `src/i18n/locales/<idioma>.ts` |
| Capa de um projeto | Campo "Imagem de capa" no painel (grava em `src/assets/projects/`) |
| Cores, fontes e espaçamentos | `:root` e `.theme-light` em `src/styles/global.css` |
| Novo serviço externo (script, fonte, formulário) | CSP em `public/_headers` |
| Currículo | substituir `public/assets/curriculo-nicollas-andreas.pdf` (pt) e `public/assets/resume-nicollas-andreas-en.pdf` (en, usado também em es e ko) |

### Estudos de caso

Cada projeto segue a mesma sequência: contexto, problema identificado,
objetivo, análise realizada, solução proposta, tecnologias, decisões
técnicas, resultado comprovado e aprendizados. Blocos vazios não aparecem.
O campo `pending` registra o que falta complementar, e `npm run validate`
lista essas pendências.

Regra: nenhum resultado, métrica ou funcionalidade é inventado. Só entra em
"Resultado comprovado" o que pode ser verificado.

### Traduções

Textos de interface: `pt.ts` define o tipo, e `en.ts`, `es.ts` e `ko.ts`
precisam ter exatamente as mesmas chaves (`npm run check` falha se faltar).

Conteúdo (`src/content/`): cada arquivo traz os quatro idiomas e é validado
por `src/lib/content/schema.ts` no build. Idioma ausente, campo vazio ou
estrutura diferente entre idiomas na home (quantidade de itens, datas,
níveis, destaques) faz o build falhar com o arquivo e o campo, em vez de
publicar o site incompleto.

Para adicionar um idioma: inclua o código em `langs` e `langMeta`
(`src/i18n/config.ts`), o segmento da listagem em `projectsSegment`, o
código em `prefixedLangs`, um dicionário em `locales/`, o idioma nos esquemas de
`src/lib/content/` e em `public/admin/config.yml`, e os textos nos JSON de
`src/content/`.

O currículo em PDF existe em português (versão pt) e em inglês (versões en,
es e ko; em es e ko o botão avisa que está em inglês).

### Competências

O nível indica onde a ferramenta foi usada (3 = uso profissional,
2 = projetos próprios ou acadêmicos, 1 = em estudo), nunca um percentual.

## Painel de conteúdo (/admin)

Painel [Sveltia CMS](https://sveltiacms.app) em `https://nicollasdev.com.br/admin/`.
Cada alteração salva vira um commit na `main` com a sua conta do GitHub, e o
Cloudflare Workers republica o site em cerca de um minuto. Sem banco de
dados: o site continua estático.

- **Entrar:** "Entrar Usando Token de Acesso", com um token *fine-grained* do
  GitHub restrito a este repositório, permissão **Contents: Read and write**.
  O token fica só no navegador em que foi usado.
- **Idiomas:** campos traduzíveis precisam ser preenchidos em pt, en, es e ko
  antes de salvar.
- **Testar sem publicar:** `npm run dev`, abra `http://localhost:4321/admin/index.html`
  e use "Trabalhar com Repositório Local" (Chrome ou Edge). As alterações
  ficam só nos arquivos locais.
- Se o painel aceitar algo que o build recusa, o deploy falha e o site
  publicado continua o anterior: corrija pelo painel e salve de novo.

## Contato

- **E-mail:** contatonicdev@gmail.com
- **GitHub:** [NicollasAndreasmb](https://github.com/NicollasAndreasmb)
- **LinkedIn:** [Nicollas Andreas Marques Barros](https://www.linkedin.com/in/nicollas-andreas-marques-barros-131034263/)
