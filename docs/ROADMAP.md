# Roadmap

Estado do projeto e próximos passos, para retomar o trabalho em qualquer
máquina. Atualize este arquivo ao concluir cada etapa.

_Última atualização: 27/11/2026_

## Convenções

- Commits com autoria única de `NicollasAndreasmb`, sem linhas
  `Co-Authored-By` nem créditos a ferramentas.
- Uma única branch (`main`). Nada de branches de teste esquecidas.
- Antes de cada push: `npm run ci` (tipos, build e validação) precisa passar.
- `.wrangler/`, `dist/` e `node_modules/` nunca entram no repositório.

## Estado atual

| Item | Situação |
| --- | --- |
| Código Astro + TypeScript, 4 idiomas | No ar |
| GitHub Actions (check, build, validate; sem deploy) | Funcionando |
| Cloudflare Worker `nicollasdev` (Workers Builds ligado à `main`) | No ar em `nicollasdev.com.br` |
| Cabeçalhos de segurança (`public/_headers`) e página 404 no Worker | Testados e funcionando |
| Domínio `nicollasdev.com.br` | DNS na Cloudflare, servido pelo Worker; GitHub Pages sem deploy, só redireciona o github.io |
| SEO técnico (sitemap, canonical, hreflang, JSON-LD) | Concluído no código; pendências externas nos itens 4, 4.1 e 4.2 |

## 1. Migração do domínio para a Cloudflare (falta só o painel)

1. [x] Registro.br: após o prazo de transição, trocar os servidores DNS pelos
       dois nameservers da Cloudflare. **Deixar os campos de DNSSEC (DS) em
       branco** (hoje não há DS publicado no `.br`).
2. [x] Cloudflare: esperar o domínio ficar **Ativo**.
3. [x] Worker `nicollasdev` → Configurações → Domínios e rotas → Domínio
       personalizado: `nicollasdev.com.br` e `www.nicollasdev.com.br`.
4. [ ] SSL/TLS: modo **Full (strict)**, **Always Use HTTPS** e
       **Automatic HTTPS Rewrites** ligados. Hoje `http://nicollasdev.com.br`
       responde 200 sem redirecionar para HTTPS.
4.1 [ ] Rules → Redirect Rules → regra única: quando
       `http.host eq "www.nicollasdev.com.br"`, redirecionar (301, dinâmico)
       para `concat("https://nicollasdev.com.br", http.request.uri.path)` com
       **Preserve query string**. Hoje o `www` serve o site inteiro com 200
       (conteúdo duplicado). Conferir com
       `curl -I "https://www.nicollasdev.com.br/en/projects?x=1"`.
4.2 [ ] Google Search Console e Bing Webmaster Tools: verificar o domínio
       (registro TXT ou propriedade de domínio) e enviar
       `https://nicollasdev.com.br/sitemap-index.xml`.
5. [x] Conferir no domínio final: cabeçalhos (CSP, HSTS, X-Frame-Options),
       páginas dos 4 idiomas, 404 e currículo.
6. [x] Desligar o GitHub Pages: deploy removido do `ci.yml` e `public/CNAME`
       apagado. O GitHub não permite desativar o Pages em repositórios
       `<usuário>.github.io`; manter o domínio personalizado configurado lá faz
       `nicollasandreasmb.github.io/*` redirecionar (301) para
       `nicollasdev.com.br/*`. Não remover esse domínio nas configurações.
7. [ ] Opcional: ativar DNSSEC na Cloudflare e cadastrar o DS no Registro.br.

## 2. Formulário de contato (decisão pendente)

O formulário usa `https://formsubmit.co/contatonicdev@gmail.com`, que qualquer
pessoa pode usar para enviar spam à caixa de entrada. Opções:

- **Alias do FormSubmit** (mais simples): trocar o e-mail pelo código
  aleatório recebido no e-mail de ativação, em `src/data/site.ts`
  (`formEndpoint`).
- **Cloudflare Turnstile** (mais forte): captcha gratuito + validação antes do
  envio. Exige liberar `challenges.cloudflare.com` na CSP.

## 3. Painel administrativo (começar depois da etapa 1)

Objetivo: editar projetos, competências, experiências, formação, perfil,
depoimentos e o status "aberto a oportunidades" sem mexer no código.

### Decisões tomadas

- **Abordagem:** CMS baseado em Git, **Sveltia CMS** em `/admin`, com login
  pelo GitHub. Cada alteração vira um commit e o Workers Builds republica o
  site. Sem banco de dados; o site continua estático.
- **Traduções:** os **4 idiomas (pt, en, es, ko) são obrigatórios** no painel
  antes de salvar.

### Plano

1. Migrar o conteúdo de TypeScript para coleções de conteúdo do Astro
   (JSON validado com Zod), mantendo o site gerado idêntico:
   - `src/content/projects/*.ts` (base + textos por idioma)
   - `src/data/profile.ts` (competências e níveis, datas, áreas)
   - `src/data/site.ts` (contatos, perfis)
   - `src/data/testimonials.ts`
   - Partes editáveis de `src/i18n/locales/*.ts` (hero, experiências,
     formação, sobre). Os textos fixos da interface continuam no código.
   - Novo campo `openToWork` (liga/desliga o indicador e o texto do topo).
2. Validação no build: idioma faltando ou campo inválido faz o build falhar.
3. `public/admin/` com o Sveltia CMS e a configuração das coleções
   (campos `i18n` nos 4 idiomas, obrigatórios).
4. Autenticação: OAuth App no GitHub + Worker de autenticação na Cloudflare
   (`sveltia-cms-auth`). Só quem tem escrita no repositório consegue salvar.
5. CSP específica para `/admin/*` em `public/_headers`, sem afrouxar o resto
   do site.
6. Validar o build (`npm run ci`) e comparar o `dist/` antes e depois.
7. Documentar no README como usar o painel.

## Outros

- Pendências de conteúdo dos estudos de caso: listadas por
  `npm run validate` (campo `pending` em `src/content/projects/base.ts`).
