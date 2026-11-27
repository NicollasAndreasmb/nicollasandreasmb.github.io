/* ============================================================================
 * scripts/theme.ts
 * ----------------------------------------------------------------------------
 * Alternância entre tema claro e escuro. O tema inicial já foi aplicado por
 * public/theme-init.js antes da primeira pintura; aqui a escolha do usuário é
 * salva e, enquanto não houver escolha salva, a página acompanha o sistema.
 * Os ícones do botão trocam via CSS (.theme-light); os rótulos acessíveis vêm
 * de data-label-light / data-label-dark, já no idioma da página.
 * ============================================================================ */

const STORAGE_KEY = "nicollasdev-theme";
type Theme = "light" | "dark";

function readSaved(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function save(theme: Theme): void {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* armazenamento indisponível (modo privado): a escolha vale só nesta visita */
  }
}

function apply(theme: Theme, button: HTMLElement | null): void {
  const isLight = theme === "light";
  document.documentElement.classList.toggle("theme-light", isLight);
  const label = isLight ? button?.dataset.labelDark : button?.dataset.labelLight;
  if (button && label) button.setAttribute("aria-label", label);
}

export function initTheme(): void {
  const button = document.getElementById("theme-toggle");
  const current: Theme = document.documentElement.classList.contains("theme-light") ? "light" : "dark";
  apply(current, button);

  window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", (event) => {
    if (!readSaved()) apply(event.matches ? "light" : "dark", button);
  });

  button?.addEventListener("click", () => {
    const next: Theme = document.documentElement.classList.contains("theme-light") ? "dark" : "light";
    apply(next, button);
    save(next);
  });
}
