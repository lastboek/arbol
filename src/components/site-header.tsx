import Link from "next/link";

export default function SiteHeader({ currentPage }: { currentPage?: "sauces" | "recipes" }) {
  return (
    <header className="site-header">
      <nav className="site-nav wrap max-[400px]:gap-2 max-[400px]:text-sm" aria-label="Main navigation">
        <Link href="/" className="brand-home" aria-label="Arbol Foods home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.svg" alt="Arbol" width="138" height="55" />
        </Link>
        <Link href="/sauces" aria-current={currentPage === "sauces" ? "page" : undefined}>The Sauces</Link>
        <Link href="/recipes" aria-current={currentPage === "recipes" ? "page" : undefined}>Recipes</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}
