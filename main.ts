// boss-line-generator entrypoint.
//
// Generates the one-line entry with the seeded generator, checks it against
// the submitted text byte for byte, then writes it to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR when set) and prints it.
//
// Runs on Node 22+ with type stripping; standard library only.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateLine, ENTRY_SEED, MAX_CHARS } from './generator.js';

const here = dirname(fileURLToPath(import.meta.url));

// The submitted line, kept as a file so the generator's output can be
// verified against it byte for byte instead of trusted blindly.
const submission = readFileSync(join(here, 'submission.txt'), 'utf8');

const line = generateLine(ENTRY_SEED);

if (line !== submission) {
  throw new Error(
    `generator output does not match submission.txt\n` +
      `generated:  ${JSON.stringify(line)}\n` +
      `submitted: ${JSON.stringify(submission)}`,
  );
}
if (line.length < 1 || line.length > MAX_CHARS || line.includes('\n')) {
  throw new Error(`entry must be one line of 1-${MAX_CHARS} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');

// Sanity check: what landed on disk is exactly what was generated.
const written = readFileSync(join(outDir, 'entry.txt'), 'utf8');
if (written !== line) {
  throw new Error('entry.txt on disk differs from the generated line');
}

console.log(line);
console.error(`entry: ${line.length} characters, seed ${ENTRY_SEED}`);
