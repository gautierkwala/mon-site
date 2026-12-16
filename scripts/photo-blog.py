#!/usr/bin/env python3
"""Recadre une photo en 3:2 et l'exporte en WebP 1200x800.

Le format cible est celui des 35 visuels de blog deja en place : 1200x800.
Les cartes d'article les affichent en `aspect-[16/9]` avec `object-cover`,
donc le 3:2 laisse une marge de recadrage au navigateur plutot que de la
figer ici — et il est bien plus tolerant qu'un 16:9 pour des sources en
portrait, qui sont majoritaires dans les photos d'atelier.

L'ancrage vertical par defaut est 0.40, soit legerement au-dessus du centre :
sur une photo de personnes debout ou assises, le centre geometrique tombe
sur le buste et coupe les tetes.

    python3 vers-webp.py source.jpg sortie.webp [ancrage 0..1]
"""
import sys
from PIL import Image

LARGEUR, HAUTEUR = 1200, 800
RATIO = LARGEUR / HAUTEUR


def recadrer(src: str, dest: str, ancrage: float = 0.40) -> None:
    im = Image.open(src)
    im = im.convert("RGB")
    l, h = im.size

    if l / h > RATIO:
        # Source plus large que 3:2 : on rogne sur les cotes, centre.
        nl = int(round(h * RATIO))
        x = (l - nl) // 2
        boite = (x, 0, x + nl, h)
    else:
        # Source plus haute : on rogne en hauteur, autour de l'ancrage.
        nh = int(round(l / RATIO))
        y = int(round((h - nh) * ancrage))
        y = max(0, min(y, h - nh))
        boite = (0, y, l, y + nh)

    im = im.crop(boite).resize((LARGEUR, HAUTEUR), Image.LANCZOS)
    im.save(dest, "WEBP", quality=82, method=6)


if __name__ == "__main__":
    src, dest = sys.argv[1], sys.argv[2]
    ancrage = float(sys.argv[3]) if len(sys.argv) > 3 else 0.40
    recadrer(src, dest, ancrage)
    import os

    print(f"{os.path.basename(dest):<48} {os.path.getsize(dest) // 1024:>4} Ko")
