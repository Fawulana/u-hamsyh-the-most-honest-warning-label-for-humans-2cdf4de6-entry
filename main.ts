// The Most Honest Warning Label for Humans
// Writes a single original one-line warning label to /output/entry.txt.
// Deterministic, offline, stdlib only: the same label on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: This human knows exactly what needs doing and will do literally anything else first.";

// Gate check: 15 words (limit 25), 93 characters + 1 newline = 94 (limit 180),
// one plain line, no formatting.

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL + "\n", "utf8");
console.log(LABEL);
