import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import decodeHeic from 'heic-decode';
import sharp from 'sharp';
import { convertedPath, isHeic } from '../data/heic';

// iPhones save photos as HEIC, which neither browsers nor Astro can read. This turns the ones used
// in the news into JPEGs before the build, so the owner can upload photos as they are.
export default function heicPhotos(): AstroIntegration {
  return {
    name: 'heic-photos',
    hooks: {
      'astro:config:setup': async ({ config, command, addWatchFile, logger }) => {
        if (command === 'preview') return;
        const newsFile = new URL('src/data/news.json', config.root);
        // Restarts the dev server, so that new photos are converted as well
        addWatchFile(newsFile);

        // Skip expired entries. The day of tolerance is for the time zone of the build server.
        const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
        const entries: { image?: string | null; showUntil?: string | null }[] =
          JSON.parse(await readFile(newsFile, 'utf8')).news ?? [];

        for (const { image, showUntil } of entries) {
          if (!image || !isHeic(image) || (showUntil && showUntil < yesterday)) continue;
          const source = fileURLToPath(new URL(`.${image}`, config.root));
          const target = fileURLToPath(new URL(`.${convertedPath(image)}`, config.root));
          // A missing photo is reported by loadPhoto
          if (!existsSync(source) || existsSync(target)) continue;
          await mkdir(dirname(target), { recursive: true });
          await writeFile(target, await toJpeg(await readFile(source)));
          logger.info(`Converted ${basename(source)}`);
        }
      },
    },
  };
}

async function toJpeg(file: Buffer) {
  const { format, icc } = await sharp(file).metadata();
  // Some programs only change the file name
  if (format !== 'heif') return sharp(file).autoOrient().jpeg({ quality: 90 }).toBuffer();

  // sharp reads the metadata of HEIC, but not the picture. The decoder already rotates it.
  const { width, height, data } = await decodeHeic({ buffer: file });
  const jpeg = await sharp(Buffer.from(data.buffer, data.byteOffset, data.byteLength), {
    raw: { width, height, channels: 4 },
  })
    .removeAlpha()
    .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 90 })
    .toBuffer();
  return icc ? embedColorProfile(jpeg, icc) : jpeg;
}

// The decoder drops the color profile, without it the colors of iPhone photos look pale. sharp can
// only convert to a profile, not label a picture with one, so insert the JPEG segment by hand.
function embedColorProfile(jpeg: Buffer, icc: Buffer) {
  const label = Buffer.from('ICC_PROFILE\0\x01\x01', 'latin1');
  const length = 2 + label.length + icc.length;
  // Larger profiles would have to be split. The ones from iPhones have about 500 bytes.
  if (length > 0xffff) return jpeg;
  const header = Buffer.from([0xff, 0xe2, length >> 8, length & 0xff]);
  return Buffer.concat([jpeg.subarray(0, 2), header, label, icc, jpeg.subarray(2)]);
}
