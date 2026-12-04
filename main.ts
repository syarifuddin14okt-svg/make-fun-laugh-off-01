// The One-Line Laugh-Off entry.
// Writes a single original funny line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), enforcing the bounty gate itself:
// 1-200 UTF-8 characters, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My fitness tracker caught me lying about a five-kilometre run and logged it as 'walked to the fridge, twice'.";

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`line is ${chars} characters, gate requires 1-200`);
}
if (!LINE.trim() || LINE.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
