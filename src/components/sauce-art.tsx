import Image from "next/image";

export const sauces = [
  {
    id: "verde",
    name: "Verde",
    flavor: "Serrano & Lime",
    ingredients: ["serrano", "lime"],
    intro:
      "Bright serranos, plenty of lime, and just the right amount of heat.",
    pairing: "Try it on eggs, tacos, or grilled chicken.",
    description:
      "Really good on eggs, excellent on tacos, and probably the reason you'll start buying hot sauce two bottles at a time.",
    recipe: {
      id: "verde-potato-and-egg-tacos",
      title: "Crispy potato & egg tacos",
    },
  },
  {
    id: "oro",
    name: "Oro",
    flavor: "Passionfruit & Habanero",
    ingredients: ["passionfruit", "habanero"],
    intro: "Plenty of passionfruit and a generous amount of habanero.",
    pairing: "Properly hot. Spoon it over roasted sweet potatoes.",
    description:
      "A little sweet, plenty tart, and properly hot. Especially good on fried chicken, grilled shrimp, and roasted sweet potatoes.",
    recipe: { id: "oro-glazed-wings", title: "Oro-glazed wings" },
  },
] as const;

export function SauceArt({
  sauce,
  heading: Heading = "h2",
}: {
  sauce: (typeof sauces)[number];
  heading?: "h2" | "h3";
}) {
  return (
    <>
      <Heading className="sauce-name" id={`${sauce.id}-title`}>
        <Image
          src={`/avis/${sauce.id}.svg`}
          alt={sauce.name}
          width={sauce.id === "verde" ? 876 : 563}
          height={324}
        />
      </Heading>
      <p className="sauce-flavor">
        {sauce.id === "verde" ? (
          <Image
            src="/avis/serrano-lime.svg"
            alt={sauce.flavor}
            width={1147}
            height={114}
          />
        ) : (
          <>
            Passionfruit{" "}
            <Image src="/avis/ampersand.svg" alt="&" width={253} height={284} />{" "}
            Habanero
          </>
        )}
      </p>
    </>
  );
}

export function Ingredients({ sauce }: { sauce: (typeof sauces)[number] }) {
  return (
    <div className="ingredients" aria-hidden="true">
      {sauce.ingredients.map((name) => (
        <Image
          key={name}
          src={`/avis/${name}.svg`}
          alt=""
          width={200}
          height={200}
        />
      ))}
    </div>
  );
}
