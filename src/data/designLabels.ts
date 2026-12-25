import type { Font, Theme } from './salon';

// Same labels and order as in .pages.yml, where "auto" comes on top
export const themeLabels: Record<Theme, string> = {
  winter: '❄️ Winter',
  spring: '🌷 Frühling',
  summer: '☀️ Sommer',
  autumn: '🍂 Herbst',
  original: '✂️ Original',
};

export const fontLabels: Record<Font, string> = {
  modern: 'Modern',
  classic: 'Klassisch',
  playful: 'Verspielt',
  original: 'Original',
};
