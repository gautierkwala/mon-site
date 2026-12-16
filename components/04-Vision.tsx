import Image from "next/image";

export function Vision() {
  return (
    // Figma 132:4144 : x=120, y=1708, 1045 x 104. Une phrase posee sur le
    // fond de page, haute de 104 px, avec 120 px d'air au-dessus et 118 en
    // dessous. Pas une bande.
    //
    // Cette section avait ete codee en aplat wisteria pleine largeur, au
    // motif que le corps du site est servi sur un seul alabaster et que cette
    // phrase etait le bon endroit pour poser la couleur. C'etait une
    // invention, pas la maquette, et elle se voyait : 104 px de texte dans un
    // bloc violet de plus de 300, cale en haut a gauche, le reste vide. Le
    // Figma fait l'inverse — la couleur tient dans deux mots et un trait de
    // crayon, sur le meme fond que le reste de la page.
    //
    // 03_MIEUX CLOSER se termine sur py-16 (64 px) : d'ou pt-14 ici, pour
    // retomber sur les 120 px de la maquette sans les compter deux fois.
    <section id="vision" className="w-full">
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-20 pt-14 md:px-[120px] md:pb-[118px]">
        <p className="font-asap text-xl italic text-onyx/70 md:text-2xl">
          Notre vision
        </p>
        <h2 className="mt-3 font-asap text-[28px] font-bold italic leading-tight text-onyx sm:text-[34px] md:mt-[15px] md:text-[42.145px] md:leading-[1.15] min-[1440px]:whitespace-nowrap">
          {/* Figma : « humain » et « bon sens » sont deux fragments wisteria
              distincts, separes par un « et le » onyx. Ils avaient ete fondus
              en un seul groupe blanc parce que, sur l'aplat violet, le violet
              ne detachait plus rien. Le fond redevenant alabaster, la couleur
              de la maquette reprend son role. */}
          L’<span className="text-wisteria-text">humain</span> et le{" "}
          <span className="text-wisteria-text">bon sens</span> primeront{" "}
          <span className="relative inline-block whitespace-nowrap">
            toujours
            {/* L'ellipse etait en `hidden min-[1440px]:block` : invisible
                partout ailleurs, donc invisible sur la plupart des ecrans.
                Elle est centree sur le mot et suit sa taille, elle n'a aucune
                raison de disparaitre. */}
            <span className="pointer-events-none absolute left-1/2 top-1/2 w-[125px] -translate-x-1/2 -translate-y-1/2 sm:w-[150px] md:w-[185px]">
              <Image
                src="/decor/kwala-circle-04.svg"
                alt=""
                width={160}
                height={72}
                className="h-auto w-full"
              />
            </span>
          </span>{" "}
          sur le digital.
        </h2>
      </div>
    </section>
  );
}
