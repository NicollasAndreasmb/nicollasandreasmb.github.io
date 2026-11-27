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

## 2. Formulário de contato com Cloudflare Turnstile (código pronto)

Decisão: Turnstile verificado no servidor. O formulário envia para
`/api/contact` (Worker), que confere o token e só então repassa ao FormSubmit.
O endereço do FormSubmit saiu da página e virou segredo do Worker.

1. [x] Rota `/api/contact`, widget `interaction-only` no idioma da página,
       CSP liberando `challenges.cloudflare.com` e sem `formsubmit.co`.
       Testado localmente com as chaves de teste e um FormSubmit simulado.
2. [ ] Cloudflare → Turnstile → criar widget para `nicollasdev.com.br`
       (modo Managed); colar a chave pública em `src/data/site.ts`.
3. [ ] Worker `nicollasdev` → Settings → Variables and Secrets (tipo
       *Secret*): `TURNSTILE_SECRET_KEY` e `FORMSUBMIT_ENDPOINT`.
4. [ ] Usar o **alias** do FormSubmit em `FORMSUBMIT_ENDPOINT`
       (`https://formsubmit.co/ajax/<alias>`): o endereço com o e-mail já é
       público e pode receber spam direto, sem passar pelo Turnstile.
5. [ ] Publicar e enviar uma mensagem real de teste.

## 3. Painel administrativo (concluído)

Objetivo: editar projetos, competências, experiências, formação, perfil,
depoimentos e o status "aberto a oportunidades" sem mexer no código.

### Decisões tomadas

- **Abordagem:** CMS baseado em Git, **Sveltia CMS** em `/admin`. Cada
  alteração vira um commit e o Workers Builds republica o site. Sem banco de
  dados; o site continua estático.
- **Traduções:** os **4 idiomas (pt, en, es, ko) são obrigatórios** no painel
  e no build.
- **Formato:** JSON em `src/content/` com os 4 idiomas por arquivo
  (`i18n.structure: single_file`), validado por esquemas Zod em
  `src/lib/content/schema.ts` no carregamento. Não usa `getCollection`:
  assim os componentes continuam síncronos e quase não mudaram.
- **Login:** token *fine-grained* do GitHub ("Entrar Usando Token de
  Acesso"), restrito a este repositório. Para um único editor dispensa o
  OAuth App e o Worker de autenticação (antigo item 4). Se um dia houver mais
  editores: Sveltia CMS Additions (Worker próprio + GitHub App).

### Plano

1. [x] Migrar o conteúdo para JSON validado com Zod: projetos, home,
       configurações (`openToWork`, cargo, contatos, perfis) e depoimentos.
       O `dist/` gerado ficou idêntico byte a byte ao anterior.
2. [x] Validação no build: idioma faltando, campo vazio, tipo errado ou
       estrutura diferente entre idiomas na home fazem o build falhar.
3. [x] `public/admin/` com o Sveltia CMS e as coleções (projetos, home,
       configurações, depoimentos). Configuração carregada sem erros no
       navegador.
4. [x] ~~OAuth App + `sveltia-cms-auth`~~ substituído pelo login com token.
5. [x] CSP própria para `/admin/*` em `public/_headers` (a do site é
       removida só ali), `X-Robots-Tag: noindex` e `no-store`. Testado com
       `wrangler dev`.
6. [x] `npm run ci` e comparação do `dist/`.
7. [x] README: seção "Painel de conteúdo".
8. [x] Primeiro teste real (27/11/2026): alteração do nível de Linux pelo
       painel gerou o commit `38f6b90`, o JSON saiu no formato esperado (o
       valor mudou nos 4 idiomas), o build passou e o deploy publicou.

## Outros

- Pendências de conteúdo dos estudos de caso: listadas por
  `npm run validate` (campo "Pendências" de cada projeto no painel).
