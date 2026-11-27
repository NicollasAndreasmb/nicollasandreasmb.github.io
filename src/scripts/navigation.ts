/* ============================================================================
 * scripts/navigation.ts
 * ----------------------------------------------------------------------------
 * Navegação do cabeçalho: abre e fecha o menu móvel (botão, links e tecla
 * Esc), fecha o seletor de idioma ao clicar fora, destaca o link da seção
 * visível na home (aria-current) e controla o botão "voltar ao topo".
 * Rótulos acessíveis vêm de data-attributes, no idioma da página.
 * ============================================================================ */

function setupMenu(toggle: HTMLElement, links: HTMLElement): void {
  const setOpen = (open: boolean) => {
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    const label = open ? toggle.dataset.labelClose : toggle.dataset.labelOpen;
    if (label) toggle.setAttribute("aria-label", label);
  };

  toggle.addEventListener("click", () => setOpen(!links.classList.contains("open")));
  links.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && links.classList.contains("open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function setupLanguageSwitch(details: HTMLDetailsElement): void {
  document.addEventListener("click", (event) => {
    if (details.open && !details.contains(event.target as Node)) details.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && details.open) {
      details.open = false;
      details.querySelector("summary")?.focus();
    }
  });
}

function setupActiveSection(links: HTMLElement): void {
  const anchors = [...links.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const sections = anchors
    .map((anchor) => document.querySelector<HTMLElement>(anchor.getAttribute("href") ?? ""))
    .filter((section): section is HTMLElement => section !== null);
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const anchor of anchors) {
          if (anchor.getAttribute("href") === `#${entry.target.id}`) anchor.setAttribute("aria-current", "true");
          else anchor.removeAttribute("aria-current");
        }
      }
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupToTop(button: HTMLElement): void {
  const update = () => button.classList.toggle("show", window.scrollY > 700);
  window.addEventListener("scroll", update, { passive: true });
  update();
  button.addEventListener("click", () => window.scrollTo({ top: 0 }));
}

export function initNavigation(): void {
  const toggle = document.getElementById("menu-toggle");
  const links = document.getElementById("nav-links");
  const toTop = document.getElementById("to-top");
  const languages = document.getElementById("lang-switch") as HTMLDetailsElement | null;

  if (toggle && links) setupMenu(toggle, links);
  if (languages) setupLanguageSwitch(languages);
  if (links) setupActiveSection(links);
  if (toTop) setupToTop(toTop);
}
