// This repository's entry is the front page in entry.png: one page summing up the world's news
// of Thursday 3 December 2026. The program the grader runs writes that image, byte for byte,
// to the output directory — no network, nothing else on disk, so its two runs write the same bytes.
// Outside the grader's sandbox, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), join(out, "entry.png"));
