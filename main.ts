/**
 * Two Drops Left — passive-aggressive coffee machine note.
 *
 * Harness contract (program/v1): write one note of 1–180 characters to
 * entry.txt inside MAKEFUN_OUTPUT_DIR (falling back to /output, then a
 * local output/ directory), and echo the same note to stdout. The note
 * text itself is the entry; everything else here is just delivery.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE: string =
  "Thank you for leaving exactly two drops: too little for a cup, just enough to make brewing the next pot officially somebody else's job.";

function writeNote(directory: string): void {
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), NOTE, "utf8");
}

// Guard the sealed gate locally: a note outside 1–180 characters (counted
// by code point, so punctuation and apostrophes count once each) or a
// whitespace-only note would be rejected, so fail loudly instead of
// writing an invalid entry.
function checkedNote(): string {
  const characters: number = [...NOTE].length;
  if (characters < 1 || characters > 180 || NOTE.trim().length === 0) {
    throw new Error("note must contain 1 to 180 characters");
  }
  return NOTE;
}

function main(): void {
  // Validate first, then deliver: preferred output dir, /output default,
  // and finally ./output so a local run still produces entry.txt.
  checkedNote();
  const preferred: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    writeNote(preferred);
  } catch {
    try {
      writeNote(join(process.cwd(), "output"));
    } catch {
      // The note is printed below even if every writable location fails.
    }
  }
  console.log(NOTE);
}

main();
