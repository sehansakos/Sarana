import type { MetadataRoute } from "next";
export const dynamic = "force-dynamic";
export default function robots(): MetadataRoute.Robots {
  const site = process.env.SITE_URL;
  return { rules: { userAgent: "*", disallow: ["/staff", "/*/track/", "/*/card/", "/*/driver/"] }, sitemap: site ? site + "/sitemap.xml" : undefined };
}
