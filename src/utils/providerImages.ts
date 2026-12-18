import type { ImageMetadata } from "astro";

const PROVIDER_IMAGE_PREFIX = "/img/providers/";

// Raster logos are processed by Astro's image pipeline (resized + converted to WebP).
const rasterModules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/providers/*.{png,jpg,jpeg,webp,avif,gif}",
  { eager: true },
);

// SVGs are passed through as-is; import them as URLs to avoid the image
// pipeline emitting a second untransformed copy.
const svgModules = import.meta.glob<string>("../assets/providers/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

const imagesByFilename = new Map<string, ImageMetadata | string>();
for (const [filePath, module] of Object.entries(rasterModules)) {
  const filename = filePath.split("/").pop();
  if (filename && module.default) {
    imagesByFilename.set(filename, module.default);
  }
}
for (const [filePath, url] of Object.entries(svgModules)) {
  const filename = filePath.split("/").pop();
  if (filename) {
    imagesByFilename.set(filename, url);
  }
}

/**
 * Resolves a provider image path from provider data (e.g. "/img/providers/foo.png")
 * to an imported ImageMetadata (raster) or asset URL (SVG).
 */
export function resolveProviderImage(
  image?: string,
): ImageMetadata | string | undefined {
  if (!image) return undefined;
  const filename = image.startsWith(PROVIDER_IMAGE_PREFIX)
    ? image.slice(PROVIDER_IMAGE_PREFIX.length)
    : image;
  return imagesByFilename.get(filename);
}
