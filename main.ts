import { mkdirSync, writeFileSync } from "node:fs";

// Two-loaf lane: 2.27kg of batter, low slow bake, internal-temp doneness.

const recipe = `Five-Pound Banana Cake
1lb/454g each: flour, soft butter, sugar, eggs (~9), very ripe black-spotted bananas, peeled; +2tsp baking powder, 1tsp salt, 2tsp vanilla.
1. Heat 325°F/165°C. Line two 9×5in/23×13cm loaf pans—batter overflows one.
2. Whisk flour, baking powder, salt; mash bananas chunky with vanilla.
3. Beat butter+sugar 4min till pale/fluffy. Beat eggs in singly, scraping bowl; curdles? add spoonful flour.
4. Fold flour in 3 lots, banana in 2 between, no dry streaks. Split, smooth, score shallow centre line.
5. Bake 65-75min (foil tent after 40) till deep-golden, springy, skewer=moist crumbs, centre 200-205°F/93-96°C. Cool 15min in pans, rack, wrap cool.
Damp, fudge-soft, caramel-edged, banana-threaded crumb.
Variations: 1) 150g toasted walnuts+1tsp cinnamon. 2) Marble 100g melted dark chocolate+1tsp espresso, one swirl.
Tips: Moist—stop at moist crumbs: damp not gummy. Rise—room-temp butter/eggs, centre score: even dome. Flavour—drained freeze-thawed bananas taste double.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n", "utf8");
console.log(recipe.length);
