export const isHeic = (path: string) => /\.hei[cf]$/i.test(path);

/** Where the integration heicPhotos puts the JPEG of a HEIC photo. The folder is not in Git. */
export const convertedPath = (path: string) =>
  path.replace('/src/assets/news/', '/src/assets/news-converted/').replace(/\.hei[cf]$/i, '.jpg');
