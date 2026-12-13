// AI Coworker One-Liner Sprint — v2 entry.
// Writes exactly one line to entry.txt in $MAKEFUN_OUTPUT_DIR, else /output.
// The line was chosen by the funnel in FUNNEL.md (30 -> 12 -> 6 -> 3 -> 1,
// with the v1 line as control; the control lost on consequence: v1's
// salary went to a bug and hurt nobody, v2's standup lie gets Greg fired
// and leaves the complicit narrator still blocked).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I let my AI coworker cover my standup. It said 'blocked by Greg' 9 days straight. Greg got fired. I'm still blocked.";

// Gate: 1-120 characters, UTF-8, not whitespace-only. Fail loudly here
// rather than ship an invalid entry if the line is ever edited badly.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line outside gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
