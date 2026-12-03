import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One funny line, written to /output/entry.txt by the program.
// The line: the router drops the video call on purpose, to save you
// from your boss's "just a quick question" — a rescue, not a failure.
const line =
  "Sorry — I heard your boss start with 'just a quick question' and dropped the call before it could hurt either of us.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  join(scriptDir, "output");

// The gate counts characters, not bytes: count Unicode code points so a
// multi-byte character can never push a 140-character line over the gate.
const charCount = Array.from(line).length;

if (charCount < 1 || charCount > 140 || line.trim().length === 0) {
  throw new Error(
    `entry line must be 1-140 non-blank characters, got ${charCount}`,
  );
}

// The gate wants one line: refuse any line break, so a stray newline
// in the text can never split the entry into two lines.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
