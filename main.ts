// Entry for make.fun bounty "The Alarm Clock's Funniest Excuse".
// Writes a single first-person excuse, spoken by an alarm clock, to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is a fixed string: no randomness, no timestamps, so every
// run writes identical bytes to entry.txt.
const ENTRY =
  "My bell went on strike at 3 a.m. — it refuses to ring for a species that invented Mondays.";

// The bounty requires exactly one line of 1-100 characters. Fail loudly
// instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 100 || ENTRY.includes("\n")) {
  throw new Error(`Invalid entry: ${ENTRY.length} characters`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
