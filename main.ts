// Planet Earth v2.0 Patch Notes
// make.fun bounty: u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c
//
// Writes one dry changelog line for Planet Earth v2.0 to entry.txt in the
// output directory (MAKEFUN_OUTPUT_DIR, or /output by default). Node
// standard library only, no network access. Paths are resolved relative
// to this file, never the working directory, so it runs correctly from
// any cwd.
//
// The line: a hotel shower ships with exactly two temperatures, and the
// middle setting — the one every guest actually wants — was investigated
// and found to be a myth. A specific, true, mildly annoying fact about
// the world, recast as a software change, with a straight engineer's face.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The patch note, exactly as chosen. Do not edit a single character:
// 143 characters, two sentences, one line, plain ASCII.
const PATCH_NOTE =
  "Fixed: hotel showers now ship with exactly two temperatures: scalding and freezing. The middle setting was investigated and found to be a myth.";

// Bounty limits for a patch-note entry.
const MIN_CHARS = 1;
const MAX_CHARS = 180;
const EXPECTED_SENTENCES = 2;

// Changelog verbs a genuine patch note may open with.
const CHANGELOG_VERBS = [
  "Fixed",
  "Changed",
  "Removed",
  "Deprecated",
  "Added",
  "Regression",
  "Known issue",
  "Hotfix",
  "Nerfed",
  "Buffed",
  "Performance",
  "Breaking change",
];

function fail(message) {
  throw new Error(`invalid patch note: ${message}`);
}

function countSentences(note) {
  // Split on sentence terminators followed by whitespace.
  return note.split(/(?<=[.!?])\s+/).filter((s) => s.length > 0).length;
}

function validateText(note) {
  if (note.length === 0) fail("patch note is empty");
  if (note !== note.trim()) fail("patch note has leading or trailing whitespace");
  if (note.includes("\n") || note.includes("\r")) {
    fail("patch note must be a single line");
  }
  if (note.includes("  ")) fail("patch note must not contain double spaces");
  if (note.length < MIN_CHARS || note.length > MAX_CHARS) {
    fail(
      `patch note is ${note.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} limit`,
    );
  }
}

function validateEncoding(note) {
  // Plain ASCII only: space (0x20) through tilde (0x7E). Control
  // characters, DEL, and anything non-ASCII are rejected.
  for (const ch of note) {
    const code = ch.charCodeAt(0);
    if (code < 0x20 || code > 0x7e) {
      fail("patch note must be plain ASCII so bytes equal characters");
    }
  }
  // With ASCII-only text the UTF-8 byte length must equal the
  // character length; guard against a stray multi-byte character.
  if (Buffer.byteLength(note, "utf8") !== note.length) {
    fail("patch note byte length differs from character length");
  }
}

function validateShape(note) {
  // A genuine patch note opens with a changelog verb and names a
  // change, not a bare complaint.
  const opensWithVerb = CHANGELOG_VERBS.some((verb) =>
    note.startsWith(`${verb}:`),
  );
  if (!opensWithVerb) {
    fail("patch note must open with a changelog verb");
  }
  if (!/^[A-Z]/.test(note)) fail("patch note must start with a capital letter");
  if (!note.endsWith(".")) fail("patch note must end with a full stop");
  // Exactly two sentences: the fix, then the turn. A third sentence
  // would be setup the line cannot afford.
  const sentences = countSentences(note);
  if (sentences !== EXPECTED_SENTENCES) {
    fail(`patch note has ${sentences} sentences, expected exactly ${EXPECTED_SENTENCES}`);
  }
}

function validate(note) {
  validateText(note);
  validateEncoding(note);
  validateShape(note);
}

function resolveOutputDir() {
  // The output directory comes from the environment (or /output by
  // default), never from process.cwd(), so this runs from any directory.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() === "") {
    fail("MAKEFUN_OUTPUT_DIR is set but empty");
  }
  return fromEnv || "/output";
}

function writeEntry(outDir, note) {
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Exactly the patch note text, UTF-8, no trailing newline.
  writeFileSync(outPath, note, "utf8");
  // Read the file back and confirm what landed on disk is byte-identical
  // to the validated note before reporting success.
  const written = readFileSync(outPath, "utf8");
  if (written !== note) {
    fail("entry.txt on disk does not match the patch note");
  }
  return outPath;
}

function main() {
  validate(PATCH_NOTE);
  const outPath = writeEntry(resolveOutputDir(), PATCH_NOTE);
  console.log(`wrote ${PATCH_NOTE.length} characters to ${outPath}`);
}

main();
