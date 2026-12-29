#!/usr/bin/env node
/**
 * Zero-dependency 1:1 tattoo stencil multi-page poster tiling calculator.
 * Usage: node tiling-calculator.mjs <widthInches> [aspectRatio=1] [paperId=letter]
 * Example: node tiling-calculator.mjs 12 1.2 letter
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const paperData = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'specs/spirit-paper.json'), 'utf8')
);

const args = process.argv.slice(2);
const widthIn = Math.max(0.5, Number.parseFloat(args[0] ?? '6'));
const aspectRatio = Math.max(0.05, Number.parseFloat(args[1] ?? '1'));
const paperId = (args[2] ?? 'letter').toLowerCase();
const sheet = paperData.sheets[paperId];

if (!sheet) {
  console.error(`Unknown paperId "${paperId}". Choose one of: ${Object.keys(paperData.sheets).join(', ')}`);
  process.exit(1);
}

const heightIn = widthIn / aspectRatio;
const eps = 1e-4;
const cols = Math.max(1, Math.ceil((widthIn - eps) / sheet.printableWidthIn));
const rows = Math.max(1, Math.ceil((heightIn - eps) / sheet.printableHeightIn));
const totalPages = cols * rows;

const targetPx300W = Math.round(widthIn * 300);
const targetPx300H = Math.round(heightIn * 300);
const targetPx203W = Math.round(widthIn * 203);
const targetPx203H = Math.round(heightIn * 203);

const result = {
  paper: sheet.label,
  marginIn: paperData.marginIn,
  physicalSize: {
    widthIn: Number(widthIn.toFixed(2)),
    heightIn: Number(heightIn.toFixed(2)),
    widthCm: Number((widthIn * 2.54).toFixed(1)),
    heightCm: Number((heightIn * 2.54).toFixed(1)),
  },
  tiling: { cols, rows, totalPages },
  recommendedPixels: {
    at300Dpi: `${targetPx300W} x ${targetPx300H} px`,
    at203Dpi: `${targetPx203W} x ${targetPx203H} px`,
  },
};

console.log(JSON.stringify(result, null, 2));
