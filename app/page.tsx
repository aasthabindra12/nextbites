// app/page.tsx
import RecipeCard from "./components/RecipeCard";
import { recipes } from "./data/recipes";

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <h1>Find your next bite.</h1>
        <p>Simple, everyday recipes built for real kitchens.</p>
      </section>

      <section className="grid" aria-label="Recipe list">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </section>
    </main>
  );
}