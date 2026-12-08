import Link from "next/link";

export default function SiteHeader({ saucesPage = false }: { saucesPage?: boolean }) {
  return (
    <header className="site-header">
      <nav className="site-nav wrap" aria-label="Main navigation">
        <Link href="/" className="brand-home" aria-label="Arbol Foods home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.svg" alt="Arbol" width="138" height="55" />
        </Link>
        <Link href="/sauces" aria-current={saucesPage ? "page" : undefined}>The Sauces</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
}
