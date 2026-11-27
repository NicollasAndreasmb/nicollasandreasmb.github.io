/* ============================================================================
 * scripts/carousel.ts
 * ----------------------------------------------------------------------------
 * Carrossel de projetos em destaque. Os cartões já vêm renderizados no HTML;
 * este script só adiciona os botões de página e o indicador "1–3 de 6"
 * (modelo traduzido em data-template) sobre
 * a rolagem horizontal nativa com scroll-snap (toque, trackpad e teclado).
 * Sem rotação automática.
 * ============================================================================ */

export function initCarousel(): void {
  const track = document.getElementById("carousel-track");
  const prev = document.getElementById("carousel-prev") as HTMLButtonElement | null;
  const next = document.getElementById("carousel-next") as HTMLButtonElement | null;
  const status = document.getElementById("carousel-status");
  if (!track) return;

  const total = track.children.length;
  const template = status?.dataset.template ?? "{from}–{to} / {total}";

  const cardStep = (): number => {
    const card = track.firstElementChild;
    if (!card) return track.clientWidth;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  };

  const perPage = (): number => Math.max(1, Math.round(track.clientWidth / cardStep()) || 1);

  const update = (): void => {
    if (cardStep() <= 0) return;
    const first = Math.round(track.scrollLeft / cardStep());
    const last = Math.min(total, first + perPage());
    const max = track.scrollWidth - track.clientWidth - 2;
    if (prev) prev.disabled = track.scrollLeft <= 2;
    if (next) next.disabled = track.scrollLeft >= max;
    if (status) {
      status.textContent = template
        .replace("{from}", String(first + 1))
        .replace("{to}", String(last))
        .replace("{total}", String(total));
    }
  };

  const go = (direction: 1 | -1): void => {
    track.scrollBy({ left: direction * cardStep() * perPage() });
  };

  prev?.addEventListener("click", () => go(-1));
  next?.addEventListener("click", () => go(1));

  track.addEventListener("keydown", (event) => {
    if (event.target !== track) return;
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
  });

  let frame = 0;
  track.addEventListener(
    "scroll",
    () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    },
    { passive: true }
  );
  new ResizeObserver(update).observe(track);
  update();
}
