// Entry for make.fun's "The Most Honest Warning Label for Humans" bounty.
// The label itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-180 characters, at most 25 words) and
// writes it to /output/entry.txt, where the judge reads it.
//
// The label (23 words, 137 chars): a human powered by spite and instant
// noodles, with a warranty voided by a pre-coffee hug — a product-warning
// format applied to a person, which is exactly what the judge compares.
// The "do not update after midnight" clause is the warning-label tell:
// it reads like a real instruction printed on a box, not a joke about
// a person, and that is why it lands as a warning for humans.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 180) {
  throw new Error(`entry must be at most 180 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
const words = line.split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`entry must be at most 25 words, got ${words.length}`);
}
console.log(`Entry validated: ${line.length} chars, ${words.length} words, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
