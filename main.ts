// Standup Alibi Sprint — a cat that declines your standup for you, 180 characters or fewer.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Voice: deadpan surrender — the cat opened the calendar, and her judgment was better than mine.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I missed standup because my cat sat on my laptop, opened my calendar, and declined the meeting on my behalf — and honestly, her judgment was better than mine.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
// Read back and confirm the file holds exactly the line we meant to submit.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
// Second-pass verification: byte length and single-line shape, as the gate checks them.
const bytes = Buffer.byteLength(readFileSync(outPath, "utf8"), "utf8");
if (bytes < 1 || LINE.length > 180 || LINE.includes("\n")) {
  throw new Error("entry failed write-back verification");
}
console.log(`verified ${bytes} UTF-8 bytes, single line`);
