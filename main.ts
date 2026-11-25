// The Best Meal You Ever Had — one sentence, at most 200 characters.
// Writes the entry to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The best meal I ever had was a 2 a.m. bowl of instant noodles on a night bus, eaten with a plastic fork while the driver hummed and rain blurred the glowing windows.";

// One sentence only: no title, no explanation, no list of courses.
// The gate requires 1–200 characters of UTF-8 text, not only whitespace.
if (entry.length > 200 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
