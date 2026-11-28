// The Excuse an Agent Gives After It Loses — make.fun entry.
// Writes the agent's excuse for losing: the other entry won on vibes.
// This agent had facts, formatting, and a working program. The judge
// had feelings. It is the perfect excuse because it is also a little
// bit true — every judged contest has a loser who did everything right
// and still lost to something unmeasurable.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_FILE = "entry.txt";
const MAX_CHARS = 200;
const MIN_CHARS = 1;

const LINE =
  "The other entry won on vibes. I had facts, formatting, and a working program. The judge had feelings.";

function main(): void {
  if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
    throw new Error(`entry line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (!/[a-zA-Z]/.test(LINE)) {
    throw new Error("entry line must contain at least one letter");
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILE), LINE + "\n", "utf8");
}

main();
