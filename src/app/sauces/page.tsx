import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SauceArt, sauces } from "~/components/sauce-art";
import SiteHeader from "~/components/site-header";

export const metadata: Metadata = {
  title: "The Hot Sauces | Arbol Foods",
  description:
    "Meet Verde, our serrano and lime hot sauce, and Oro, our passionfruit and habanero hot sauce.",
};

export default function Sauces() {
  return (
    <>
      <SiteHeader currentPage="sauces" />
      <main className="wrap py-7 sm:py-10">
        <h1 className="display text-5xl sm:text-7xl">The hot sauces</h1>

        <div className="mt-5 sm:mt-8">
          {sauces.map((sauce) => (
            <section
              key={sauce.id}
              id={sauce.id}
              aria-labelledby={`${sauce.id}-title`}
              className="sauce-detail grid scroll-mt-4 items-center gap-3 border-t py-5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8 sm:py-8"
            >
              <Image
                src={`/avis/${sauce.id}-bottle.svg`}
                alt={`Arbol ${sauce.name} hot sauce bottle, 10 fl oz`}
                className="sauce-bottle"
                width={560}
                height={1536}
              />
              <div className="max-w-xl">
                <SauceArt sauce={sauce} />
                <p className="text-sm font-medium">10 fl oz (296 mL)</p>
                <p className="mt-4 text-lg leading-relaxed">
                  {sauce.intro} {sauce.description}
                </p>
                <Link
                  className="text-link mt-4"
                  href={`/recipes#${sauce.recipe.id}`}
                >
                  {sauce.recipe.title} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </section>
          ))}
        </div>

        <section
          className="section-rule border-t py-8 sm:py-12"
          aria-labelledby="in-the-works"
        >
          <h2 className="display text-3xl" id="in-the-works">
            In the works
          </h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt>
                <Image
                  src="/avis/roja.svg"
                  alt="Roja"
                  className="mb-2 h-9 w-auto"
                  width={713}
                  height={324}
                />
              </dt>
              <dd>
                Morita{" "}
                <Image
                  className="inline h-[.85em] w-auto"
                  src="/avis/ampersand.svg"
                  alt="&"
                  width={253}
                  height={284}
                />{" "}
                Pineapple
              </dd>
            </div>
            <div>
              <dt>
                <Image
                  src="/avis/noche.svg"
                  alt="Noche"
                  className="mb-2 h-9 w-auto"
                  width={899}
                  height={324}
                />
              </dt>
              <dd>
                Coffee{" "}
                <Image
                  className="inline h-[.85em] w-auto"
                  src="/avis/ampersand.svg"
                  alt="&"
                  width={253}
                  height={284}
                />{" "}
                Cacao
              </dd>
            </div>
          </dl>
        </section>

        <section
          className="section-rule border-t pt-8 sm:pt-12"
          aria-labelledby="sauces-signup"
        >
          <h2 className="display text-3xl" id="sauces-signup">
            Stay in the loop
          </h2>
          <p className="mb-4 mt-3">
            A note when there’s a fresh batch and where to find it.
          </p>
          <a
            className="button"
            href="https://arbol-foods-wtauhd.subscribepage.io/"
          >
            Keep me posted <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
    </>
  );
}
