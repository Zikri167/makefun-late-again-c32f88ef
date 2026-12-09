import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Sorry I'm late — my shortcut ran into a parade, and I had to march three blocks inside it before a marshal let me slip out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
