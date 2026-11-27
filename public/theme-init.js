/* ============================================================================
 * theme-init.js
 * ----------------------------------------------------------------------------
 * Script clássico (não módulo), servido de public/ e carregado no <head>. Aplica
 * o tema salvo — ou o do sistema operacional — antes da primeira pintura,
 * evitando o "piscar" de tema, e sinaliza que o JavaScript está ativo
 * removendo a classe no-js. A alternância posterior fica em src/scripts/theme.ts.
 * ============================================================================ */

(function () {
  var root = document.documentElement;
  var theme = null;
  try {
    theme = localStorage.getItem("nicollasdev-theme");
  } catch (error) {
    theme = null;
  }
  if (!theme) {
    theme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  if (theme === "light") root.classList.add("theme-light");
  root.classList.remove("no-js");
})();
