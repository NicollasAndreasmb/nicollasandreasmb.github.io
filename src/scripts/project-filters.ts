/* ============================================================================
 * scripts/project-filters.ts
 * ----------------------------------------------------------------------------
 * Filtros da página /projetos. Todos os cartões já estão no HTML (indexáveis
 * e visíveis sem JavaScript); o filtro apenas oculta os que não pertencem ao
 * tipo escolhido e reflete a escolha na URL (?tipo=...).
 * ============================================================================ */

export function initProjectFilters(): void {
  const group = document.getElementById("project-filters");
  const cards = [...document.querySelectorAll<HTMLElement>("#projects-grid [data-category]")];
  const empty = document.getElementById("projects-empty");
  if (!group || !cards.length) return;

  const buttons = [...group.querySelectorAll<HTMLButtonElement>("[data-filter]")];
  const valid = new Set(buttons.map((button) => button.dataset.filter));

  const apply = (filter: string): void => {
    let visible = 0;
    for (const card of cards) {
      const show = filter === "all" || card.dataset.category === filter;
      card.hidden = !show;
      if (show) visible += 1;
    }
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    if (empty) empty.hidden = visible > 0;
  };

  group.hidden = false;
  group.addEventListener("click", (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-filter]");
    if (!button?.dataset.filter) return;
    const filter = button.dataset.filter;
    const url = new URL(window.location.href);
    if (filter === "all") url.searchParams.delete("tipo");
    else url.searchParams.set("tipo", filter);
    history.replaceState(null, "", url);
    apply(filter);
  });

  const initial = new URLSearchParams(window.location.search).get("tipo") ?? "all";
  apply(valid.has(initial) ? initial : "all");
}
