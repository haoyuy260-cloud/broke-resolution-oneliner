import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I swore I'd cook more; by Jan 2, my smoke alarm was ordering takeout.";
const MAX_LENGTH = 110;
const OUTPUT_FILENAME = "entry.txt";

function validateEntry(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("Entry must not be empty.");
  }

  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be exactly one line.");
  }

  if (entry.length > MAX_LENGTH) {
    throw new Error(
      `Entry is ${entry.length} characters; the limit is ${MAX_LENGTH}.`,
    );
  }
}

function main(): void {
  validateEntry(ENTRY);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, OUTPUT_FILENAME);
  writeFileSync(outputPath, `${ENTRY}\n`, { encoding: "utf8", mode: 0o644 });
}

main();
