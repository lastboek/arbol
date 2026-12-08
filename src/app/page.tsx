import Link from "next/link";

const signupUrl = "https://arbol-foods-wtauhd.subscribepage.io/";

const sauces = [
  {
    id: "verde",
    name: "Verde",
    flavor: "Serrano & Lime",
    description: "Fresh serrano heat and a squeeze of lime.",
    pairing: "Try it on breakfast burritos, carnitas tacos or grilled chicken.",
  },
  {
    id: "oro",
    name: "Oro",
    flavor: "Passionfruit & Habanero",
    description: "Tart passionfruit with habanero heat that builds.",
    pairing: "Try it on fried chicken, shrimp tacos or roasted sweet potatoes.",
  },
];

function Squiggle({ className = "" }: { className?: string }) {
  return <span className={`squiggle ${className}`} aria-hidden="true" />;
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <nav className="site-nav wrap" aria-label="Main navigation">
          <Link href="/" className="brand-home" aria-label="Arbol Foods home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.svg" alt="Arbol" width="138" height="55" />
          </Link>
          <a href="#sauces">The Sauces</a>
          <Link href="/about">About</Link>
        </nav>
      </header>
      <main className="wrap">
        <section className="hero" aria-labelledby="hero-title">
          <div>
            <h1 className="display" id="hero-title">Good things<br />for good food.</h1>
            <Squiggle />
            <p>We make good things to put on food.</p>
            <a className="button" href="#sauces">Meet the sauces <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section className="sauces" id="sauces" aria-labelledby="sauces-title">
          <h2 className="display" id="sauces-title">The hot sauces</h2>
          <div className="sauce-grid">
            {sauces.map((sauce) => (
              <article className={`sauce-card sauce-card-${sauce.id}`} key={sauce.id}>
                <h3>{sauce.name}</h3>
                <p className="sauce-flavor">{sauce.flavor}</p>
                <Squiggle />
                <p>{sauce.description}</p>
                <p className="sauce-pairing">{sauce.pairing}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="portland" aria-labelledby="portland-title">
          <div className="portland-copy">
            <h2 className="display" id="portland-title">Made in Portland</h2>
            <Squiggle />
            <p>Really good things to cook with, eat with, and share.</p>
            <Link className="button" href="/about">About Arbol <span aria-hidden="true">→</span></Link>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="wrap footer-content">
          <h2 className="display">Stay in the loop</h2>
          <Squiggle />
          <p>Fresh batches, where to find Arbol in Portland, and a few good things to make for dinner.</p>
          <a className="button footer-button" href={signupUrl}>
            Keep me posted <span aria-hidden="true">↗</span>
          </a>
        </div>
      </footer>
    </>
  );
}
