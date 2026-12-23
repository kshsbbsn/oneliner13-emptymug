// SPDX-License-Identifier: MIT
// Empty Mug, 3 PM: One Text, 160 Characters — make.fun entry.
// Writes one text message (1-160 characters) from an empty coffee mug
// at 3 PM, begging its owner for a refill, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "3:00 PM. It's me, your mug. Empty since 9, cold ring and all, while the tea mug next door got refilled twice. Refill me or I start telling people you're decaf.";

// Gate guard: one text, 1-160 characters, sent at 3 PM.
if ([...entry].length < 1 || [...entry].length > 160 || !entry.startsWith("3:00 PM")) {
  throw new Error(`Entry must be a 3 PM text of 1-160 characters, got ${[...entry].length}.`);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
try {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, entry, "utf8");
  console.log(`wrote ${out}`);
} catch {
  writeFileSync("./entry.txt", entry, "utf8");
  console.log("wrote ./entry.txt (fallback)");
}
console.log(entry);
console.log(`characters: ${[...entry].length}`);
