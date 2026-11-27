// png-squeeze-01 entry: lossless PNG recompression for 1280x720 RGBA screenshots.
// Node 22 runs node /bot/main.ts. One run answers all 8 instances in /input/<id>/,
// writing /output/<id>/image.png. Deterministic: no clock, no randomness, no network.
// Strategy: per image, screen colour forms (palette by count/luminance, grey, grey+alpha,
// RGB, RGBA, tRNS key) and per-row filters (fixed, minsum, pairs, brute force), then write
// the winner with zlib level 9 (best of default / filtered / memLevel-9).
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { decodePng } from './png.mjs';
import { encodeImage } from './encode.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (const id of readdirSync(I).sort()) {
  const image = decodePng(new Uint8Array(readFileSync(join(I, id, 'image.png'))));
  if (!image.ok) throw new Error(`${id}/image.png: ${image.why}`);
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'image.png'), encodeImage(image.rgba, image.width, image.height));
}
