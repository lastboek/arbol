import type { Metadata } from "next";
import SiteHeader from "~/components/site-header";
import Recipes from "./recipes";

export const metadata: Metadata = {
  title: "Recipes | Arbol Foods",
  description: "Crispy potato and egg tacos with Verde and oven-crisp wings tossed in Oro.",
};

export default function RecipesPage() {
  return (
    <>
      <SiteHeader currentPage="recipes" />
      <main className="wrap py-10 sm:py-16">
        <h1 className="display text-5xl sm:text-7xl">Recipes</h1>
        <Recipes />
      </main>
    </>
  );
}
