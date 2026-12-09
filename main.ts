import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My toddler hid my left shoe in the freezer, then cried because the right one looked lonely.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8" });
