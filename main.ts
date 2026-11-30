import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Language Roast — entry program.
// Writes one line (1-160 chars) to /output/entry.txt.
// Picked by a 30-draft pairwise tournament + cross-check vs resolved winning lines.
const ENTRY =
  "In SQL, NULL is not equal to NULL, so the database cannot even agree with itself about nothing.";

// Gate: entry.txt must be UTF-8 text of 1 to 160 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-160 gate`);
}

// Judge criterion 1: the roasted language must be clear from the words alone.
if (!ENTRY.includes("SQL")) {
  throw new Error("entry does not name its language");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
