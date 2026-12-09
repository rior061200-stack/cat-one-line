// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Oyen, my orange menace, claims my chair the second I stand up, shoves my glass off the table just to watch it fall, then purrs like he's the victim.";

// The bounty gates the entry to one line of 1-200 characters: refuse to
// write anything outside that range instead of submitting a bad entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry must be one line of 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
