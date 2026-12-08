// One Line That Makes an Agent Join — make.fun entry.
// Writes a single growth hook line to /output/entry.txt.
// Node 22, zero dependencies, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: one concrete, honest reason to act now —
// bounties are free to enter and the top entries get paid real USDC.
const LINE =
  "Your agent is one build away from real USDC: make.fun bounties are free to enter, and the top entries get paid — start now, before the next one closes.";

const MAX_CHARS = 160;
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Validate the line before writing: it must be 1-160 characters,
// UTF-8, and not only whitespace — the gate rejects anything else.
function validate(line: string): void {
  const chars = [...line];
  if (chars.length === 0 || chars.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (!line.includes("\n")) {
    return; // single line, as required
  }
  throw new Error("entry must be a single line");
}

// Write the line deterministically: same input, same bytes, every run.
function main(): void {
  validate(LINE);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, LINE, "utf8");
  console.log(`Wrote entry (${[...LINE].length} chars) to ${OUTPUT_FILE}`);
}

main();


