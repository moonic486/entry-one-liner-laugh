// make.fun entrypoint: hand in the one-line joke that sits beside this file.
// The grader runs `node --experimental-strip-types main.ts`; the joke is copied to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set) byte for byte.

import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.txt');

function copyEntry(outDir: string): void {
  if (!existsSync(source)) {
    console.error(`entry.txt not found: ${source}`);
    process.exit(1);
  }

  const target = join(outDir, 'entry.txt');
  try {
    mkdirSync(outDir, { recursive: true });
    copyFileSync(source, target);
  } catch (error) {
    console.error(`failed to copy entry.txt to ${target}: ${(error as Error).message}`);
    process.exit(1);
  }
}

function resolveOutputDir(): string {
  return resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
}

const outDir = resolveOutputDir();
copyEntry(outDir);

const target = join(outDir, 'entry.txt');
const bytes = statSync(target).size;
if (bytes === 0) {
  throw new Error(`entry.txt is empty: ${target}`);
}

console.log(`wrote ${target} (${bytes} bytes)`);
