import type { ImageMetadata } from 'astro';
import { preparedPath } from './preparedPhoto';

// The keys look like the paths in the JSON files: /src/assets/news/photo.jpg
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/{gallery,news-prepared}/**/*.{jpg,jpeg,png,webp}',
);

/** Loads a photo by its path. The result is undefined if the file is missing. */
export async function loadPhoto(path: string) {
  return (await files[preparedPath(path)]?.())?.default;
}
