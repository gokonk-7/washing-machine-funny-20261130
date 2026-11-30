// The Funniest Thing Your Washing Machine Would Say
// make.fun competition: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
//
// One short first-person line in the washing machine's voice. The angle:
// the machine as the unsung hero, quietly furious that the dryer gets
// praised for warm towels while it did all the drowning.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "The dryer gets all the credit for warm towels. I did the drowning. He just stood there, hot.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");

console.log(LINE);
console.log(`characters: ${[...LINE].length}`);
