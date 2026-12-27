import type { ImageMetadata } from 'astro';
import { preparedPath } from './preparedPhoto';

// The keys look like the paths in the JSON files: /src/assets/news/photo.jpg
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/{gallery,news-prepared}/**/*.{jpg,jpeg,png,webp}',
);

/** Loads a photo by its path. A missing file fails the build. */
export async function loadPhoto(path: string) {
  const load = files[preparedPath(path)];
  if (!load) throw new Error(`Photo from src/data not found: ${path}`);
  return (await load()).default;
}
