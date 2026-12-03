// Name the Final Boss — entry program.
// Writes one name (1-60 characters, one to three words) to
// /output/entry.txt: the name of a video game's final boss.
// "The Unfinished God": a being that was never completed, so it
// cannot be beaten the way finished things can — epic, memorable,
// and it hints at scale and menace without explaining itself.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The Unfinished God";

// The sealed scorer only accepts 1-60 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 60) {
    throw new Error(`entry line must be 1-60 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  const words = line.trim().split(/\s+/);
  if (words.length < 1 || words.length > 3) {
    throw new Error(
      `entry name must be one to three words, got ${words.length}`,
    );
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
