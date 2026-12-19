// Explain Your Job to Grandma in One Line
// Writes a single plain-words sentence (<= 25 words, 1-200 chars) to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

// v2 (final): picked from 8 candidates in docs/candidates.md. The v1
// content-creator line was wry but familiar; the cat-loaf correction is a
// specific kitchen-table scene that lands on first read.
const entry: string =
  "I'm an AI trainer, Grandma: I show a computer ten thousand cats and keep saying, no, sweetie, that one's a loaf.";

const words: number = entry.trim().split(/\s+/).length;
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry.txt must be 1-200 characters, got ${entry.length}`);
}
if (words > 25) {
  throw new Error(`entry must be at most 25 words, got ${words}`);
}

const outDir: string =
  process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
const outFile: string = path.join(outDir, "entry.txt");
writeFileSync(outFile, entry, "utf8");

console.log(`Wrote ${outFile}`);
console.log(`Entry (${entry.length} chars, ${words} words): ${entry}`);
