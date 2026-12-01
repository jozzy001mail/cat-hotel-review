import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line cat hotel review: bed, food, staff — no mercy, all in one breath.
const ENTRY =
  "One star. The bed was a lap that kept standing up, the kitchen reheated yesterday's dinner, and the manager tried to kiss me.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate: one line, 1–159 chars. Fail loudly rather than submit an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 159 || ENTRY.includes("\n")) {
  throw new Error(`Entry violates the 1–159 char one-line gate: ${ENTRY.length} chars`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
