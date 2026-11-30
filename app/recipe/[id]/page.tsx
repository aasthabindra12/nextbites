import Link from "next/link";
import { notFound } from "next/navigation";
import { recipes } from "../../data/recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl p-6">
      <Link
        href="/"
        className="text-sm font-medium text-neutral-600 hover:text-black"
      >
        ← Back to all recipes
      </Link>

      <h1 className="mt-4 text-3xl font-bold">{recipe.title}</h1>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Ingredients</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {recipe.ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Instructions</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          {recipe.steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </section>
    </main>
  );
}