"use client";

import { useState } from "react";
import { MEAL_POOL, getDaySeed, type Meal } from "@/lib/nutrition";

import { recipes } from "@/lib/recipes";
import Image from "next/image";

const vegetarianMeals = new Set([
  "Veggie Omelette", "Greek Yogurt & Berry Bowl", "Oats with Peanut Butter",
  "Quinoa Buddha Bowl", "Chickpea & Cucumber Wrap", "Stir-Fry Tofu & Rice",
  "Bean & Pepper Tacos", "Almonds & Apple", "Cottage Cheese & Pineapple",
]);
const tags: Meal["tag"][] = ["breakfast", "lunch", "dinner", "snack"];
const card = "rounded-3xl border-[3px] border-[#251A14] bg-white p-6 shadow-[4px_4px_0_0_#251A14]";
const action = "rounded-full border-2 border-[#251A14] px-4 py-2 text-sm font-bold hover:bg-[#FFF6E9]";

export default function MealExplore() {
  const [vegetarian, setVegetarian] = useState(false);
  const [swaps, setSwaps] = useState<Record<string, number>>({});
  const [foods, setFoods] = useState("Chicken, quinoa, cucumber, tomato");
  const [portion, setPortion] = useState("1");
  const [reviewed, setReviewed] = useState(false);

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-6 pb-16 md:px-12">
      <section id="sample" className={card}>
        <h2 className="text-2xl font-extrabold">Try a sample scan</h2>
        <p className="my-3 text-sm">Check the foods against this salad photo, then edit the list and portion.</p>
        <div className="grid gap-5 md:grid-cols-[11rem_1fr] md:items-center">
          <Image src="/sample-salad.jpg" alt="Sample chicken and quinoa salad" width={320} height={240} className="h-36 w-full rounded-xl object-cover" />
          <div className="grid items-end gap-4 lg:grid-cols-[2fr_1fr_auto]">
          <label className="text-sm font-bold">Foods identified
            <input className="mt-1 block w-full rounded-xl border-2 p-2" value={foods}
              onChange={e => { setFoods(e.target.value); setReviewed(false); }} />
          </label>
          <label className="text-sm font-bold">Portion
            <select className="mt-1 block w-full rounded-xl border-2 p-2" value={portion}
              onChange={e => { setPortion(e.target.value); setReviewed(false); }}>
              <option value="½">Half a bowl</option><option value="1">One bowl</option><option value="2">Two bowls</option>
            </select>
          </label>
          <button className={action} disabled={!foods.trim()} onClick={() => setReviewed(true)}>Review sample</button>
        </div>
        </div>
        <p role="status" className="mt-3 text-sm">{reviewed && `Reviewed: ${portion} ${portion === "2" ? "bowls" : "bowl"} · ${foods}`}</p>
        <a className="text-xs underline" href="https://www.themealdb.com/">Sample photo from TheMealDB</a>
      </section>
      <section id="picks">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-extrabold">Today’s meal ideas</h2>
          <label className="flex items-center gap-2 text-sm font-bold">
            <input type="checkbox" checked={vegetarian} onChange={e => setVegetarian(e.target.checked)} /> Vegetarian ideas
          </label>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tags.map((tag, index) => {
            const options = MEAL_POOL.filter(m => m.tag === tag && (!vegetarian || vegetarianMeals.has(m.name)));
            const meal = options[(getDaySeed() + index * 7 + (swaps[tag] ?? 0)) % options.length];
            const recipe = recipes[meal.name];
            return <article key={meal.name} data-course={tag} className={card + " recipe-card flex flex-col items-start gap-3"}>
              <span className="course-label text-xs font-bold uppercase tracking-wide">{tag}</span>
              <h3 aria-live="polite" className="grow text-xl font-extrabold">{meal.name}</h3>
              <details className="w-full text-sm">
                <summary className="cursor-pointer font-bold underline">View recipe</summary>
                <p className="mt-3 font-semibold">About {recipe.minutes} min{meal.name === "Protein Bar" ? " + chilling" : ""}</p>
                <p className="my-2">{recipe.ingredients}</p>
                <ol className="list-decimal space-y-2 pl-5">{recipe.steps.map(step => <li key={step}>{step}</li>)}</ol>
              </details>
              <button className={action} aria-label={`Swap ${tag}`}
                onClick={() => setSwaps(prev => ({...prev, [tag]: (prev[tag] ?? 0) + 1}))}>Swap meal</button>
            </article>;
          })}
        </div>
      </section>
    </div>
  );
}
