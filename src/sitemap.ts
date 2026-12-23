import { catalog } from "./db";
import { publicOrigin as origin } from "./domain";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  const c = await catalog();
  return [
    "",
    ...c.pages.map((p) => p.id),
    ...c.products.map((p) => "product/" + p.id),
  ].map((path) => ({ url: origin + "/" + path }));
}
