// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One fixed line, written byte-for-byte every run: no network, no
// randomness, no date/time, and no trailing newline.
const LINE =
  "You keep typing 'you know what I mean' — I'm a text box, I only know what you typed.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
