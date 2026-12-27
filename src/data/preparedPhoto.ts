const newsFolder = '/src/assets/news/';

export const isHeic = (path: string) => /\.hei[cf]$/i.test(path);

/**
 * Where the integration newsPhotos puts the working copy of a news photo. The folder is not in Git.
 * Uploads keep their file name, but Vite can't import names with characters
 * like "?", and the glob in photos.ts expects lowercase extensions.
 */
export function preparedPath(path: string) {
  if (!path.startsWith(newsFolder)) return path;
  const name = path
    .slice(newsFolder.length)
    .replace(/\.\w+$/, (extension) => extension.toLowerCase())
    .replace(/\.hei[cf]$/, (extension) => `${extension}.jpg`)
    .replace(/[^\w.-]/g, (character) => `_${character.charCodeAt(0).toString(16)}_`);
  return `/src/assets/news-prepared/${name}`;
}
