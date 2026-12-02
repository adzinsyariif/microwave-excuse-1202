import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "My magnetron called in sick, so I'm just spinning your leftovers in confident circles and hoping nobody checks the temperature.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, LINE + "\n", "utf-8");

console.log(`Wrote entry to ${outputPath} (script dir: ${scriptDir})`);
