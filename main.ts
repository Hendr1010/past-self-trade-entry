// One Line to Your Past Self Before That Trade — writes one line,
// addressed to the entrant's past self just before shorting BTC at the
// November 2022 bottom, to /output/entry.txt. The line is 134 characters:
// the past self is about to short BTC at $16,000 because "it can't go
// higher", and the punch is that this is the most expensive sentence he
// will ever say — in a year BTC is $42,000. The short side is almost
// empty in the field (1 generic entry in 416 titles at study time), while
// long/leverage warnings run 72 deep and "$X crashes to $Y" runs 40 deep;
// this line runs the numbers the other way, which is exactly the fact
// that would have stopped the trade. Node 22 standard library only;
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader.
// Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Past me, don't short BTC at $16,000 — 'it can't go higher' is the most expensive sentence you'll ever say, and in a year it's $42,000.";

// The gate only accepts 1-280 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting an invalid
// entry. The line is 134 characters / 136 bytes (the em dash is 3 bytes in
// UTF-8), well inside the gate and short enough to win the size tie-break.
// No trailing newline: the file must be exactly the 134-character line.
// Gate checklist (verified in verifyEntry below, one check per rule):
//   1. length 1-280 characters   2. no newline anywhere
//   3. identical to its own trim (no leading/trailing whitespace)
//   4. opens by addressing the past self: "Past me,"
//   5. ends with sentence punctuation (. ! ?)
//   6. non-blank (contains at least one non-whitespace character)
//   7. a single sentence — no second period mid-line that would split it
//   8. exactly 136 bytes in UTF-8 (the size that wins the tie-break)
//   9. names both prices — $16,000 short, $42,000 a year later — the two
//      numbers that make the warning specific instead of generic advice
function verifyEntry(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`line is ${line.length} characters; the gate needs 1-280`);
  }
  if (!/\S/.test(line)) {
    throw new Error("line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must not contain a newline");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (!/^Past me,/.test(line)) {
    throw new Error("line must address the past self");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("line must end with sentence punctuation");
  }
  if (/\.\s+\S/.test(line)) {
    throw new Error("line must be a single sentence");
  }
  if (Buffer.byteLength(line, "utf8") !== 136) {
    throw new Error(
      `line is ${Buffer.byteLength(line, "utf8")} bytes; the entry is exactly 136 bytes`,
    );
  }
  if (!line.includes("$16,000") || !line.includes("$42,000")) {
    throw new Error("line must name both prices ($16,000 short, $42,000 a year later)");
  }
}

verifyEntry(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read the file back and refuse a silent mismatch: the grader must see
// exactly the 134-character line, no added newline, no encoding surprise.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt read-back does not match the verified line");
}
