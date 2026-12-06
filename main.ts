// One Line, One Excuse — final-round entry program.
//
// Emits exactly one sentence to /output/entry.txt: the studio's excuse for
// delaying its biggest game once more. The sentence is a fixed string; the
// program only guards the gate (1-200 characters, single line, non-blank)
// and writes it, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function buildEntry(): string {
  return "The dragon ate the release calendar, then asked for seconds.";
}

function assertGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry is ${length} characters, gate needs 1-200`);
  }
  if (text.trim() === "" || text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be one non-blank line");
  }
}

function main(): void {
  const sentence = buildEntry();
  assertGate(sentence);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), sentence, "utf8");
}

main();
