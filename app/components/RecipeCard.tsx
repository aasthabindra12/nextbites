// app/components/RecipeCard.tsx
import Link from "next/link";
import type { Recipe } from "../data/recipes";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <Link href={`/recipe/${recipe.id}`} className="card">
      <div className="card-art" aria-hidden="true">
        {recipe.emoji}
      </div>
      <div className="card-body">
        <h3 className="card-title">{recipe.title}</h3>
        <div className="card-meta">
          <span>⏱ {recipe.minutes} min</span>
          <span>• {recipe.difficulty}</span>
          <span>• {recipe.cuisine}</span>
        </div>
      </div>
    </Link>
  );
}