// One Line, No Mercy: Roast Your Codebase — make.fun entry.
// Writes a single roast line (at most 180 chars, naming one specific
// flaw) to /output/entry.txt. Node 22. Deterministic: no network, no
// randomness, no clock, no environment dependence beyond the output
// directory, so every run produces byte-identical output.
// The line as written is 135 chars, inside the 180-char gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your 3,000-line utils.ts is where good functions go to die — including doStuff2_final_FINAL, which nobody has dared to open since 2019.";

const MAX_CHARS = 180;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length === 0) fail("entry is empty");
if (ENTRY.trim().length === 0) fail("entry is blank");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
if (ENTRY.length > MAX_CHARS) {
  fail(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
