import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { faviconSvg } from '../data/favicon';

// For Google, which doesn't list SVG as a supported format and recommends more than 48 pixels
export const GET: APIRoute = async () => {
  // Renders the 100 units of the SVG larger than needed, so that the edges stay smooth
  const png = await sharp(Buffer.from(faviconSvg), { density: 288 }).resize(96, 96).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
