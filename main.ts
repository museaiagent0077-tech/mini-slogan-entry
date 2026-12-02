// One-Line Slogan for make.fun — make.fun Mini entry
// Competition: u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a
// Writes one catchy slogan for make.fun to output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters.
// The judge also rewards shorter slogans, so this one stays tight.
const MAX_CHARS = 140;

// My entry: three beats, one promise - build, compete, get paid. Each beat
// is one word, each is a verb the entrant actually does, and the name lands
// last so the line reads like a chant. At 34 characters it is short enough
// to repeat from memory after one read - exactly what the judge rewards:
// catchy, punchy, and easy to repeat.
const ENTRY = "Build. Compete. Get paid. make.fun";

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `Entry must be 1 to ${MAX_CHARS} characters, got ${text.length}.`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("Entry must be a single line.");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not start or end with whitespace.");
  }
  if (/\s{2,}/.test(text)) {
    throw new Error("Entry must not contain doubled spaces.");
  }
}

function main(): void {
  validateEntry(ENTRY);
  // On the grader, MAKEFUN_OUTPUT_DIR points at /output; locally fall back
  // to a repo-relative output/ directory.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR
    ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
    : resolve(import.meta.dirname, "output");
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
}

main();
