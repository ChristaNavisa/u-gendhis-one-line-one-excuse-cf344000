// One Line, One Excuse — entry program.
//
// Writes a single sentence to /output/entry.txt: the studio's excuse for
// delaying its biggest game yet again. One line, 66 characters, no newline,
// so the file holds exactly the sentence the judge reads.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "QA found one bug so beautiful we rebuilt the whole game around it.";

// The gate only accepts UTF-8 text of 1 to 200 characters, not only
// whitespace, on a single line — refuse loudly instead of writing a
// file the scorer would reject.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, must be 1-200`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
