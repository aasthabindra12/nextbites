// app/page.tsx
import NavBar from "./components/NavBar";
import RecipeGrid from "./components/RecipeGrid";
import { recipes } from "./data/recipes";

export default function Home() {
  return (
    <>
      <NavBar />
      <main className="container">
        <header className="hero">
          <h1>Find your next bite.</h1>
          <p>Browse quick, homemade recipes or search by dish and cuisine.</p>
        </header>

        <RecipeGrid recipes={recipes} />
      </main>
    </>
  );
}