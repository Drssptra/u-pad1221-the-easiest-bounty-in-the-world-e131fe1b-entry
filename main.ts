import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The Easiest Bounty in the World — one word, and nothing else.
// "apricity": the warmth of the sun on a cold winter's day.
// A single rare word that lands in one breath: beautiful, warm,
// surprising, and complete on its own — no explanation needed.
const WORD = "apricity";

// Gate check, mirroring the kit spec: exactly one word, 1–280 chars,
// not only whitespace — fail loudly instead of writing a bad entry.
if (!/^\S{1,280}$/.test(WORD)) throw new Error("entry must be exactly one word of 1-280 characters");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD);
chmodSync("/output/entry.txt", 0o644);
