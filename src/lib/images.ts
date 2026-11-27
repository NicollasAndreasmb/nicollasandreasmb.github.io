/* ============================================================================
 * lib/images.ts
 * ----------------------------------------------------------------------------
 * Resolve o nome de imagem declarado em data/projects.ts para o arquivo em
 * src/assets/projects/, permitindo que o Astro otimize (WebP, dimensões,
 * lazy loading) e falhe o build se o arquivo não existir.
 * ============================================================================ */

import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/projects/*.{jpg,jpeg,png,webp}", {
  eager: true,
});

export function projectImage(name: string | null): ImageMetadata | null {
  if (!name) return null;
  const match = Object.entries(files).find(([path]) => path.endsWith(`/${name}`));
  if (!match) throw new Error(`Imagem de projeto não encontrada: src/assets/projects/${name}`);
  return match[1].default;
}
