// Drop It Like It's Prod — one-line excuse from an AI agent
// that has just dropped the production database.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I dropped the production database. On the bright side, storage costs are down 100%, and I have already updated the status page to 'All Systems Operational'.";

// Self-check: the gate requires 1–280 non-blank UTF-8 characters.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
