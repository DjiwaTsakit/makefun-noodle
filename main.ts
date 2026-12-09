// One Instant Noodle Pack, One Genius Upgrade.
// Deterministic: no network, no clock, no randomness.
// Writes one sentence (<=180 chars) to /output/entry.txt.
//
// Why this line: the best upgrade is one move, not a shopping list. The
// egg cooks in water you already have boiling, so it costs nothing extra;
// chili crisp adds heat, crunch and fat; lime cuts the salt and wakes the
// broth up. Three cheap things, one sentence, and the price contrast
// (50 cents vs $15) makes the reader taste the difference.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Soft-boil an egg in the noodle water, then finish with chili crisp and a squeeze of lime — suddenly a 50-cent pack tastes like a $15 ramen-shop bowl.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
