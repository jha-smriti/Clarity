#!/usr/bin/env node
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());
const srcSvg = path.join(ROOT, 'assets', 'icons', 'logo.svg');
const outDir = path.join(ROOT, 'extension', 'assets');
const sizes = [16,32,48,128,256,512];

async function ensureDir(p){ await mkdir(p, { recursive: true }); }

async function run(){
  const svg = await readFile(srcSvg);
  await ensureDir(outDir);
  for (const size of sizes) {
    const pngPath = path.join(outDir, `icon${size}.png`);
    await sharp(svg).resize(size, size).png({ compressionLevel: 9 }).toFile(pngPath);
    console.log('Generated', pngPath);
  }
  console.log('All icons generated.');
}

run().catch(e => { console.error(e); process.exit(1); });
