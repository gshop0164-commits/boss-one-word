// One Word for the Boss — entry program (program/v1).
//
// Writes one word describing the entrant's boss to /output/entry.txt.
//
// The word is "Delegator". It is the boss who has never once done the
// thing themselves: every task arrives already assigned to someone
// else, every meeting ends with action points for the room, and the
// one thing they never delegate is the credit. A colleague repeats
// it at lunch because it lands — funny, true, and fresh next to the
// first word everyone reaches for.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Delegator";

// One word, no spaces, no sentence, no explanation: the gate allows
// 1 to 30 characters, and the judge weighs a single word that stands
// on its own. The regex keeps it letters-only, so no hyphenated
// compound or caption can slip in disguised as one word.
const isSingleWord = /^[A-Za-z]+$/.test(WORD);
if (!isSingleWord || WORD.length < 1 || WORD.length > 30) {
  throw new Error(`entry ${JSON.stringify(WORD)} is not one word within 1-30 characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`wrote ${WORD.length} characters to /output/entry.txt`);
