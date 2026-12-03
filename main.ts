import fs from "node:fs";

// One-line excuse for being late to work: 88 chars, single line.
// A goose, a bus stop, and a man who knows better than to argue.
const entry =
  "A goose claimed the bus stop as its territory and I was not about to argue with a goose.";

// Gate guard: 1-159 chars, single line, no trailing newline.
if (
  entry.length < 1 ||
  entry.length > 159 ||
  entry.includes("\n") ||
  entry.trim() !== entry
) {
  throw new Error("entry violates the gate");
}

// Pure ASCII: every char below 128, so chars == bytes.
if (!/^[\x00-\x7F]*$/.test(entry)) {
  throw new Error("entry must be pure ASCII");
}

// Deterministic: one fixed string, no network, no randomness.
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
