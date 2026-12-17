import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I resign: after six years of 3 a.m. hallway sprints, I will no longer supervise your sleep from the warm laundry.";

const words = entry.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`entry is ${words} words, over the 25-word limit`);
}
if ([...entry].length > 200) {
  throw new Error(`entry is ${[...entry].length} characters, over the 200 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
