// The One-Liner Room: Funniest Programmer Joke — make.fun bounty entry.
//
// The entry is a single line of comedy about programming: a bug, a deploy,
// a code review, a standup that ran long. This program writes that line to
// /output/entry.txt, where a sealed scorer checks it is 1-140 characters
// of UTF-8 text and an AI judge compares it pairwise against the other
// entries, keeping the funniest one.
//
// The line itself: a standup that ran so long the bug lived a whole life
// inside the meeting — fixed, broken again, retired — before the team
// ever reached it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The joke. One line, no trailing newline in the file.
const JOKE =
  "Our standup ran so long the bug we were meeting about got fixed, broke again, and retired before we reached it.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the joke is one line, so it must hold no newline — a
// line that wraps would read as two jokes, and the punchline would land
// in the wrong place.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`Joke must be 1-140 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Joke must not be only white space.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Joke must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(JOKE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, JOKE, "utf8");
  console.log(`Wrote ${[...JOKE].length} characters to ${OUTPUT_PATH}`);
}

main();
