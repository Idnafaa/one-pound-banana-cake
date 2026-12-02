// One Pound, One Perfect Banana Cake
//
// Entry for the make.fun bounty of the same name. The program writes one
// complete classic banana cake recipe to /output/entry.txt, where the
// contest's sealed gate checks it is UTF-8 text of 1 to 1000 characters,
// not only whitespace.
//
// The recipe was picked from the five candidates scored in the parent
// folder's CANDIDATES.md: a classic creaming-method pound cake built on
// one pound each of flour, butter, sugar, eggs and very ripe bananas,
// every amount repeated in grams, with ordered mixing and baking steps,
// times, temperatures and doneness signs, two genuinely different
// variations, and three fail-proof tips that map one-to-one onto a moist
// crumb, an even rise and a banana flavour that comes through.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const TITLE = "FIVE-POUND BANANA CAKE";

const INGREDIENTS =
  "Take 1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (9), " +
  "very ripe bananas, mashed. Add 2 tsp baking soda, 1 tsp salt, 2 tsp vanilla.";

const STEPS = [
  "1) Heat oven to 170C/325F. Butter and line a 10-inch (25 cm) tube pan.",
  "2) Cream butter and sugar 5 min until pale and fluffy.",
  "3) Beat in eggs one by one, then vanilla and banana.",
  "4) Fold in flour, soda, salt in 3 goes; stop when no dry streaks show.",
  "5) Level in pan, bake 70-80 min until deep gold, springy, and a skewer comes out clean.",
  "6) Rest 15 min, turn out, cool. The crumb is moist and tight, the top crackled, every slice redolent of banana.",
];

const VARIATIONS =
  "Variations: 1) Walnut crunch: fold in 100 g toasted walnuts, scatter brown sugar on top. " +
  "2) Choc-marbled: swirl in 100 g melted dark chocolate.";

const TIPS =
  "Tips: 1) Moist crumb: use near-black bananas; pale ones bake dry. " +
  "2) Even rise: room-temp eggs and butter, so batter never curdles. " +
  "3) Banana flavour: mash with a fork, never blend; lumps bake into pockets of pure banana.";

function recipeText(): string {
  return [TITLE, INGREDIENTS, ...STEPS, VARIATIONS, TIPS].join("\n");
}

function main(): void {
  const text = recipeText();
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
}

main();
