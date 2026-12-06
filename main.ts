// SPDX-License-Identifier: MIT
// ETH Tomorrow: Sharpest Price Call Wins $3 — make.fun entry.
// Deterministic: writes one fixed forecast text to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "ETH tomorrow: $1,250-$1,280, not a bounce.",
  "After the $1,614\u2192$1,300 Dec 4 flush and $600M in liquidations, $1,335 is a dead cat:",
  "the $1,312 pivot caps every rally, $70M ETF outflows leave the spot bid thin,",
  "and longs rebuilt into $1,340 stop out under $1,284 support, cascading to the $1,243 low.",
  "Invalidation: a 4h close above $1,425 (the Dec 5 high) \u2014 that breaks the lower-high structure and kills the short.",
].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
