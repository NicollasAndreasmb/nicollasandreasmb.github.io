/* ============================================================================
 * lib/images.ts
 * ----------------------------------------------------------------------------
 * Resolve a imagem de um projeto (campo "image" em src/content/projects,
 * gravado pelo painel como /src/assets/projects/<arquivo>) para o arquivo
 * importado, permitindo que o Astro otimize (AVIF/WebP, dimensões, lazy
 * loading) e falhe o build se o arquivo não existir.
 * ============================================================================ */

import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/projects/*.{jpg,jpeg,png,webp}", {
  eager: true,
});

export function projectImage(path: string | null): ImageMetadata | null {
  if (!path) return null;
  const name = path.split("/").pop();
  const match = Object.entries(files).find(([file]) => file.endsWith(`/${name}`));
  if (!match) throw new Error(`Imagem de projeto não encontrada: src/assets/projects/${name}`);
  return match[1].default;
}
