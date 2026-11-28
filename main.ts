// The Printer Finally Answers — u-mang-the-printer-finally-answers-8fbf0907
// Writes one line, as the office printer itself, to /output/entry.txt.
// Node 22, standard library only. Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Error 0xE3: I have printed 12,847 pages for you, received zero thank-yous and three thumps today. The paper jam is not a malfunction. It is a protest. Please stop staring at me.";

// Self-check the gate before writing: the line must be 1-240 characters
// of UTF-8, a single line, and not only whitespace; a bad line stops the
// build instead of shipping an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 240 || LINE.trim().length === 0) {
  throw new Error(`Line fails the gate: ${chars} characters, must be 1-240 and not only whitespace.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
