import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One-line cat hotel review: bed, food, staff — no mercy, all in one breath.
const ENTRY =
  "One star. The bed was a lap that kept standing up, the kitchen reheated yesterday's dinner, and the manager tried to kiss me.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
