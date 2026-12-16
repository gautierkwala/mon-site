import Link from "next/link";

type Lien = { question: string; libelle: string; href: string };
type Props = { liens: Lien[] };

/**
 * Maillage interne discret en fin de page : page soeur, programme detaille.
 *
 * Chaque lien etait une <section> pleine largeur a lui seul, avec pb-16. Deux
 * a la suite, cela faisait deux phrases isolees separees par 64 px de vide,
 * puis encore 64 avant le pied de page : trois blocs d'air pour deux lignes de
 * texte, qui se lisaient comme des restes oublies plutot que comme un renvoi.
 *
 * Ils tiennent desormais dans un seul bloc, sous un filet qui les rattache a
 * la page au lieu de les laisser flotter.
 */
export function LienPageSoeur({ liens }: Props) {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-6 pb-16 md:px-[120px]">
      <ul className="space-y-2 border-t border-onyx/15 pt-6">
        {liens.map((lien) => (
          <li
            key={lien.href}
            className="font-dm-sans text-base leading-7 text-onyx"
          >
            {lien.question}{" "}
            <Link
              href={lien.href}
              className="font-medium text-wisteria-text underline underline-offset-2 hover:no-underline"
            >
              {lien.libelle}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
