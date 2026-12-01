import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Exhibit 47: a remote control, a 2026 household wand that let one person, from the sofa, silence the room, summon moving pictures, and lose the wand itself between the cushions at least once a week.";

const MAX_CHARS = 280;

function writeEntry(): void {
  if (LINE.length > MAX_CHARS) {
    throw new Error(`line is ${LINE.length} characters, over the 280 limit`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt differs from the line");
  }
}

writeEntry();
