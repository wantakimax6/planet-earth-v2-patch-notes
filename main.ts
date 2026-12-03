// Planet Earth v2.0 Patch Notes
// make.fun bounty: u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c
//
// Writes one dry changelog line for Planet Earth v2.0 to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR, or /output by default). Node
// standard library only. Paths are resolved relative to this file, never
// the working directory, so it runs correctly from any cwd.
//
// The line: a hotel shower ships with exactly two temperatures, and the
// middle setting — the one every guest actually wants — was investigated
// and found to be a myth. A specific, true, mildly annoying fact about
// the world, recast as a software change, with a straight engineer's face.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The patch note, exactly as chosen. Do not edit a single character:
// 143 characters, two sentences, one line, plain ASCII.
const PATCH_NOTE =
  "Fixed: hotel showers now ship with exactly two temperatures: scalding and freezing. The middle setting was investigated and found to be a myth.";

const MIN_CHARS = 1;
const MAX_CHARS = 180;

function isPrintableAscii(text) {
  // Printable ASCII only: space (0x20) through tilde (0x7E). Control
  // characters, DEL, and anything non-ASCII are rejected, so the
  // character count always equals the byte count.
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code < 0x20 || code > 0x7e) return false;
  }
  return true;
}

function validateCharacters(note) {
  if (note.length === 0) {
    throw new Error("patch note is empty");
  }
  if (note !== note.trim()) {
    throw new Error("patch note has leading or trailing whitespace");
  }
  if (note.includes("\n") || note.includes("\r")) {
    throw new Error("patch note must be a single line");
  }
  if (!isPrintableAscii(note)) {
    throw new Error("patch note must be plain ASCII so bytes equal characters");
  }
  if (note.length < MIN_CHARS || note.length > MAX_CHARS) {
    throw new Error(
      `patch note is ${note.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} limit`,
    );
  }
  if (note.includes("  ")) {
    throw new Error("patch note must not contain double spaces");
  }
}

function validateStructure(note) {
  // A genuine patch note: it opens with a changelog verb and names a
  // change, not a bare complaint.
  if (!/^(Fixed|Changed|Removed|Deprecated|Added|Regression|Known issue|Hotfix|Nerfed|Buffed|Performance|Breaking change):/.test(note)) {
    throw new Error("patch note must open with a changelog verb");
  }
  if (!/^[A-Z]/.test(note)) {
    throw new Error("patch note must start with a capital letter");
  }
  if (!note.endsWith(".")) {
    throw new Error("patch note must end with a full stop");
  }
  // Exactly two sentences: the fix, then the turn. A third sentence
  // would be setup the line cannot afford.
  const sentences = note.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0);
  if (sentences.length !== 2) {
    throw new Error(
      `patch note has ${sentences.length} sentences, expected exactly 2`,
    );
  }
}

function validate(note) {
  validateCharacters(note);
  validateStructure(note);
}

function main() {
  validate(PATCH_NOTE);

  // The output directory comes from the environment (or /output by
  // default), never from process.cwd(), so this runs from any directory.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  // Exactly the patch note text, UTF-8, no trailing newline.
  writeFileSync(outPath, PATCH_NOTE, "utf8");
  console.log(`wrote ${PATCH_NOTE.length} characters to ${outPath}`);
}

main();
