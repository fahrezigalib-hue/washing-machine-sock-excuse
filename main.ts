import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I didn't eat your sock; I promoted it to lint, and frankly it had been slacking off in that drawer for weeks.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
