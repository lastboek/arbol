"use client";

import Link from "next/link";
import { useState } from "react";

const recipes = [
  {
    id: "verde-potato-and-egg-tacos",
    title: "Crispy potato & egg tacos",
    sauce: "Verde",
    intro: "Crispy potatoes, soft scrambled eggs, and plenty of Verde. The serrano and lime are especially good with the browned edges of the potatoes.",
    yield: "Makes 8 tacos",
    ingredients: [
      { grams: "500 g", us: "1 lb 2 oz", name: "Yukon Gold potatoes, cut into ¾-inch (2 cm) chunks" },
      { grams: "1,000 g", us: "4¼ cups", name: "water" },
      { grams: "8 g", us: "1⅓ tsp", name: "fine sea salt, for the water" },
      { grams: "1 g", us: "scant ¼ tsp", name: "baking soda" },
      { grams: "28 g", us: "2 tbsp", name: "neutral oil" },
      { grams: "6 large", us: "6 large", name: "eggs" },
      { grams: "14 g", us: "1 tbsp", name: "unsalted butter" },
      { grams: "8", us: "8", name: "small corn tortillas" },
      { grams: "30 g", us: "2 tbsp", name: "Arbol Verde, plus more at the table" },
      { grams: "To taste", us: "To taste", name: "fine sea salt, for the eggs and potatoes" },
    ],
    steps: [
      "Bring the water, measured salt, and baking soda to a boil. Add the potatoes and simmer until a knife goes in easily but the chunks still hold together, about 8–10 minutes.",
      "Drain well and let the potatoes steam-dry for 2 minutes. Shake them in a bowl with the oil until the edges look shaggy and a thin layer of mashed potato coats the chunks.",
      {
        oven: "Heat the oven to 450°F (230°C). Spread the potatoes out on a rimmed baking sheet. Roast for 20 minutes, flip, then roast another 15–25 minutes until deeply golden and crisp. Taste and salt as needed.",
        airFryer: "Preheat the air fryer to 400°F (200°C). Cook the potatoes in a loose single layer for about 15–22 minutes, shaking halfway, until deeply golden and crisp. Work in batches if needed. Taste and salt as needed.",
      },
      "Warm the tortillas in a dry skillet. Beat the eggs with a pinch of salt. Melt the butter over medium-low heat and scramble the eggs, folding them gently until just set.",
      "Fill the tortillas with eggs and potatoes, then spoon Verde over the top right before eating.",
    ],
    variation: "Good as is, or tuck in some crisp bacon or fully cooked, crumbled breakfast sausage before you add the Verde.",
    technique: "Roast potato technique from J. Kenji López-Alt at Serious Eats",
    source: "https://www.seriouseats.com/the-best-roast-potatoes-ever-recipe",
  },
  {
    id: "oro-glazed-wings",
    title: "Oro-glazed wings",
    sauce: "Oro",
    intro: "Crisp wings tossed in butter and Oro. The passionfruit comes through first, and the habanero sticks around.",
    yield: "Serves 4 as a snack",
    ingredients: [
      { grams: "900 g", us: "2 lb", name: "chicken wings, split into flats and drumettes" },
      { grams: "8 g", us: "2 tsp", name: "aluminum-free baking powder" },
      { grams: "6 g", us: "1 tsp", name: "fine sea salt" },
      { grams: "45 g", us: "3 tbsp", name: "Arbol Oro" },
      { grams: "28 g", us: "2 tbsp", name: "unsalted butter" },
      { grams: "7 g", us: "1 tsp", name: "honey, optional" },
    ],
    steps: [
      "Pat the wings very dry. Mix the baking powder and salt, then toss with the wings until evenly dusted. Set them on a wire rack over a foil-lined rimmed sheet pan, with space between pieces. Refrigerate uncovered for 8–24 hours.",
      {
        oven: "Heat the oven to 450°F (230°C) with a rack in the upper-middle position. Roast the wings for 20 minutes, flip, then roast another 15–25 minutes until the skin is deeply golden and crisp.",
        airFryer: "Preheat the air fryer to 400°F (200°C). Cook the wings in a single layer for about 18–24 minutes, flipping halfway, until the skin is deeply golden and crisp. Cook in batches if needed.",
      },
      "Check that the thickest pieces reach at least 165°F (74°C), measuring away from the bone. If they need longer, keep cooking and check again before glazing.",
      "Melt the butter over low heat. Take it off the heat and whisk in Oro. Taste and add the honey if you want a slightly sweeter glaze.",
      "Toss the hot wings with the warm glaze in a clean bowl and serve right away.",
    ],
    variation: null,
    technique: "Oven-crisp wing technique from J. Kenji López-Alt at Serious Eats",
    source: "https://www.seriouseats.com/the-best-buffalo-wings-oven-fried-wings-recipe",
  },
] as const;

type CookingMethod = "oven" | "airFryer";
type RecipeId = (typeof recipes)[number]["id"];

export default function Recipes() {
  const [units, setUnits] = useState<"grams" | "us">("grams");
  const [methods, setMethods] = useState<Record<RecipeId, CookingMethod>>({
    "verde-potato-and-egg-tacos": "oven",
    "oro-glazed-wings": "oven",
  });

  return (
    <>
      <nav className="mt-5 flex flex-wrap gap-x-6 gap-y-2" aria-label="Jump to recipe">
        {recipes.map((recipe) => (
          <a key={recipe.id} className="text-link" href={`#${recipe.id}`}>{recipe.title}</a>
        ))}
      </nav>

      {recipes.map((recipe) => (
        <article key={recipe.id} id={recipe.id} aria-labelledby={`${recipe.id}-title`} className="mt-10 scroll-mt-6 border-t border-current/25 pt-8 sm:mt-14">
          <Link className="text-link" href={`/sauces#${recipe.sauce.toLowerCase()}`}>With {recipe.sauce}</Link>
          <h2 id={`${recipe.id}-title`} className="display mt-3 text-3xl sm:text-5xl">{recipe.title}</h2>
          <p className="mt-4 max-w-2xl text-lg">{recipe.intro}</p>
          <p className="mt-2 font-semibold">{recipe.yield}</p>

          <div className="mt-7 grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <section aria-labelledby={`${recipe.id}-ingredients`}>
              <h3 id={`${recipe.id}-ingredients`} className="text-xl font-extrabold">Ingredients</h3>
              <div role="group" aria-label="Ingredient measurements" className="my-4 inline-flex gap-1 rounded-xl border border-current p-1">
                {(["grams", "us"] as const).map((unit) => (
                  <button key={unit} type="button" aria-pressed={units === unit} onClick={() => setUnits(unit)} className={`rounded-lg px-3 py-1.5 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${units === unit ? "bg-[var(--ink)] text-[var(--cream)]" : ""}`}>
                    {unit === "grams" ? "Grams" : "US measures"}
                  </button>
                ))}
              </div>
              <ul className="space-y-2">
                {recipe.ingredients.map((ingredient) => (
                  <li key={ingredient.name}><strong>{ingredient[units]}</strong> {ingredient.name}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby={`${recipe.id}-method`}>
              <h3 id={`${recipe.id}-method`} className="text-xl font-extrabold">Method</h3>
              <div role="group" aria-label={`Cooking method for ${recipe.title}`} className="my-4 inline-flex gap-1 rounded-xl border border-current p-1">
                {(["oven", "airFryer"] as const).map((method) => (
                  <button
                    key={method}
                    type="button"
                    aria-pressed={methods[recipe.id] === method}
                    onClick={() => setMethods((current) => ({ ...current, [recipe.id]: method }))}
                    className={`rounded-lg px-3 py-1.5 font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${methods[recipe.id] === method ? "bg-[var(--ink)] text-[var(--cream)]" : ""}`}
                  >
                    {method === "oven" ? "Oven" : "Air fryer"}
                  </button>
                ))}
              </div>
              <ol className="list-decimal space-y-3 pl-5">
                {recipe.steps.map((step) =>
                  typeof step === "string"
                    ? <li key={step}>{step}</li>
                    : <li key={step.oven}>{step[methods[recipe.id]]}</li>,
                )}
              </ol>
              {recipe.variation && <p className="mt-5">{recipe.variation}</p>}
              <p className="mt-5 text-sm"><a className="text-link" href={recipe.source}>{recipe.technique}</a></p>
            </section>
          </div>
        </article>
      ))}
    </>
  );
}
