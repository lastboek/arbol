import Image from "next/image";
import Link from "next/link";

export const signupUrl = "https://arbol-foods-wtauhd.subscribepage.io/";

export default function SiteHeader({
  currentPage,
}: {
  currentPage?: "sauces" | "recipes" | "about";
}) {
  return (
    <header className="site-header">
      <nav className="site-nav wrap" aria-label="Main navigation">
        <Link href="/" className="brand-home" aria-label="Arbol Foods home">
          <Image
            src="/avis/arbol-foods.svg"
            alt="Arbol Foods"
            width={1228}
            height={633}
            priority
          />
        </Link>
        <Link
          href="/sauces"
          aria-current={currentPage === "sauces" ? "page" : undefined}
        >
          The Sauces
        </Link>
        <Link
          href="/recipes"
          aria-current={currentPage === "recipes" ? "page" : undefined}
        >
          Recipes
        </Link>
        <Link
          href="/about"
          aria-current={currentPage === "about" ? "page" : undefined}
        >
          About
        </Link>
        <a className="nav-signup" href={signupUrl}>
          Keep me posted
        </a>
      </nav>
    </header>
  );
}
