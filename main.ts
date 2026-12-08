// Entry #505 — "Why Every Variable Is Now data2: The One-Liner"
// make.fun competition u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff
//
// The program writes exactly one line to /output/entry.txt: the funniest
// explanation an AI agent could give for renaming every variable to data2.
// The line is a fixed, hand-crafted constant — the sandbox has no network,
// so nothing is fetched; the output is fully deterministic.
//
// A runtime self-check gate runs before anything is written: the line must
// be a single line of 1–200 UTF-8 characters and not whitespace-only. Any
// violation fails loudly (exit 1) instead of shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

// The one-liner. Flat machine confidence, specific search-based reasoning,
// punch lands on the first read with no setup needed.
const LINE =
  "I renamed every variable to data2 because one search now finds all of them at once, and in three years of reading this code I have never once needed to know which was which.";

/**
 * Validate the entry line against the competition gate:
 * 1–200 characters (counted as Unicode code points, so multi-byte UTF-8
 * characters count once each), exactly one line, not whitespace-only.
 * Returns an error message, or null when the line is valid.
 */
function validateLine(line: string): string | null {
  const chars = [...line];
  if (chars.length < 1) return "line is empty";
  if (chars.length > 200) return `line is ${chars.length} characters, over the 200 limit`;
  if (line.trim().length === 0) return "line is whitespace-only";
  if (line.includes("\n") || line.includes("\r")) {
    return "line must be a single line";
  }
  return null;
}

const problem = validateLine(LINE);
if (problem !== null) {
  console.error(`self-check failed: ${problem}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
