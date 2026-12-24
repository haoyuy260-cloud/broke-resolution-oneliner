import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I swore I'd cook more; by Jan 2, my smoke alarm was ordering takeout.";

if (ENTRY.length > 110) {
  throw new Error(`Entry is too long: ${ENTRY.length} characters`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, { encoding: "utf8", mode: 0o644 });
