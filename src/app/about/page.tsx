import type { Metadata } from "next";
import SiteHeader from "~/components/site-header";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Arbol Foods",
  description:
    "The story behind Arbol Foods, an independent food company in Portland, Oregon.",
};

export default function About() {
  return (
    <>
      <SiteHeader currentPage="about" />
      <main className="wrap about-page">
        <h1>It started with a hot sauce.</h1>
        <p>
          I started making hot sauce for friends and family who kept asking for
          more. Over time, Arbol became a way to share the kinds of things I
          always want in my own kitchen: sauces, seasonings, pickles and
          vinegars that make good food even better.
        </p>
        <p>
          I make things I genuinely love to eat, and I hope you enjoy them as
          much as I do.
        </p>
        <p>Justin Boek, founder</p>
        <Link className="button" href="/sauces">
          Meet the sauces <span aria-hidden="true">→</span>
        </Link>
      </main>
    </>
  );
}
