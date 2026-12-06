import { mkdirSync as chkMk, writeFileSync as chkWr } from "node:fs";
const chkDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
chkMk(chkDir, { recursive: true });
const chkLine = "All checks are green: CI retries failures 10 times; production got one try, at 09:03.";
chkWr(chkDir + "/entry.txt", chkLine + "\n", "utf8");
