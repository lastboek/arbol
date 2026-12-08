import Link from "next/link";

const categories = [
  { name: "Sauces", id: "sauces", copy: "Fresh heat, bright fruit and a little smoke.", products: "Verde · Oro · Roja · Noche" },
  { name: "Vinegars", id: "vinegars", copy: "Bright vinegars for cooking, dressing and finishing.", products: "Serrano & Lime · Passionfruit · Charred Pineapple" },
  { name: "Seasonings", id: "seasonings", copy: "A shake for vegetables, chicken and whatever’s on the grill.", products: "All-Purpose Seasoning" },
];

const instagram = "https://www.instagram.com/arbolfoods/";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav className="site-nav wrap" aria-label="Main navigation">
          <Link href="/" className="brand-home" aria-label="Arbol Foods home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.svg" alt="Arbol" width="138" height="55" />
          </Link>
          <a href="#pantry">Pantry</a>
          <Link href="/about">About</Link>
          <a href="#follow">Follow</a>
        </nav>
      </header>
      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">A little party on everything.</h1>
            <span className="squiggle" aria-hidden="true">〰</span>
            <p>Small-batch sauces, vinegars and seasonings for people who love good food.</p>
            <a className="button hero-button" href="#pantry">Explore the pantry <span aria-hidden="true">→</span></a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero-photo" src="/images/lineup.jpg" alt="Arbol pantry packaging concepts on terracotta tile" fetchPriority="high" />
        </section>
        <div className="wrap home-sections">
          <section className="category-grid" id="pantry" aria-label="The Arbol pantry">
            {categories.map((category) => (
              <article key={category.id} id={category.id} className="category-card">
                <div className="category-copy">
                  <h2>{category.name}</h2>
                  <p>{category.copy}</p>
                  <span className="squiggle" aria-hidden="true">〰</span>
                  <p className="product-names">{category.products}</p>
                </div>
                <div className={`category-photo ${category.id}`} aria-hidden="true" />
              </article>
            ))}
          </section>
          <section className="goods" aria-labelledby="goods-title">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/merch.jpg" alt="Arbol tote, embroidered cap, apron and kitchen goods concepts" loading="lazy" />
            <div className="goods-copy">
              <p className="goods-label">Arbol Goods</p>
              <h2 id="goods-title">Good things<br />for good food.</h2>
              <span className="squiggle" aria-hidden="true">〰</span>
              <p>A little Arbol for the kitchen and the table. Here’s a look at what we’re working on.</p>
            </div>
          </section>
          <section className="follow" id="follow" aria-labelledby="follow-title">
            <h2 id="follow-title">Stay in the loop</h2>
            <p>Recipes, new products and good things from Arbol.</p>
            <a className="button hero-button" href={instagram}>Follow @arbolfoods <span aria-hidden="true">↗</span></a>
          </section>
        </div>
      </main>
      <footer className="site-footer wrap">Arbol Foods · Portland, Oregon</footer>
    </>
  );
}
