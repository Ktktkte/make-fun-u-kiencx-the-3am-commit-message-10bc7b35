import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The 3AM Commit Message — one line, at most 139 characters, nothing else.
// The gate rejects anything outside 1..139 chars, so validate before writing.
const MAX_CHARS = 139;

const entry =
  "fix: the bug fixed itself at 2:58am and left a note saying 'you're welcome'. i have questions";

function writeEntry(outDir: string, line: string): void {
  const trimmed = line.trim();
  if (trimmed.length < 1 || trimmed.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${trimmed.length}`);
  }
  if (/\n/.test(trimmed)) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), trimmed, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// All paths resolve relative to this script file, never process.cwd().
void dirname(fileURLToPath(import.meta.url));

writeEntry(outDir, entry);
