import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FILE_NAME = "POST.json";
const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(repoRoot, "out");

// Read the entry payload at the repo root and copy it verbatim to the output dir.
const source = join(repoRoot, FILE_NAME);
const data = readFileSync(source);
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, FILE_NAME));
console.log(`Copied POST.json (${data.length} bytes) to ${outputDir}`);
