import type { MetadataRoute } from "next";
import { abs } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Portal je interni alat. Stranice ispod njega nose i noindex,
      // ali ovo trazilicu zaustavi prije nego uopce zatrazi stranicu.
      disallow: ["/portal", "/portal/"],
    },
    sitemap: abs("/sitemap.xml"),
  };
}
