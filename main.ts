// The Dinner Table Argument Line.
// Writes one single-line unpopular food opinion (<=180 chars) that could
// spark an argument at any dinner table: salting your food before tasting
// it is not seasoning, it is a vote of no confidence in the cook — and the
// cook is sitting right there. The turn in the last clause makes the
// familiar etiquette complaint land as an accusation aimed across the table.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  "Salting your food before tasting it isn't seasoning, it's a vote of no confidence in the cook — and the cook is sitting right there.";

if ([...ENTRY].length > 180) throw new Error('entry over 180 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
