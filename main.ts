import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I wrote only 'works on my machine' because the honest version was a confession: one mystery global install, two invented env vars, and a production file I never committed.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
