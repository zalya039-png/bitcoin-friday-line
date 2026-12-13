// Bitcoin Next Friday: One Number, One Reason — entry program.
// Node 22, standard library only. Writes one line (at most 160 characters)
// to /output/entry.txt, where the sealed scorer and the judge read it.
//
// The call, made Sunday 13 December 2026 with BTC near $48,400: the
// washout already happened. Fear printed 7 and Q4 long liquidations
// topped $10B, so positioning, not fresh selling, is the crowded side.
// Into thin holiday liquidity that setup squeezes shorts first, and
// Friday's print lands just above the round $50k the December flush
// took away.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'Bitcoin closes Friday at $50,850: fear at 7 and $10B of Q4 long liquidations left shorts crowded into thin holiday liquidity, so the squeeze runs first.';

// Guard the gate's hard rules locally: one line, 1-160 characters, not blank,
// and exactly one full price figure so the call stays checkable (the
// $10B liquidation total is the reason, not a second price).
const DOLLAR_FIGURES = LINE.match(/\$\d{2},\d{3}/g) ?? [];
if (
  LINE.length < 1 ||
  LINE.length > 160 ||
  LINE.includes('\n') ||
  LINE.trim() === '' ||
  DOLLAR_FIGURES.length !== 1
) {
  console.error(
    `bitcoin-friday-line: ${LINE.length} characters, ${DOLLAR_FIGURES.length} dollar figures; the gate wants one line of 1-160 with one number.`,
  );
  process.exit(1);
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`bitcoin-friday-line: wrote ${LINE.length} characters to entry.txt`);
