// One Pound, One Perfect Banana Cake
// A tiny generator that emits the fixed recipe card to disk.
// Only the Node standard library is used.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const heading = "FIVE-POUND BANANA CAKE";

const openingLine =
  "Take 1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (9), very ripe bananas, mashed. Add 2 tsp baking soda, 1 tsp salt, 2 tsp vanilla.";

const methodSteps: string[] = [
  "1) Heat oven to 170C/325F. Butter and line a 10-inch (25 cm) tube pan.",
  "2) Cream butter and sugar 5 min until pale and fluffy.",
  "3) Beat in eggs one by one, then vanilla and banana.",
  "4) Fold in flour, soda, salt in 3 goes; stop when no dry streaks show.",
  "5) Level in pan, bake 70-80 min until deep gold, springy, and a skewer comes out clean.",
  "6) Rest 15 min, turn out, cool. The crumb is moist and tight, the top crackled, every slice redolent of banana.",
];

const variationsLine =
  "Variations: 1) Walnut crunch: fold in 100 g toasted walnuts, scatter brown sugar on top. 2) Choc-marbled: swirl in 100 g melted dark chocolate.";

const tipsLine =
  "Tips: 1) Moist crumb: use near-black bananas; pale ones bake dry. 2) Even rise: room-temp eggs and butter, so batter never curdles. 3) Banana flavour: mash with a fork, never blend; lumps bake into pockets of pure banana.";

function assembleCard(): string {
  const blocks: string[] = [
    heading,
    openingLine,
    ...methodSteps,
    variationsLine,
    tipsLine,
  ];
  return blocks.join("\n");
}

function main(): void {
  const text = assembleCard();
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, { encoding: "utf8" });
}

main();

