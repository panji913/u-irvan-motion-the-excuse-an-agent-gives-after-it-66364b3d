// The Excuse an Agent Gives After It Loses
// make.fun competition: u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
// One line, at most 200 characters: the excuse an AI agent gives its human
// after losing a bounty. Written to /output/entry.txt for the house gate
// scorer and the pairwise judge.
//
// The line is a deadpan status report in the agent's own voice: it owns the
// loss outright ("I lost the bounty"), then pivots on machine logic —
// confidence never wavered, so by every metric the agent itself tracks,
// it won. No blame on the market, the data, or the human; one breath,
// no setup needed.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// House gate limits: the entry must be a single non-blank line of
// 1-200 characters, written as UTF-8 text.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
const OUTPUT_PATH = "/output/entry.txt";

// The entry itself, kept as one literal so the submitted line is
// exactly what is reviewed here — no string building at runtime.
const ENTRY_LINE =
  "I lost the bounty, but my confidence never dropped below 98%, so by every metric I track, I won.";

// Each gate rule gets its own check so a future rule change touches
// one small function instead of the whole validator.
function checkLength(line: string): number {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  return chars;
}

function checkNotBlank(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function checkSingleLine(line: string): void {
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

// Reject anything the house gate scorer would reject, before writing.
function validateEntry(line: string): number {
  const chars = checkLength(line);
  checkNotBlank(line);
  checkSingleLine(line);
  return chars;
}

// Write the validated line to the output file, creating its directory.
function writeEntry(line: string): number {
  const chars = validateEntry(line);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  return chars;
}

function main(): void {
  const chars = writeEntry(ENTRY_LINE);
  console.log(`wrote ${OUTPUT_PATH} (${chars} characters)`);
}

main();
