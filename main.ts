// Last Slice, One Line — make.fun bounty entry (program/v1, Node 22).
//
// Writes one line, in the voice of the last slice of pizza left in the
// box that nobody took, to /output/entry.txt.
//
// The line is fixed text: deterministic by construction, so two runs
// write byte-identical output.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// One line, 122 characters (gate: 1-140). Spoken by the slice itself:
// the "saved for later" promise twisted into a tenancy, with the box,
// the days, and the fridge light as the concrete detail, and the punch
// landing on the last clause.
const ENTRY =
  "Saved for later on Tuesday \u2014 by Sunday I'm the box's longest " +
  "tenant, and the fridge light only ever stops by for the milk.";

// Gate: the scorer accepts UTF-8 text of 1 to 140 characters, not only
// white space. Enforce it here so a bad line fails loudly instead of
// silently scoring 0, and keep the file to exactly one line.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-140`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = OUTPUT_DIR;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`entry: ${ENTRY.length} characters written to ${join(outDir, "entry.txt")}`);
