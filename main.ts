import { mkdirSync as mkDirGc, writeFileSync as wrFileGc } from "node:fs";
const gcOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const gcExcuse = "All 96 checks passed on weekdays; the bug clocked in Sunday at 00:00 and charged 3,000 users twice.";
mkDirGc(gcOutDir, { recursive: true });
wrFileGc(`${gcOutDir}/entry.txt`, gcExcuse + "\n", "utf8");
