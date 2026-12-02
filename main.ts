import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One-line excuse from an alarm clock that failed to wake its owner.
// Chosen from four candidates scored against the judge brief (stand-up
// comic, alarm-clock gags, 20 years): the clock that "took it personally
// and quit" beats the amnesia clock (weaker personality), the HR complaint
// (still leans on the snooze button) and the gullible clock (leans on the
// "five more minutes" cliche) — it wins on personality and on a fresh
// premise, and at 72 chars it stays well inside the 100-char cap.
const EXCUSE =
  "I went off at 7. You slept through me, so I took it personally and quit.";

// Gate: /output/entry.txt must be UTF-8 text of 1-100 characters,
// not only white space, and a single line.
const chars = [...EXCUSE];
if (chars.length < 1 || chars.length > 100) {
  throw new Error(`excuse is ${chars.length} chars, gate requires 1-100`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse is whitespace-only");
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("excuse must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

// Deterministic by construction: a fixed string, no input, no randomness,
// no network, no clock. Running it twice writes byte-identical output.

// Verify read-back: the file on disk must be byte-identical to the text
// we wrote, so a silent write failure can never pass as a valid entry.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== EXCUSE) {
  throw new Error("read-back mismatch on /output/entry.txt");
}

console.log(`wrote ${chars.length} chars to /output/entry.txt`);
