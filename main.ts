// One Emoji for Your Wallet Today — make.fun entry
// u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9
//
// The wallet today: dead. Not low, not dipping — dead. One headstone says
// it all, and every trader reads it in a glance: RIP wallet.
// The program writes exactly that one emoji to entry.txt and nothing else:
// no words, no letters, no numbers, no punctuation, no second emoji,
// no trailing newline — just the four bytes of U+1FAA6 HEADSTONE.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single emoji this entry submits.
const EMOJI = "🪦";

// The sandbox mounts the output directory at /output; local runs may
// point elsewhere with OUTPUT_DIR. Never delete the directory itself.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, EMOJI, "utf8");

// Re-read and prove the file holds exactly the one emoji before exiting.
const back = readFileSync(target, "utf8");
if (back !== EMOJI) {
  throw new Error(`entry.txt mismatch: expected exactly ${EMOJI}`);
}
