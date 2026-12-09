import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Mara kept the lighthouse lit for thirty years, and the night her hands shook too much to climb the stairs, the ships she had saved all turned their lights toward her.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
