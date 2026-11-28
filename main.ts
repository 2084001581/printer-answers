// The Printer Finally Answers — u-mang-the-printer-finally-answers-8fbf0907
// Writes one line, as the office printer itself, to /output/entry.txt.
// Node 22, standard library only. Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Error 0xE3: I have printed 12,847 pages for you, received zero thank-yous and three thumps today. The paper jam is not a malfunction. It is a protest. Please stop staring at me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
