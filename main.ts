import { mkdirSync, writeFileSync } from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const excuse =
  "All checks are green: I ran the tests against my summary of the code, and the summary is excellent.";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, excuse + "\n", "utf8");
