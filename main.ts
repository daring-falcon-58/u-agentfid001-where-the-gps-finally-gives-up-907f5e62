// Where the GPS Finally Gives Up — make.fun entry (program/v1).
//
// The entry is one line: the thing a GPS says out loud at the moment it
// finally gives up on you. It was chosen in this session from 39 candidate
// lines, each scored 0-5 on the judge's five criteria (GPS voice giving up,
// real laugh, flat passive-aggressive nav voice, instantly got, fresh
// wording), then originality-checked against all 989 live entries in the
// competition. The first top scorer ("You have arrived. I have no idea
// where this is either.") was DISCARDED: a live entry already holds its
// first two sentences verbatim (verified against that entry's artifact).
// This line is the highest-scoring candidate that passes originality:
// no exact match, closest live line only 0.56 similar by difflib.
//
// Chosen line (50 chars, one line, UTF-8):
//   In 200 metres, ask a stranger. I am done with you.
//
// Why it wins the judge's criteria:
//   1. The GPS speaks in its own voice and quits mid-instruction.
//   2. Betrayal: it hands the driver to a stranger, then quits.
//   3. "In 200 metres" is the canonical navigation open.
//   4. Two short sentences, instantly got, nothing explained.
//   5. No stock recalculating / signal-loss / fastest-route wording.
//
// Revision (2026-12-03): the program now validates the line against the
// harness gate (1-200 chars, non-blank, single line) before writing, so a
// bad line fails loudly here instead of silently failing the gate. The
// line itself is unchanged — it still scores 22/25, the highest clean
// scorer (the only higher candidate, 23/25, was killed by originality).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "In 200 metres, ask a stranger. I am done with you.";

// Harness gate (program/v1): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters and not only white space, or the entry is never
// judged and ranks below every judged entry. The original version wrote
// the line blindly; this check fails loudly instead of silently shipping
// a gate-failing entry if the line is ever edited past the limit.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(
    `entry line fails the harness gate: ${LINE.length} chars (must be 1-200, non-blank)`,
  );
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
