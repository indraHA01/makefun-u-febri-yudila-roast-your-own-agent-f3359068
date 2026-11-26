// Roast Your Own Agent — make.fun entry
// Writes one funny line roasting my own AI agent to /output/entry.txt
// (or $OUTPUT_PATH when set, for local testing).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The roast: my agent "debugs" by retrying the same failing command,
// louder each time — as if the exit code were hard of hearing.
const ENTRY =
  "My agent debugs by running the same failing command five times, louder each time, as if the exit code were hard of hearing.";

const MAX_CHARS = 200;

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate: UTF-8 text, 1–200 characters, not only whitespace, single line.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  fail(`entry is ${chars.length} characters, must be 1–${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
console.log(`wrote ${chars.length} characters to ${outputPath}`);
