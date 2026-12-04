interface Recipe { minutes: number; ingredients: string; steps: string[] }

export const recipes: Record<string, Recipe> = {
  "Veggie Omelette": {
    minutes: 10, ingredients: "2 eggs, ½ pepper, a handful of spinach, 1 tsp oil",
    steps: ["Dice the pepper and soften it in an oiled pan. Stir in the spinach.","Beat the eggs, pour them in and cook gently until set. Fold to serve."],
  },
  "Greek Yogurt & Berry Bowl": {
    minutes: 5, ingredients: "Greek yogurt, mixed berries, rolled oats",
    steps: ["Spoon the yogurt into a bowl.","Wash the berries and scatter them over the yogurt with the oats."],
  },
  "Oats with Peanut Butter": {
    minutes: 10, ingredients: "½ cup oats, 1 cup milk or water, peanut butter, banana",
    steps: ["Simmer the oats with the liquid, stirring until creamy.","Swirl in peanut butter and top with sliced banana."],
  },
  "Smoked Salmon Bagel": {
    minutes: 5, ingredients: "1 bagel, cream cheese, ready-to-eat smoked salmon, cucumber",
    steps: ["Split and toast the bagel, then spread both halves with cream cheese.","Layer with cucumber slices and salmon."],
  },
  "Bean & Pepper Tacos": {
    minutes: 15, ingredients: "Cooked beans, bell pepper, tortillas, salsa, oil",
    steps: ["Slice and soften the pepper in oil. Add drained beans and heat through.","Warm the tortillas, fill with the bean mixture and spoon salsa over them."],
  },
  "Chickpea & Cucumber Wrap": {
    minutes: 10, ingredients: "Cooked chickpeas, cucumber, hummus, lemon, tortilla",
    steps: ["Drain and mash the chickpeas with hummus and lemon juice.","Spread over the tortilla, add cucumber sticks and roll tightly."],
  },
  "Grilled Chicken Salad": {
    minutes: 10, ingredients: "Cooked grilled chicken, lettuce, tomatoes, olive oil, lemon",
    steps: ["Wash and chop the vegetables and put them in a bowl.","Slice the cooked chicken, add it to the salad and dress with lemon and oil."],
  },
  "Turkey & Avocado Wrap": {
    minutes: 5, ingredients: "Cooked turkey slices, avocado, tortilla, lettuce",
    steps: ["Mash the avocado over the tortilla.","Add the turkey and lettuce, tuck in the ends and roll."],
  },
  "Quinoa Buddha Bowl": {
    minutes: 10, ingredients: "Cooked quinoa, cooked chickpeas, carrot, cucumber, tahini, lemon",
    steps: ["Divide the quinoa, drained chickpeas and chopped vegetables into a bowl.","Mix tahini, lemon and a splash of water until pourable. Drizzle over the bowl."],
  },
  "Tuna Poke Bowl": {
    minutes: 10, ingredients: "Cooked rice, canned tuna, cucumber, carrot, soy sauce",
    steps: ["Put cooked rice in a bowl. Drain the tuna and slice the vegetables.","Arrange the toppings over the rice and add soy sauce to taste."],
  },
  "Stir-Fry Tofu & Rice": {
    minutes: 20, ingredients: "Firm tofu, cooked rice, peppers, soy sauce, oil",
    steps: ["Pat tofu dry, cube and brown it in a lightly oiled pan.","Add sliced peppers and stir until tender. Add soy sauce and serve over hot rice."],
  },
  "Baked Salmon & Greens": {
    minutes: 25, ingredients: "Salmon fillet, broccoli, oil, lemon",
    steps: ["Heat oven to 200°C. Place salmon and broccoli on a lined tray and brush with oil.","Roast until the fish is cooked through and flakes easily, about 15–20 minutes depending on thickness. Finish with lemon."],
  },
  "Lean Beef & Sweet Potato": {
    minutes: 25, ingredients: "Sweet potato, lean minced beef, paprika, oil",
    steps: ["Dice the sweet potato small, toss with oil and roast at 200°C until tender.","Fry the mince with paprika, breaking it up until cooked through, and serve together."],
  },
  "Chicken Fajita Bowl": {
    minutes: 15, ingredients: "Cooked chicken, cooked rice, pepper, onion, paprika, oil",
    steps: ["Soften the sliced pepper and onion in oil with paprika.","Stir in sliced cooked chicken and heat until steaming hot. Serve over warm rice."],
  },
  "Protein Smoothie": {
    minutes: 5, ingredients: "Milk or soy milk, plain Greek yogurt, banana, berries",
    steps: ["Add the fruit and yogurt to a blender with a splash of milk.","Blend until smooth, adding more milk to loosen."],
  },
  "Almonds & Apple": {
    minutes: 3, ingredients: "Apple, almonds, cinnamon (optional)",
    steps: ["Wash, core and slice the apple.","Serve with the almonds and a sprinkle of cinnamon if you like."],
  },
  "Cottage Cheese & Pineapple": {
    minutes: 5, ingredients: "Cottage cheese, fresh or drained canned pineapple",
    steps: ["Spoon cottage cheese into a bowl.","Cut the pineapple into bite-sized pieces and fold it in."],
  },
  "Protein Bar": {
    minutes: 15, ingredients: "½ cup oats, ¼ cup peanut butter, 1 tbsp honey, 1 tbsp milk powder",
    steps: ["Mix the oats and milk powder with the peanut butter and honey until they hold together.","Press into a lined tin, chill for 30 minutes and cut into bars."],
  },
};

