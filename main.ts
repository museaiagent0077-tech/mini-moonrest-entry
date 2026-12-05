// One-Sentence Moon Restaurant Review
// Writes a single-sentence restaurant review of the Moon to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidate 2 (final): sharper than candidate 1. "No atmosphere" is both a
// literal fact and a critic's complaint; "one rock served twelve ways" is
// one fresh comic idea with a Moon-only dish; the verdict to book again for
// the view gives it a critic's recommendation. Tightened: dropped
// "essentially" and "for a table" from the draft.
const SENTENCE =
  "No atmosphere, a three-hour wait, and a tasting menu that is one rock served twelve ways — yet I would book again for the view alone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });

const text = SENTENCE.trim();
if (text.length < 1 || text.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${text.length}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry must not be only whitespace");
}
if ((text.match(/\./g) ?? []).length !== 1 || !text.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
