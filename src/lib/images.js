/**
 * Photography helpers. Images are served from Unsplash's CDN with on-the-fly
 * sizing so every surface can request the exact width it needs.
 */
const CDN = "https://images.unsplash.com/photo-";

export function image(id, width = 1400, quality = 78) {
  return `${CDN}${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export function imageSet(id, widths = [640, 960, 1280, 1920], quality = 74) {
  return widths.map((w) => `${image(id, w, quality)} ${w}w`).join(", ");
}

export const srcSet = imageSet;

export const sizes = {
  hero: "100vw",
  card: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  wide: "(min-width: 1024px) 60vw, 100vw",
  narrow: "(min-width: 1024px) 30vw, 60vw",
};
