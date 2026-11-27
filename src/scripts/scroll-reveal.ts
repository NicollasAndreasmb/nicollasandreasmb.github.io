/* ============================================================================
 * scripts/scroll-reveal.ts
 * ----------------------------------------------------------------------------
 * Revela com uma transição curta os elementos com a classe "reveal" quando
 * entram na viewport, uma única vez. Dentro de cada seção, os itens de
 * lista e cartões (STAGGER_SELECTOR) recebem a classe "stagger-item" e um
 * índice --i, usado pelo CSS para que entrem em cascata. O índice é
 * definido pelo CSSOM (style.setProperty), permitido pela CSP sem
 * 'unsafe-inline'. Com movimento reduzido ou sem IntersectionObserver, tudo
 * aparece de imediato.
 * ============================================================================ */

const STAGGER_SELECTOR = [
  ".area",
  ".job",
  ".pillar",
  ".edu-list > li",
  ".skill-group",
  ".skill-list > li",
  ".project-card",
  ".channel",
  ".testimonial",
].join(",");

function prepareStagger(section: HTMLElement): void {
  const groups = new Map<Element, number>();
  section.querySelectorAll<HTMLElement>(STAGGER_SELECTOR).forEach((el) => {
    // A contagem recomeça em cada lista, para que listas longas não acumulem atraso.
    const parent = el.parentElement ?? section;
    const index = groups.get(parent) ?? 0;
    groups.set(parent, index + 1);
    el.classList.add("stagger-item");
    el.style.setProperty("--i", String(Math.min(index, 8)));
  });
}

export function initScrollReveal(): void {
  const items = document.querySelectorAll<HTMLElement>(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  items.forEach(prepareStagger);

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}
