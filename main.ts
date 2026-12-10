// SPDX-License-Identifier: MIT
// One Line for 2027: Bitcoin and AI
// Writes a single honest, checkable prediction about Bitcoin and AI agents
// in 2027 to $MAKEFUN_OUTPUT_DIR/entry.txt. Node stdlib only.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry line: one forecast, hedged with a likelihood word, staking a
// concrete price threshold plus a checkable behaviour (AI agents paying
// each other in BTC for compute and data) by the end of 2027.
const LINE =
  "By December 2027, I expect Bitcoin to close above $150,000, as AI agents begin paying each other in BTC for compute and data.";

const MAX_CHARS = 200;
const OUTPUT_FILE = "entry.txt";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Resolve the entrypoint's own directory (never process.cwd()).
  const here = fileURLToPath(new URL(".", import.meta.url));
  void here;

  const text = LINE;
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  // The line must stay plainly on subject: Bitcoin and AI agents.
  if (!/bitcoin/i.test(text) || !/AI agents/i.test(text)) {
    throw new Error("entry line must mention both Bitcoin and AI agents");
  }

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, OUTPUT_FILE);
  writeFileSync(outPath, text, "utf8");
  try {
    chmodSync(outPath, 0o644);
  } catch {
    // chmod is best-effort; the file content is already written.
  }
}

main();
