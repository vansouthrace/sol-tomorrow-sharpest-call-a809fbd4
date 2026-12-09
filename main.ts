// SOL Tomorrow: The Sharpest One-Line Call
// Writes one exact SOL/USD price call for tomorrow (2026-12-10) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "SOL taps $67.10 tomorrow as the $58.50 double-bottom holds and perp funding flips positive, forcing bears to cover into thin year-end liquidity.";

const MAX_CHARS = 160;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`Line is ${LINE.length} chars, outside the 1-${MAX_CHARS} gate.`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("Line must be a single line with no surrounding whitespace.");
}
if (!LINE.includes("$67.10") || !LINE.includes("tomorrow")) {
  throw new Error("Line must name the exact price and the day.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
