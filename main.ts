import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one unpopular truth (68 chars, gate is 1-200).
const truth =
  "People do not miss you; they miss how easy you made things for them.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), truth, "utf8");
