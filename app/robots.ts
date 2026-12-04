import type { MetadataRoute } from "next";
import { settings } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/styleguide", "/domains/domain-purchase-complete"] },
    sitemap: `${settings.url}/sitemap.xml`,
  };
}
