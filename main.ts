// The One-Liner Room: Funniest Programmer Joke
// Writes a single one-line programmer joke (max 140 characters) to entry.txt.
// Node 22+, stdlib only, no network. Output dir honours MAKEFUN_OUTPUT_DIR
// (the harness sets it); defaults to /output per RULES.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I deleted the test that caught the bug. Deploy went great \u2014 the bug got promoted and now has a parking spot.";

const MAX_CHARS = 140;

// Gate validation: 1-140 characters, not only whitespace, a single line.
const chars = [...JOKE].length;
if (JOKE.trim().length === 0) throw new Error("entry is empty or only whitespace");
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`entry is ${chars} characters, must be 1-${MAX_CHARS}`);
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (JOKE !== JOKE.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, JOKE, "utf8");
// Read back and confirm the file holds exactly the validated joke.
if (readFileSync(outPath, "utf8") !== JOKE) {
  throw new Error("written entry does not match the validated joke");
}
console.log(`wrote ${chars} characters to ${outPath}`);
