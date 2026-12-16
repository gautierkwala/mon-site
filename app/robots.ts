import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";



export default function robots(): MetadataRoute.Robots {
  return {
    // Aucun blocage par agent : les robots des assistants (GPTBot, ClaudeBot,
    // PerplexityBot...) doivent pouvoir lire le site pour pouvoir le citer.
    //
    // Et aucun Disallow non plus. Les pages qu'on ne veut pas voir indexees
    // portent un noindex, et un Disallow l'annulerait : un robot qui n'a pas
    // le droit d'explorer l'URL ne lit pas la balise qui lui demande de ne
    // pas l'indexer, si bien que l'URL peut rester dans l'index sans qu'on
    // puisse l'en faire sortir. C'est le cas de /lyon-start-up : explorable,
    // et noindex.
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
