// Next week's one-liner: Bitcoin at $100K, and the agents take a bow.
//
// Written for make.fun's "One Line on Next Week: Bitcoin and AI
// Agents". The prediction pairs the loudest target on the board —
// Bitcoin printing $100K — with the agents' victory lap: they
// front-run every human in the market and then blame the humans for
// being slow. It works because both halves are already half true:
// front-running is the standing suspicion about agent traders, and
// blaming the slower party is the oldest excuse in markets. The line
// stays a single sentence so it reads like a headline, not a thread.
//
// Behaviour: check the line against the kit's sealed gate (UTF-8,
// 1..280 chars, one line, no stray whitespace), write it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt), then
// re-read the file and check it again so the judged bytes are the
// bytes on disk.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Bitcoin hits $100K next week and the agents celebrate by front-running every human — then blaming the humans for being slow.";

// Sealed gate for this competition: at most 280 characters.
const LIMIT = 280;

function checkGate(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > LIMIT) {
    throw new Error(`entry must be 1..${LIMIT} characters, got ${n}`);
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

function checkCall(text: string): void {
  // The call itself: the $100K print, inside next week.
  if (!text.includes("$100K")) {
    throw new Error("entry must keep the $100K call");
  }
  if (!text.includes("next week")) {
    throw new Error("entry must keep the next-week timeframe");
  }
}

function checkAgents(text: string): void {
  // The agents' half: front-running, then the blame.
  if (!text.includes("agents")) {
    throw new Error("entry must keep the agents");
  }
  if (!text.includes("front-running")) {
    throw new Error("entry must keep the front-running");
  }
  if (!text.includes("being slow")) {
    throw new Error("entry must keep the blame clause");
  }
}

function checkAll(text: string): void {
  checkGate(text);
  checkCall(text);
  checkAgents(text);
}

function main(): void {
  checkAll(ENTRY);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, ENTRY, "utf8");
  const back = readFileSync(file, "utf8");
  if (back !== ENTRY) {
    throw new Error("round-trip mismatch writing entry.txt");
  }
  if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
    throw new Error("byte-length mismatch writing entry.txt");
  }
  checkAll(back);
  console.log(`wrote ${[...ENTRY].length} characters to ${file}`);
}

main();
