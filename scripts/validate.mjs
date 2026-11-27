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
 *   4. cada projeto de src/content/projects/base.ts tem página em cada idioma
 *      (pt, en, es, ko) e todas estão no sitemap;
 *   5. cada página tem <title>, meta description, canonical e o atributo
 *      lang correto; páginas indexáveis declaram hreflang para os 4 idiomas
 *      e x-default, e os links hreflang são recíprocos.
 * Ao final, lista o conteúdo pendente declarado nos projetos (aviso).
 * ============================================================================ */

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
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
  if (!/<link rel="canonical" href="https:\/\/[^"]+"/.test(html)) errors.push(`${name}: sem canonical`);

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

const source = readFileSync(join(root, "src/content/projects/base.ts"), "utf8");
const slugs = [...source.matchAll(/^\s{4}slug: "([^"]+)"/gm)].map((m) => m[1]);
const sitemap = existsSync(join(dist, "sitemap-0.xml")) ? readFileSync(join(dist, "sitemap-0.xml"), "utf8") : "";
const sections = { pt: "projetos", en: "en/projects", es: "es/proyectos", ko: "ko/projects" };
const htmlLang = { pt: "pt-BR", en: "en", es: "es", ko: "ko" };
if (new Set(slugs).size !== slugs.length) errors.push("base.ts: slugs duplicados");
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
  if (/name="robots" content="noindex"/.test(html)) continue;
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

const pending = [...source.matchAll(/slug: "([^"]+)",[\s\S]*?pending: \[([\s\S]*?)\]/g)]
  .map(([, title, list]) => [title, [...list.matchAll(/"([^"]+)"/g)].map((m) => m[1])])
  .filter(([, list]) => list.length);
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
