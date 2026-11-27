/* ============================================================================
 * scripts/validate.mjs
 * ----------------------------------------------------------------------------
 * Validação do site gerado em dist/ (rode após `npm run build`). Sem
 * dependências; usado no CI e localmente com `npm run validate`.
 *
 * Verifica:
 *   1. links e arquivos locais (href/src/srcset) apontam para algo que existe;
 *   2. âncoras (#secao e /#secao) existem na página de destino;
 *   3. não há <script> inline executável nem atributo style (exigência da
 *      CSP em public/_headers);
 *   4. cada projeto de src/content/projects/*.json tem página em cada idioma
 *      (pt, en, es, ko) e todas estão no sitemap;
 *   5. cada página tem <title>, meta description e o atributo lang correto;
 *      páginas indexáveis têm um único canonical absoluto e declaram hreflang
 *      para os 4 idiomas e x-default, recíprocos; páginas noindex não têm
 *      canonical;
 *   6. o JSON-LD é JSON válido e usa URLs absolutas; a meta description de
 *      cada página indexável tem 70–160 caracteres (Hangul conta 2), está no
 *      idioma da página e não se repete em outra página;
 *   7. o robots.txt aponta para um sitemap que existe, e o sitemap contém
 *      exatamente os canonicals das páginas indexáveis, sem duplicatas.
 * Ao final, lista o conteúdo pendente declarado nos projetos (aviso).
 * ============================================================================ */

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const origin = "https://nicollasdev.com.br";

const metaRange = { min: 70, max: 160 };
const metaWidth = (text) =>
  [...text].reduce((width, char) => width + (/[ᄀ-ᇿ　-鿿가-힯＀-￯]/.test(char) ? 2 : 1), 0);
const decode = (text) =>
  text.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const latinMarkers = {
  en: ["the", "and", "with", "of", "for", "to", "in", "by", "an", "into", "from", "that", "whether", "each", "my", "see"],
  "pt-BR": ["da", "do", "das", "dos", "e", "com", "em", "no", "na", "os", "ao", "pelo", "pela", "um", "uma", "meus", "também", "conheça"],
  es: ["del", "la", "el", "los", "las", "y", "con", "en", "al", "mis", "un", "una", "conoce", "también"],
};
function guessLatinLang(text) {
  const words = text.toLowerCase().match(/[a-záéíóúâêôãõçñü]+/g) ?? [];
  const scores = Object.entries(latinMarkers)
    .map(([lang, markers]) => [lang, words.filter((word) => markers.includes(word)).length])
    .sort((a, b) => b[1] - a[1]);
  return scores[0][1] > scores[1][1] ? scores[0][0] : null;
}
const descriptions = new Map();
const errors = [];

if (!existsSync(dist)) {
  console.error("✗ dist/ não existe. Rode `npm run build` antes.");
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const pages = walk(dist).filter((file) => file.endsWith(".html"));
const ids = new Map(pages.map((file) => [file, new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));

function resolveLocal(path) {
  const clean = path.replace(/^\//, "");
  const candidates = clean === "" ? ["index.html"] : [clean, `${clean}.html`, join(clean, "index.html")];
  return candidates.map((c) => join(dist, c)).find((c) => existsSync(c) && statSync(c).isFile()) ?? null;
}

for (const file of pages) {
  const name = relative(dist, file);
  const html = readFileSync(file, "utf8");

  if (/\sstyle="/.test(html)) errors.push(`${name}: atributo style inline`);
  for (const [, attrs, body] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!/\ssrc=/.test(attrs) && !/application\/ld\+json/.test(attrs) && body.trim()) {
      errors.push(`${name}: <script> inline bloqueado pela CSP`);
    }
  }
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${name}: sem <title>`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) errors.push(`${name}: sem meta description`);
  const noindex = /name="robots" content="noindex/.test(html);
  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
  if (noindex && canonicals.length) errors.push(`${name}: página noindex não deve declarar canonical`);
  if (!noindex && canonicals.length !== 1) errors.push(`${name}: deve ter exatamente um canonical`);
  if (!noindex) {
    const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "").trim();
    const pageLang = html.match(/<html lang="([^"]+)"/)?.[1];
    const width = metaWidth(description);
    if (width < metaRange.min || width > metaRange.max) {
      errors.push(`${name}: meta description com ${width} caracteres (use ${metaRange.min}–${metaRange.max}; Hangul conta 2)`);
    }
    const hasHangul = /[가-힯]/.test(description);
    if (pageLang === "ko" && !hasHangul) errors.push(`${name}: meta description sem texto em coreano`);
    if (pageLang !== "ko" && hasHangul) errors.push(`${name}: meta description com coreano em página ${pageLang}`);
    const guessedLang = pageLang === "ko" ? null : guessLatinLang(description);
    if (guessedLang && guessedLang !== pageLang) {
      errors.push(`${name}: meta description parece estar em ${guessedLang}, não em ${pageLang}`);
    }
    descriptions.set(description, [...(descriptions.get(description) ?? []), name]);
  }

  for (const url of canonicals) {
    if (!url.startsWith(`${origin}/`) || url.endsWith(".html") || (url !== `${origin}/` && url.endsWith("/"))) errors.push(`${name}: canonical fora do padrão (${url})`);
  }

  if (html.includes('id="contact-form"')) {
    const sitekey = html.match(/class="cf-turnstile"[^>]*data-sitekey="([^"]*)"/)?.[1];
    if (!sitekey) errors.push(`${name}: formulário sem chave do Turnstile (site.turnstileSiteKey)`);
    else if (/^[123]x0{20}AA$/.test(sitekey) && !process.env.ALLOW_TURNSTILE_TEST_KEY) {
      errors.push(`${name}: chave de TESTE do Turnstile no build`);
    }
  }

  for (const [, body] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try {
      data = JSON.parse(body);
    } catch {
      errors.push(`${name}: JSON-LD inválido`);
      continue;
    }
    const visit = (node) => {
      if (Array.isArray(node)) return node.forEach(visit);
      if (!node || typeof node !== "object") return;
      for (const [key, value] of Object.entries(node)) {
        if (["url", "item", "@id", "image"].includes(key) && typeof value === "string" && !/^https:\/\//.test(value)) {
          errors.push(`${name}: JSON-LD "${key}" não é URL absoluta (${value})`);
        }
        visit(value);
      }
    };
    visit(data);
  }

  const refs = [
    ...[...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) => m[1].split(",").map((part) => part.trim().split(/\s+/)[0])),
  ];

  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:)/.test(ref)) continue;
    const [pathPart, hash] = ref.split("#");
    const path = pathPart.split("?")[0];
    const target = path ? resolveLocal(path) : file;
    if (!target) {
      errors.push(`${name}: "${ref}" não existe`);
      continue;
    }
    if (hash && target.endsWith(".html") && !ids.get(target)?.has(hash)) {
      errors.push(`${name}: âncora "${ref}" não existe no destino`);
    }
  }
}

const projectsDir = join(root, "src/content/projects");
const projects = readdirSync(projectsDir)
  .filter((name) => name.endsWith(".json"))
  .map((name) => ({ slug: name.replace(/\.json$/, ""), ...JSON.parse(readFileSync(join(projectsDir, name), "utf8")) }))
  .sort((a, b) => a.pt.order - b.pt.order);
const slugs = projects.map((project) => project.slug);
const sitemap = existsSync(join(dist, "sitemap-0.xml")) ? readFileSync(join(dist, "sitemap-0.xml"), "utf8") : "";
const sections = { pt: "projetos", en: "en/projects", es: "es/proyectos", ko: "ko/projects" };
const htmlLang = { pt: "pt-BR", en: "en", es: "es", ko: "ko" };
for (const [lang, section] of Object.entries(sections)) {
  for (const slug of slugs) {
    const file = join(dist, section, `${slug}.html`);
    if (!existsSync(file)) {
      errors.push(`[${lang}] projeto "${slug}" sem página`);
      continue;
    }
    if (!readFileSync(file, "utf8").includes(`<html lang="${htmlLang[lang]}"`)) errors.push(`[${lang}] ${slug}: lang incorreto`);
    if (!sitemap.includes(`/${section}/${slug}<`)) errors.push(`[${lang}] projeto "${slug}" ausente do sitemap`);
  }
}

const hreflangs = new Map();
for (const file of pages) {
  const name = relative(dist, file);
  const html = readFileSync(file, "utf8");
  if (/name="robots" content="noindex/.test(html)) continue;
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const alts = Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]));
  for (const code of [...Object.values(htmlLang), "x-default"]) {
    if (!alts[code]) errors.push(`${name}: sem hreflang ${code}`);
  }
  hreflangs.set(canonical, alts);
}
for (const [canonical, alts] of hreflangs) {
  for (const [code, url] of Object.entries(alts)) {
    if (code === "x-default") continue;
    const back = hreflangs.get(url);
    if (!back) errors.push(`hreflang ${code} de ${canonical} aponta para ${url}, que não existe`);
    else if (!Object.values(back).includes(canonical)) errors.push(`hreflang não recíproco: ${url} → ${canonical}`);
  }
}

for (const [description, files] of descriptions) {
  if (files.length > 1) errors.push(`meta description repetida em ${files.join(", ")}: "${description.slice(0, 60)}…"`);
}

const robots = existsSync(join(dist, "robots.txt")) ? readFileSync(join(dist, "robots.txt"), "utf8") : "";
const robotsSitemaps = [...robots.matchAll(/^Sitemap:\s*(\S+)/gim)].map((m) => m[1]);
if (!robotsSitemaps.length) errors.push("robots.txt: sem diretiva Sitemap");
for (const url of robotsSitemaps) {
  if (!url.startsWith(`${origin}/`) || !resolveLocal(new URL(url).pathname)) errors.push(`robots.txt: Sitemap ${url} não existe em dist/`);
}
if (/^Disallow:\s*\/\s*$/m.test(robots)) errors.push("robots.txt: bloqueia o site inteiro");

const index = existsSync(join(dist, "sitemap-index.xml")) ? readFileSync(join(dist, "sitemap-index.xml"), "utf8") : "";
if (!index) errors.push("sitemap-index.xml não foi gerado");
const sitemapFiles = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const sitemapUrls = [];
for (const url of sitemapFiles) {
  const file = url.startsWith(`${origin}/`) ? resolveLocal(new URL(url).pathname) : null;
  if (!file) errors.push(`sitemap-index.xml: ${url} não existe em dist/`);
  else sitemapUrls.push(...[...readFileSync(file, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
}
if (new Set(sitemapUrls).size !== sitemapUrls.length) errors.push("sitemap: URLs duplicadas");
const sitemapSet = new Set(sitemapUrls);
for (const url of sitemapSet) {
  if (!hreflangs.has(url)) errors.push(`sitemap: ${url} não é o canonical de nenhuma página indexável`);
}
for (const canonical of hreflangs.keys()) {
  if (!sitemapSet.has(canonical)) errors.push(`sitemap: página indexável ${canonical} ausente`);
}

const pending = projects.map((project) => [project.slug, project.pt.pending ?? []]).filter(([, list]) => list.length);
if (pending.length) {
  console.log("Conteúdo a complementar (aviso):");
  for (const [title, list] of pending) console.log(`  · ${title}: ${list.join("; ")}`);
  console.log("");
}

if (errors.length) {
  console.error(`✗ ${errors.length} problema(s):`);
  errors.forEach((error) => console.error(`  - ${error}`));
  process.exit(1);
}

console.log(`✓ ${pages.length} páginas, ${slugs.length} projetos × 4 idiomas validados em dist/.`);
