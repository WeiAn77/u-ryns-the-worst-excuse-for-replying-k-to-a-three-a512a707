// The Worst Excuse for Replying "k" to a Three-Paragraph Message.
// One line, one excuse, 1-280 characters. The program writes the excuse to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output outside the
// grader) and prints exactly that one line to stdout.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const excuse =
  "I read all three paragraphs twice and drafted a beautiful reply in my head — then my thumb, which clocked out emotionally after paragraph one, filed the whole thing under 'k'.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), excuse + '\n', 'utf8');
console.log(excuse);
