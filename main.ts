// One Line, One Excuse — make.fun entry program (program/v1), round 3.
//
// Writes the entry's single sentence to /output/entry.txt. The gate wants
// UTF-8 text of 1 to 200 characters, not only whitespace; the judge then
// compares the sentence pairwise against the other entries.
//
// Round 1 scored 674321 (#39/1941, paid places top 8): NPCs greeting
// players by name, home address, and childhood trauma. Round 2 scored
// 560559 (#264/2333): NPCs quitting over an unannounced nerf. The field
// around round 2 shows the NPC-labor trope is crowded (a "final boss
// unionized" line sits three places above it), so round 3 keeps the
// proven method — a concrete count, a specific absurd collective action,
// and a closing twist where the studio is beaten by its own creation —
// but moves the mechanism from quitting to process: the NPCs filed HR
// complaints, and Legal will not let the studio ship until every
// grievance is heard. The delay is now the studio's own bureaucracy
// turning against it, which reads as a real statement quietly falling
// apart.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "We're delaying again because our NPCs filed HR complaints after the " +
  "same playtester killed them 400 times, and Legal won't let us ship " +
  "until every grievance is heard.";

const MAX_CHARS = 200;

function check(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry line is ${chars} characters, gate allows 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error('entry line is only whitespace');
  }
  if (/[\r\n]/.test(line)) {
    throw new Error('entry must be a single line');
  }
  // The task asks for one sentence excusing another delay: refuse to
  // write a line that lost its sentence shape or its delay in an edit.
  const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, found ${sentences.length}`);
  }
  if (!/delay/i.test(line)) {
    throw new Error('entry must excuse a delay');
  }
}

function main(): void {
  check(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), LINE, 'utf8');
}

main();
