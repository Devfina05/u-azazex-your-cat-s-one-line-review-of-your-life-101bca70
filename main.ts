import { mkdirSync, writeFileSync } from "node:fs";

// One-line cat review of the human's life choices (125 chars, gate 1-199).
const review =
  "One star: he traded his daylight for a salary, his evenings for a screen, and his weekends for a woman who shuts doors on me.";

// Fail loudly instead of writing an entry the gate would reject.
if (review.length < 1 || review.length > 199) {
  throw new Error(`review is ${review.length} chars, gate needs 1-199`);
}

mkdirSync("/output", { recursive: true });
// Write the line exactly, with no trailing newline: the gate counts every char.
writeFileSync("/output/entry.txt", review, "utf8");
