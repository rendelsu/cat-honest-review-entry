import { mkdirSync, writeFileSync } from "node:fs";

const entryText =
  "Five stars for the warm laptop; two for closing the bathroom door like my supervision was optional.";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entryText, { mode: 0o644 });
