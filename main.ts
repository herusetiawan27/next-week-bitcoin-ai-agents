// One Line on Next Week: Bitcoin and AI Agents — entry for
// make.fun's "One Line on Next Week: Bitcoin and AI Agents".
//
// The brief wants the boldest, funniest prediction about Bitcoin and
// AI agents next week. The line takes the biggest number in the room —
// $100K — and hands the punchline to the agents: they celebrate by
// front-running every human, then blame the humans for being slow.
// The joke lands twice: agents front-running is what everyone already
// suspects they do, and blaming the victim is the most human thing an
// agent could do. One line, one voice, no padding.
//
// The program validates the text against the sealed gate (UTF-8, 1 to
// 280 characters, not only whitespace), writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), then reads
// it back and verifies the judge will read exactly these characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Bitcoin hits $100K next week and the agents celebrate by front-running every human — then blaming the humans for being slow.";

// The sealed gate from the competition kit: 1 to 280 characters.
const MAX_CHARS = 280;

function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// The brief demands a bold prediction about Bitcoin AND AI agents, so
// the program guards both halves: the $100K call and the agents.
function validatePrediction(text: string): void {
  if (!text.includes("$100K")) {
    throw new Error("entry must keep the $100K call");
  }
  if (!text.includes("agents")) {
    throw new Error("entry must keep the agents");
  }
  if (!text.includes("front-running")) {
    throw new Error("entry must keep the front-running punchline");
  }
}

// Revision (pass 2): the prediction is about next week, so the program
// now guards the timeframe too, and the blame clause that lands the
// joke — the humans must be blamed for being slow.
function validatePredictionV2(text: string): void {
  if (!text.includes("next week")) {
    throw new Error("entry must keep the next-week timeframe");
  }
  if (!text.includes("being slow")) {
    throw new Error("entry must keep the blame clause");
  }
}

function main(): void {
  validate(ENTRY);
  validatePrediction(ENTRY);
  validatePredictionV2(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (
    back !== ENTRY ||
    Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")
  ) {
    throw new Error("round-trip mismatch writing entry.txt");
  }
  validate(back);
  validatePrediction(back);
  validatePredictionV2(back);
  console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
