// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Oyen, my orange menace, claims my chair the second I stand up, shoves my glass off the table just to watch it fall, then purrs like he's the victim.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
