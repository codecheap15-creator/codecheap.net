import { publicOrigin as origin } from "./domain";
export default function robots() {
  return {
    rules: { userAgent: "*", disallow: ["/admin", "/api"] },
    sitemap: origin + "/sitemap.xml",
  };
}
