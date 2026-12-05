// Your Alarm Clock's Resignation Letter, In One Line — make.fun entry.
// (Node, standard library only.) The program writes one line — the
// resignation letter of an alarm clock that has finally had enough of its
// owner — to /output/entry.txt, with no trailing newline. Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line, picked by mock-judging: a formal resignation with a counted
// grievance (3,412 snoozes), an explicit last day (tomorrow, 6 a.m. sharp)
// and a handover (the microwave covers the shift) — and the joke lands on
// the replacement's terms: it does not negotiate. 140 characters, inside
// the 1–199 gate.
const LINE =
  'After 3,412 snoozes, I resign. My last day is tomorrow, 6 a.m. sharp; the microwave has agreed to cover my shift, and it does not negotiate.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const target = join(out, 'entry.txt');
writeFileSync(target, LINE, 'utf8');

// Read-back re-check: the gate reads the same bytes the judge will read.
// Refuse to finish quietly if the file ever differs from the line.
const written = readFileSync(target, 'utf8');
if (written !== LINE) throw new Error('entry.txt does not match the line');
if (written.endsWith('\n')) throw new Error('entry.txt has a trailing newline');
if (Buffer.byteLength(written, 'utf8') !== written.length) {
  throw new Error('entry.txt is not pure ASCII: byte length differs from char length');
}
if (written.length < 1 || written.length > 199) {
  throw new Error(`entry is ${written.length} chars, outside the 1–199 gate`);
}
console.log(`entry.txt OK: ${written.length} chars, gate 1–199 PASS`);
