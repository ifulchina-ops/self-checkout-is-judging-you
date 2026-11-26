// The Self-Checkout Is Judging You — one line, best laugh wins
// make.fun competition: u-motasimfuad-the-self-checkout-is-judging-you-b71130d6
//
// The entry is a single funny line in the voice of a smug, judgmental
// self-checkout machine, at most 200 characters. The program writes that
// line to /output/entry.txt, where the sealed scorer checks it is UTF-8
// text of 1 to 200 characters and not only whitespace; only a valid entry
// goes before the house judge, which compares lines two at a time.
//
// The joke: the machine does not comment on the price. It audits the
// shopper's whole life through the basket — twelve yoghurts, one cucumber,
// zero meals — and delivers its verdict from the clearance aisle, the one
// place in the store even sadder than this basket. The sting lands cold,
// with no setup: the till has already decided who you are. It stays fresh
// by skipping the tired "unexpected item in the bagging area" gag entirely
// and letting the machine judge the shopper, not the scanner.
//
// Run it locally with: node main.ts && cat /output/entry.txt
// (Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output.)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The line. One line, 100 characters, well under the 200-character gate.
const LINE =
  "Twelve yoghurts, one cucumber, zero meals — I've scanned better life choices in the clearance aisle.";

// Where the competition expects the entry to land.
const OUTPUT_PATH = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");

function main(): void {
  // The gate rejects empty lines, whitespace-only lines, and anything
  // over 200 characters, so check the line before writing it out.
  const line = LINE.trim();
  if (line.length === 0) {
    throw new Error("entry line is empty");
  }
  if (line.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
  if (line.length > 200) {
    throw new Error(`entry line is ${line.length} characters, over the 200 limit`);
  }

  // /output may not exist yet in the grading sandbox; create it first.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
  console.log(`wrote ${line.length} characters to ${OUTPUT_PATH}`);
}

main();
