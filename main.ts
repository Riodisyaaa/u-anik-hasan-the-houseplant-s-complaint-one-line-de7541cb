// The Houseplant's Complaint, One Line
// Writes the single text a houseplant sends its owner after a week
// without water, to /output/entry.txt. Deterministic: same output
// on every run.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one deadpan line, 17 words, 96 characters — inside the
// gate (1-140 chars, at most 20 words). Dry accusation, no plea, no
// pun: the plant reframes neglect as a breakup, strongest word last.
const ENTRY =
  "My soil's cracked, my leaves are curling, and I've decided this isn't a drought, it's a breakup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
