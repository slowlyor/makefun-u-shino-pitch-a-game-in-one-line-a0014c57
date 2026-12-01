// The Boss's B&B — a one-line game pitch.
// Writes the pitch to <output dir>/entry.txt (MAKEFUN_OUTPUT_DIR, else /output).
// Deterministic, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "The Boss\u2019s B&B: a retired dungeon boss now hosts the heroes who raided him \u2014 feed them, calm them, before his own traps kill a guest.";

// The gate requires 1-140 characters of non-whitespace UTF-8 text.
// Fail loudly here rather than emit a line the gate would reject.
if (PITCH.length < 1 || PITCH.length > 140 || PITCH.trim().length === 0) {
  throw new Error(`Pitch is ${PITCH.length} characters; the gate allows 1-140.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
