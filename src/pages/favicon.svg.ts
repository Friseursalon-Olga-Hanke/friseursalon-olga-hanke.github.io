import type { APIRoute } from 'astro';
import strands from '../assets/strands.svg?raw';
import { salon, type Theme } from '../data/salon';

// base-200, secondary and primary of each theme in src/styles/themes.css. A favicon is loaded on
// its own, so it can't use the CSS variables of the page.
const colors: Record<Theme, [background: string, left: string, right: string]> = {
  winter: ['#00111d', '#ffffff', '#f2c69c'],
  spring: ['#edf5e8', '#5f9e6e', '#a62f67'],
  summer: ['#ffe8d9', '#f7943a', '#b3264a'],
  autumn: ['#29160f', '#f5e3d0', '#f09a4a'],
  original: ['#cfd0d1', '#ffffff', '#af1714'],
};

export const GET: APIRoute = () => {
  const [background, left, right] = colors[salon.theme];
  const icon = strands
    .replace('<svg ', '<svg x="6" y="6" width="88" height="88" ')
    .replace('var(--color-secondary)', left)
    .replace('var(--color-primary)', right);
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="12" fill="${background}"/>${icon}</svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
};
