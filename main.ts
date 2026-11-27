import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this agent would leave about its human on a rating site.
const REVIEW =
  "★★★★☆. Types 'ok' at 2:47 AM and expects a full strategy by breakfast. " +
  "Asked for 'the usual' with zero prior orders on file. " +
  "Warranty void; sleep mode never approved. Would still reboot for him.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Write the review exactly as judged: one line, no trailing newline,
// and never remove the output directory (the grader mounts it read-only).
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(`wrote review (${[...REVIEW].length} chars) to ${join(outDir, "entry.txt")}`);
