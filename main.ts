import { mkdirSync, writeFileSync } from "node:fs";

// The funniest thing my washing machine would say — one first-person line,
// smug about what the lint filter has collected.
const ENTRY =
  "My lint filter knows things about you your therapist never will. It keeps the receipts.";

// The gate requires 1-280 UTF-8 characters, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} characters; the gate needs 1-280 non-blank characters.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
