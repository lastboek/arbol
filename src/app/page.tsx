import Image from "next/image";
import Link from "next/link";
import { Ingredients, SauceArt, sauces } from "~/components/sauce-art";
import SiteHeader, { signupUrl } from "~/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="wrap">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-mark">
            <h1 className="tagline" id="hero-title">
              <span className="sr-only">Good things for good food.</span>
            </h1>
          </div>
          <div className="hero-bottles" aria-hidden="true">
            {sauces.map((sauce) => (
              <Image
                key={sauce.id}
                src={`/avis/${sauce.id}-bottle.svg`}
                width={560}
                height={1536}
                alt=""
                priority
              />
            ))}
          </div>
          <div className="hero-copy">
            <span className="squiggle" aria-hidden="true" />
            <p>
              We make sauces, seasonings, pickles, and vinegars in Portland,
              Oregon.
            </p>
            <Link className="button" href="/sauces">
              Meet the sauces <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="sauces" id="sauces" aria-labelledby="sauces-title">
          <h2 className="display" id="sauces-title">
            The hot sauces
          </h2>
          <div className="sauce-grid">
            {sauces.map((sauce) => (
              <Link
                className={`sauce-card sauce-card-${sauce.id}`}
                href={`/sauces#${sauce.id}`}
                key={sauce.id}
              >
                <Ingredients sauce={sauce} />
                <SauceArt sauce={sauce} heading="h3" />
                <p>{sauce.summary}</p>
                <span className="card-link">
                  Meet {sauce.name} <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
          <p className="batch-note">
            We’ll email you when the next batch is ready and tell you where to find it.{" "}
            <a className="text-link" href={signupUrl}>Keep me posted</a>
          </p>
        </section>

        <section className="portland" aria-labelledby="portland-title">
          <div className="portland-copy">
            <h2 className="display" id="portland-title">
              Made in Portland
            </h2>
            <span className="squiggle" aria-hidden="true" />
            <p>
              I started making hot sauce for friends and family. They kept
              asking for more.
            </p>
            <Link className="button" href="/about">
              About Arbol <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="portland-art">
            <Image
              src="/avis/one-more-bite.svg"
              alt="One more bite."
              width={1024}
              height={166}
            />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="wrap footer-content">
          <h2 className="display">Stay in the loop</h2>
          <span className="squiggle" aria-hidden="true" />
          <p>
            Fresh batches, where to find Arbol in Portland, and a few good
            things to make for dinner.
          </p>
          <a className="button footer-button" href={signupUrl}>
            Keep me posted <span aria-hidden="true">↗</span>
          </a>
        </div>
      </footer>
    </>
  );
}
