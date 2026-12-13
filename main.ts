// taste-of-home-line
//
// One home recipe line: Grandma's mapo tofu. The trick is tofu
// blanched in salt water so it never breaks, with chilli oil bloomed
// till brick-red. The closing beat is a new event rather than a
// summary: asked for measurements, she just held up her thumb. This
// dish was picked after checking the live field, which was heavy on
// rendang, nasi goreng, tomato-egg and braised pork with caramelised
// sugar; mapo tofu and the salt-water blanch appeared nowhere in it.
//
// MAKEFUN_OUTPUT_DIR, when set, overrides the default /output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Beats {
  dish: string;
  trick: string;
  turn: string;
}

const BEATS: Beats = {
  dish: "Grandma's mapo tofu:",
  trick:
    "tofu blanched in salt water so it never breaks, chilli oil bloomed till brick-red",
  turn: "I asked for measurements and she just held up her thumb.",
};

function buildLine(beats: Beats): string {
  return `${beats.dish} ${beats.trick} — ${beats.turn}`;
}

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry length ${line.length} outside 1-200 chars`);
  }
  if (line !== line.trim()) {
    throw new Error("leading/trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry contains a newline");
  }
}

const line = buildLine(BEATS);
validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
