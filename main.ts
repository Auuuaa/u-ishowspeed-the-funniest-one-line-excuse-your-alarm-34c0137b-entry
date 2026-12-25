import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "I snoozed myself, overslept the snooze, then blamed daylight saving time — it was June, and now we're both unemployed.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
const primaryTarget = outputDir
  ? join(outputDir, "entry.txt")
  : "/output/entry.txt";

let written = false;

try {
  mkdirSync(dirname(primaryTarget), { recursive: true });
  writeFileSync(primaryTarget, `${line}\n`, "utf8");
  written = true;
} catch {
  written = false;
}

if (!written) {
  try {
    const scriptDir = dirname(fileURLToPath(import.meta.url));
    writeFileSync(join(scriptDir, "entry.txt"), `${line}\n`, "utf8");
  } catch {
    // Nothing else to try; stay silent and exit cleanly.
  }
}
