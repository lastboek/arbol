import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "~/components/site-header";

export const metadata: Metadata = {
  title: "The Hot Sauces | Arbol Foods",
  description: "Meet Verde, our serrano and lime hot sauce, and Oro, our passionfruit and habanero hot sauce.",
};

const sauces = [
  {
    id: "verde",
    name: "Verde",
    flavor: "Serrano & Lime",
    image: "/images/verde-bottle.png",
    recipe: { id: "verde-potato-and-egg-tacos", title: "Crispy potato & egg tacos" },
    description: "Bright serranos, plenty of lime, and just the right amount of heat. Really good on eggs, excellent on tacos, and probably the reason you'll start buying hot sauce two bottles at a time.",
  },
  {
    id: "oro",
    name: "Oro",
    flavor: "Passionfruit & Habanero",
    image: "/images/oro-bottle.png",
    recipe: { id: "oro-glazed-wings", title: "Oro-glazed wings" },
    description: "Plenty of passionfruit and a generous amount of habanero. A little sweet, plenty tart, and properly hot. Especially good on fried chicken, grilled shrimp, and roasted sweet potatoes.",
  },
];

export default function Sauces() {
  return (
    <>
      <SiteHeader currentPage="sauces" />
      <main className="wrap py-10 sm:py-16">
        <h1 className="display text-5xl sm:text-7xl">The hot sauces</h1>

        <div className="mt-8 sm:mt-12">
          {sauces.map((sauce) => (
            <section
              key={sauce.id}
              id={sauce.id}
              aria-labelledby={`${sauce.id}-title`}
              className="grid scroll-mt-4 items-center gap-5 border-t border-current/25 py-8 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-10 sm:py-12"
            >
              <Image
                src={sauce.image}
                alt={`Illustration of an Arbol ${sauce.name} hot sauce bottle`}
                width={507}
                height={760}
                sizes="(max-width: 639px) 200px, 304px"
                className="mx-auto h-auto w-[200px] sm:w-full sm:max-w-[304px]"
              />
              <div className="max-w-xl">
                <h2 className="display text-5xl sm:text-7xl" id={`${sauce.id}-title`}>{sauce.name}</h2>
                <p className="mt-2 text-xl font-extrabold sm:text-2xl">{sauce.flavor}</p>
                <p className="mt-4 text-lg leading-relaxed">{sauce.description}</p>
                <Link className="text-link mt-4" href={`/recipes#${sauce.recipe.id}`}>{sauce.recipe.title} <span aria-hidden="true">→</span></Link>
              </div>
            </section>
          ))}
        </div>

        <section className="border-t border-current/25 py-8 sm:py-12" aria-labelledby="in-the-works">
          <h2 className="display text-3xl" id="in-the-works">In the works</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xl font-extrabold">Roja</dt>
              <dd>Morita &amp; Pineapple</dd>
            </div>
            <div>
              <dt className="text-xl font-extrabold">Noche</dt>
              <dd>Coffee &amp; Cacao</dd>
            </div>
          </dl>
        </section>

        <section className="border-t border-current/25 pt-8 sm:pt-12" aria-labelledby="sauces-signup">
          <h2 className="display text-3xl" id="sauces-signup">Stay in the loop</h2>
          <p className="mb-4 mt-3">A note when there’s a fresh batch and where to find it.</p>
          <a className="button" href="https://arbol-foods-wtauhd.subscribepage.io/">
            Keep me posted <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
    </>
  );
}
