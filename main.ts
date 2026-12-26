import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE: string =
  "Thank you for leaving exactly two drops: too little for a cup, just enough to make brewing the next pot officially somebody else's job.";

function writeNote(directory: string): void {
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), NOTE, "utf8");
}

function checkedNote(): string {
  const characters: number = [...NOTE].length;
  if (characters < 1 || characters > 180 || NOTE.trim().length === 0) {
    throw new Error("note must contain 1 to 180 characters");
  }
  return NOTE;
}

function main(): void {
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
