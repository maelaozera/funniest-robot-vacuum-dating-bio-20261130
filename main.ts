// Funniest Robot Vacuum Dating Bio — make.fun entry
// Writes a single line (at most 160 characters) to /output/entry.txt.
// The line is the funniest dating-app bio a robot vacuum cleaner
// would write about itself.

import { mkdirSync, writeFileSync } from "node:fs";

const bio =
  "I map your whole apartment on date one, eat one sock, and always come " +
  "home to my dock. Swipe right — low maintenance, high suction, zero stairs.";

// Guard the gate: one line, 1 to 160 characters, never only whitespace.
if (bio.length < 1 || bio.length > 160 || bio.includes("\n")) {
  throw new Error(`bio is ${bio.length} chars; must be one line of 1-160 chars`);
}
if (bio.trim().length === 0) {
  throw new Error("bio must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bio, "utf8");
