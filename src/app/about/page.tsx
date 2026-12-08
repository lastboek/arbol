import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Arbol Foods",
  description: "The story behind Arbol Foods, an independent food company in Portland, Oregon.",
};

export default function About() {
  return (
    <main className="wrap about-page">
      <Link className="text-link" href="/">← Arbol Foods</Link>
      <h1>It started with a hot sauce.</h1>
      <p>I started making hot sauce for friends and family. Arbol grew from there into a place to make the things I love having around in my own kitchen.</p>
      <p>A good sauce, seasoning, pickle or vinegar can make a familiar meal a little better. That’s what I want to make in Portland and share with people who love good food.</p>
      <p>Justin Boek, founder</p>
      <Link className="button" href="/#sauces">Meet the sauces <span aria-hidden="true">→</span></Link>
    </main>
  );
}
