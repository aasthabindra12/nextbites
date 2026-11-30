// app/data/recipes.ts
export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: string;
  cuisine: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: [
      "1 ball pizza dough",
      "1/2 cup crushed San Marzano tomatoes",
      "150g fresh mozzarella, sliced",
      "Fresh basil leaves",
      "1 tbsp olive oil",
    ],
    steps: [
      "Preheat your oven to 250°C (480°F) with a baking sheet inside.",
      "Stretch the dough into a round base on parchment paper.",
      "Spread the crushed tomatoes evenly, leaving a small border.",
      "Top with mozzarella slices and drizzle with olive oil.",
      "Bake for 10–12 minutes until the crust blisters, then garnish with fresh basil.",
    ],
  },
  {
    id: "paneer-tikka",
    title: "Charred Paneer Tikka",
    emoji: "🍢",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Indian",
    ingredients: [
      "250g paneer, cut into 1-inch cubes",
      "1/2 cup thick hung curd (yogurt)",
      "1 tbsp ginger-garlic paste",
      "1 tsp Kashmiri red chili powder",
      "1/2 tsp garam masala",
      "1 bell pepper and 1 red onion, cubed",
    ],
    steps: [
      "Whisk yogurt, ginger-garlic paste, chili powder, garam masala, and salt in a bowl.",
      "Fold in the paneer, bell pepper, and onion cubes until coated; marinate for 20 minutes.",
      "Thread the marinated paneer and vegetables onto skewers.",
      "Roast on a hot grill pan or under a broiler for 10–12 minutes until lightly charred.",
    ],
  },
  {
    id: "cold-brew",
    title: "Smooth Cold Brew Coffee",
    emoji: "🧊",
    minutes: 10,
    difficulty: "Easy",
    cuisine: "Cafe",
    ingredients: [
      "1 cup coarsely ground coffee beans",
      "4 cups cold filtered water",
      "Ice cubes",
      "Milk or oat milk (optional)",
    ],
    steps: [
      "Combine the coarse coffee grounds and cold water in a large jar.",
      "Stir gently until all grounds are saturated, then cover.",
      "Steep in the fridge for 12–16 hours.",
      "Strain through a fine-mesh sieve lined with a coffee filter.",
      "Serve over ice diluted 1:1 with water or milk.",
    ],
  },
  {
    id: "avocado-toast",
    title: "Chili Crisp Avocado Toast",
    emoji: "🥑",
    minutes: 10,
    difficulty: "Easy",
    cuisine: "Breakfast",
    ingredients: [
      "2 slices sourdough bread",
      "1 ripe avocado",
      "1 tbsp chili crisp oil",
      "Juice of 1/2 lemon",
      "Flaky sea salt",
    ],
    steps: [
      "Toast the sourdough slices until golden and crisp.",
      "Mash the avocado in a bowl with lemon juice and a pinch of sea salt.",
      "Spread the mashed avocado thickly onto the warm toast.",
      "Drizzle chili crisp over the top and serve immediately.",
    ],
  },
  {
    id: "ramen-bowl",
    title: "15-Minute Garlic Miso Ramen",
    emoji: "🍜",
    minutes: 15,
    difficulty: "Easy",
    cuisine: "Japanese",
    ingredients: [
      "2 packs ramen noodles (discard seasoning packets)",
      "3 cups vegetable or chicken broth",
      "2 tbsp white miso paste",
      "2 cloves garlic, minced",
      "2 soft-boiled eggs and sliced scallions",
    ],
    steps: [
      "Sauté minced garlic in a pot for 30 seconds until fragrant, then pour in the broth.",
      "Bring to a simmer and whisk in the miso paste until dissolved.",
      "Add the ramen noodles and cook for 3 minutes until tender.",
      "Ladle into bowls and top with halved soft-boiled eggs and scallions.",
    ],
  },
  {
    id: "chocolate-mug-cake",
    title: "Molten Chocolate Mug Cake",
    emoji: "🍫",
    minutes: 5,
    difficulty: "Easy",
    cuisine: "Dessert",
    ingredients: [
      "4 tbsp all-purpose flour",
      "2 tbsp cocoa powder",
      "2 tbsp sugar",
      "3 tbsp milk",
      "1 tbsp melted butter and a few chocolate chips",
    ],
    steps: [
      "Whisk flour, cocoa powder, and sugar together in a microwave-safe mug.",
      "Stir in the milk and melted butter until a smooth batter forms.",
      "Press a few chocolate chips into the center of the batter.",
      "Microwave on high for 60–75 seconds until risen and gooey in the center.",
    ],
  },
];

export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}