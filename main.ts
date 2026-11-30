import { mkdirSync, writeFileSync } from "node:fs";

// Pets Complain: One Line, One Laugh — one funny line, a single sentence,
// at most 140 chars, in a dog's voice complaining about its human.
// Draft 2 (revision): sharper turn — the complaint escalates from paperwork
// to eating the good shoe, and the leash siding with the dog lands the joke
// harder than draft 1's bureaucratic punchline.
const LINE =
  "You said walk, put on the wrong shoes, and sat back down — so I ate the good shoe, and the leash agrees with me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
