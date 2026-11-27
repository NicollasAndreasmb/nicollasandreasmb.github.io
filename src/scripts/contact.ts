/* ============================================================================
 * scripts/contact.ts
 * ----------------------------------------------------------------------------
 * Formulário de contato e cópia de e-mail. O formulário envia para
 * /api/contact (worker/index.ts) sem recarregar a página, junto com o token
 * do Cloudflare Turnstile, e mostra o resultado em uma região aria-live. As
 * mensagens vêm de data-attributes do formulário, no idioma da página.
 * ============================================================================ */

interface Turnstile {
  getResponse(widget?: string | HTMLElement): string | undefined;
  reset(widget?: string | HTMLElement): void;
}

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

async function turnstileToken(form: HTMLFormElement, timeout = 8000): Promise<string> {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    const value = form.querySelector<HTMLInputElement>("[name='cf-turnstile-response']")?.value;
    if (value) return value;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  return "";
}

function initContactForm(): void {
  const form = document.getElementById("contact-form") as HTMLFormElement | null;
  const status = document.getElementById("form-status");
  const button = form?.querySelector<HTMLButtonElement>("button[type='submit']");
  if (!form || !status || !button) return;

  const label = button.textContent ?? "";
  const messages = {
    sending: form.dataset.sending ?? "…",
    success: form.dataset.success ?? "✓",
    error: form.dataset.error ?? "✕",
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const honey = form.querySelector<HTMLInputElement>("[name='_honey']");
    if (honey?.value) return;

    button.disabled = true;
    button.textContent = messages.sending;
    status.className = "form-status";
    status.textContent = "";

    try {
      if (!(await turnstileToken(form))) throw new Error("Turnstile sem token");
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      const data: { ok?: boolean } = await response.json().catch(() => ({}));
      if (!response.ok || data.ok !== true) throw new Error("Falha no envio");

      status.textContent = messages.success;
      status.classList.add("ok");
      form.reset();
    } catch {
      status.textContent = messages.error;
      status.classList.add("err");
    } finally {
      window.turnstile?.reset(form.querySelector<HTMLElement>(".cf-turnstile") ?? undefined);
      button.disabled = false;
      button.textContent = label;
    }
  });
}

function initCopyEmail(): void {
  const button = document.getElementById("copy-email");
  const email = button?.dataset.email;
  if (!button || !email) return;

  const label = button.querySelector("[data-label]") ?? button;
  const original = label.textContent;
  const copied = button.dataset.copied ?? "✓";

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      label.textContent = copied;
      setTimeout(() => (label.textContent = original), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

export function initContact(): void {
  initContactForm();
  initCopyEmail();
}
