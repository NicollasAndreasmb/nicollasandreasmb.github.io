/* ============================================================================
 * worker/index.ts
 * ----------------------------------------------------------------------------
 * Worker do site. Só /api/* passa por aqui (run_worker_first em
 * wrangler.jsonc); o resto é servido direto dos arquivos estáticos de dist/.
 *
 * POST /api/contact: valida os campos, confere o token do Cloudflare
 * Turnstile no servidor e só então repassa a mensagem ao FormSubmit. O
 * endereço do FormSubmit e a chave secreta do Turnstile ficam em segredos do
 * Worker, fora do repositório e da página.
 *
 * Segredos (painel da Cloudflare ou `wrangler secret put`):
 *   TURNSTILE_SECRET_KEY  chave secreta do widget Turnstile
 *   FORMSUBMIT_ENDPOINT   https://formsubmit.co/ajax/<e-mail ou alias>
 * ============================================================================ */

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  TURNSTILE_SECRET_KEY: string;
  FORMSUBMIT_ENDPOINT: string;
}

const site = "https://nicollasdev.com.br";
const allowedOrigins = new Set([site, "http://localhost:4321", "http://127.0.0.1:8787"]);
const langs = new Set(["pt", "en", "es", "ko"]);
const defaultSubject = "Contato pelo portfólio — nicollasdev.com.br";

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });

const field = (data: FormData, name: string) => {
  const value = data.get(name);
  return typeof value === "string" ? value.trim() : "";
};

async function verifyTurnstile(token: string, ip: string | null, secret: string): Promise<boolean> {
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  if (!response.ok) return false;
  const result: { success?: boolean } = await response.json();
  return result.success === true;
}

async function handleContact(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return json(405, { ok: false, error: "method" });

  const origin = request.headers.get("Origin");
  if (!origin || !allowedOrigins.has(origin)) return json(403, { ok: false, error: "origin" });
  const missing = (["TURNSTILE_SECRET_KEY", "FORMSUBMIT_ENDPOINT"] as const).filter((key) => !env[key]?.trim());
  if (missing.length) return json(503, { ok: false, error: "config", missing });

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return json(400, { ok: false, error: "body" });
  }

  if (field(data, "_honey")) return json(200, { ok: true });

  const name = field(data, "name");
  const email = field(data, "email");
  const message = field(data, "message");
  const lang = field(data, "idioma");
  const subject = field(data, "_subject").slice(0, 150) || defaultSubject;
  const valid =
    name.length > 0 &&
    name.length <= 120 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    email.length <= 200 &&
    message.length > 0 &&
    message.length <= 5000 &&
    langs.has(lang);
  if (!valid) return json(400, { ok: false, error: "fields" });

  const token = field(data, "cf-turnstile-response");
  if (!token || !(await verifyTurnstile(token, request.headers.get("CF-Connecting-IP"), env.TURNSTILE_SECRET_KEY))) {
    return json(403, { ok: false, error: "captcha" });
  }

  const forwarded = await fetch(env.FORMSUBMIT_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", Origin: site, Referer: `${site}/` },
    body: JSON.stringify({ name, email, message, idioma: lang, _subject: subject, _template: "box", _captcha: "false" }),
  });
  const result: { success?: string | boolean } = await forwarded.json().catch(() => ({}));
  if (!forwarded.ok || String(result.success) !== "true") return json(502, { ok: false, error: "delivery" });

  return json(200, { ok: true });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contact") return handleContact(request, env);
    if (pathname.startsWith("/api/")) return json(404, { ok: false, error: "not_found" });
    return env.ASSETS.fetch(request);
  },
};
