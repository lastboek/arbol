import Link from "next/link";

const sauces = [
  {
    name: "Verde",
    ingredients: "Serrano & Lime",
    description: "Fresh serrano heat and a squeeze of lime.",
    uses: "Try it on breakfast burritos, carnitas tacos or grilled chicken.",
    color: "verde",
  },
  {
    name: "Oro",
    ingredients: "Passionfruit & Habanero",
    description: "Tart passionfruit with habanero heat that builds.",
    uses: "Try it on fried chicken, shrimp tacos or roasted sweet potatoes.",
    color: "oro",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav className="site-nav wrap" aria-label="Main navigation">
          <a href="#sauces">Sauces</a>
          <Link href="/about">About</Link>
          <a className="nav-social" href="https://www.instagram.com/arbolfoods/">Instagram ↗</a>
        </nav>
      </header>
      <main>
        <section className="hero wrap">
          {/* The original wordmark sits on charcoal to preserve its contrast. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="wordmark" src="/images/logo.svg" alt="Arbol Foods" fetchPriority="high" />
          <h1>Good things<br />for good food.</h1>
          <p>Small-batch sauces and other good things worth having around. Made in Portland, Oregon.</p>
          <a className="button" href="#sauces">Meet the sauces <span aria-hidden="true">↓</span></a>
        </section>
        <section className="sauce-section wrap" id="sauces" aria-labelledby="sauce-heading">
          <h2 id="sauce-heading">The hot sauces</h2>
          <div className="sauce-grid">
            {sauces.map((sauce) => (
              <article className={`sauce-card ${sauce.color}`} key={sauce.name}>
                <h3>{sauce.name}</h3>
                <p className="ingredients">{sauce.ingredients}</p>
                <p>{sauce.description}</p>
                <p className="serving">{sauce.uses}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="home-story">
          <div className="wrap story-inner">
            <h2>It started with a hot sauce.</h2>
            <div>
              <p>We made it for friends and family. Now Arbol is where we make the things we always want within reach when we cook.</p>
              <Link className="text-link" href="/about">About Arbol <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer wrap">
        <strong>Arbol Foods · Portland, Oregon</strong>
        <a href="https://www.instagram.com/arbolfoods/">@arbolfoods ↗</a>
      </footer>
    </>
  );
}
