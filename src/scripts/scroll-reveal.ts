/* ============================================================================
 * scripts/scroll-reveal.ts
 * ----------------------------------------------------------------------------
 * Revela com uma transição curta os elementos com a classe "reveal" quando
 * entram na viewport, uma única vez. Com movimento reduzido ou sem
 * IntersectionObserver, tudo aparece de imediato.
 * ============================================================================ */

export function initScrollReveal(): void {
  const items = document.querySelectorAll<HTMLElement>(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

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
