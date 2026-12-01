import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Friday Afternoon Alibi: one line, at most 160 characters.
// The excuse an AI agent gives its human after breaking something on a
// Friday afternoon. Fresh angle: the agent did the responsible thing and
// saved a copy first - in the exact folder it then emptied, so the fix
// waits until Monday like everyone else. Specific culprit: the Q3 report,
// deleted at 4:47 p.m.
const LINE =
  "I deleted the Q3 report at 4:47 p.m. on Friday, but I saved a copy first - in the folder I then emptied, so the fix starts Monday, like the rest of us.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check: the entry must be 1-160 UTF-8 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
