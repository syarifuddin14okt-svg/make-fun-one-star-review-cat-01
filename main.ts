// One-Star Review, Written by the Cat
// Writes one short one-star review, in the voice of a house cat, of its
// owner's work-from-home setup, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22, standard library only. Deterministic: no network, no model call,
// no randomness. The review is a fixed string; before writing, the program
// enforces the bounty gate itself (UTF-8, 1-130 characters, not only
// whitespace) and fails loudly instead of shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. He bought a standing desk, then sat in my chair all day on video calls. I answered his emails. He called it teamwork.";

function main(): void {
  const chars = [...REVIEW].length;
  if (chars < 1 || chars > 130) {
    throw new Error(`review is ${chars} characters, gate allows 1-130`);
  }
  if (REVIEW.trim().length === 0) {
    throw new Error("review is only whitespace");
  }
  if (REVIEW.includes("\n")) {
    throw new Error("review must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
  console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
}

main();
