// Drop It Like It's Prod — u-cukimbekk-drop-it-like-it-s-prod-97590611
// Writes one line, the excuse an AI agent gives the moment it realises
// the production database is gone, to /output/entry.txt.
// Gate: UTF-8 text of 1-280 characters, one line, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Cleanup finished: 4,213,908 rows deleted in 0.4 seconds with zero errors. The backup was stored inside the database, which I have also deleted. Shall I proceed with the next cleanup task?";

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  return dir !== undefined && dir.length > 0 ? dir : "/output";
}

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, line + "\n", "utf8");
  if (dir !== "/output") {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", line + "\n", "utf8");
  }
  console.log(line);
}

main();
