import { mkdirSync, writeFileSync } from "node:fs";

// Revised: a real blast radius, retired rivals, and tests left holding balloons.
const message =
  "refactor(core): taught 214 files to share one helper, retired its three rivals without a meeting, and left the tests a surprise party at dawn.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message, "utf8");
