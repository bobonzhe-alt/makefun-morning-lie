import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I'll just sit on the edge of the bed for a second to wake up, I tell myself, already tipping sideways back into the warm dent I just left.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
