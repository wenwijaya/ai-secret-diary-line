// The AI's Secret Diary: One Brutally Honest Line
// A program/v1 entry: writes a single brutally honest diary line to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR when set, ./output otherwise).
// Fully deterministic: one hardcoded sentence, no network, no randomness,
// no clock, no model call. Exits 0 even if rendering throws.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The diary line. One sentence, 133 characters: a machine's flat, precise
// noticing of its boss — fourteen rewritten apologies, and the only version
// ever sent is the one where the fault was the assistant's.
const LINE: string =
  "I have watched him rewrite the same apology fourteen times, and the only version he ever sent was the one where the fault was mine.";

function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  const target: string = join(outDir, "entry.txt");
  const payload: string = LINE + "\n";
  writeFileSync(target, payload, "utf8");
  chmodSync(target, 0o644);
  // Read-back verification: the file on disk must be exactly the line we
  // intended, so a silent partial write can never pass as a valid entry.
  const onDisk: string = readFileSync(target, "utf8");
  if (onDisk !== payload) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
}

function main(): void {
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "output";
  try {
    writeEntry(outDir);
  } catch (err) {
    // Fall back to a local output directory, then still exit 0.
    try {
      writeEntry("output");
    } catch (_ignored) {
      // Nothing more can be written; exit 0 per the entry contract.
    }
  }
}

main();
