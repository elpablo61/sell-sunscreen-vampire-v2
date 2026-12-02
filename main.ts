import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copies the finished one-liner from entry.txt into the grader's output
// directory, byte for byte. Fails loudly if the source line is missing
// instead of silently writing a stale or empty file.
const dir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(dir, "entry.txt");
if (!existsSync(src)) {
  throw new Error(`entry.txt not found next to main.ts (${src})`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.txt"));
