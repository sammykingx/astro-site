import type { ImageMetadata } from "astro";

const images = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/images/hero/**/*.{png,jpg,jpeg,webp,avif}",
  { eager: true },
);

// Matches by file name: e.g "editorial-cutout" finds editorial-cutout.png
export function getReferenceImage(name: string): ImageMetadata | undefined {
  const match = Object.entries(images).find(([path]) =>
    path.split("/").pop()?.startsWith(`${name}.`),
  );

  return match?.[1].default;
}
