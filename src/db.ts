import { publicOrigin } from "./domain";
import { seed, Row, project } from "./data";
import { cache } from "react";
import fs from "node:fs";
export const host = process.env.SUPABASE_URL,
  key = process.env.SUPABASE_SERVICE_ROLE_KEY;
export async function db(
  path: string,
  method = "GET",
  body?: any,
  headers = {},
) {
  const r = await fetch(host + path, {
    method,
    headers: {
      apikey: key!,
      Authorization: "Bearer " + key,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates",
      ...headers,
    },
    body: body instanceof Buffer ? body : JSON.stringify(body),
    cache: "no-store",
  });
  if (!r.ok) throw Error("Database operation failed");
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}
const file = ".preview.json",
  url = "/rest/v1/catalog";
export async function read(admin = false): Promise<Row[]> {
  if (!host)
    return fs.existsSync(file)
      ? JSON.parse(fs.readFileSync(file, "utf8"))
      : seed;
  let rows: Row[] = [];
  for (;;) {
    const part = await db(
      url +
        "?order=kind,id&limit=500&offset=" +
        rows.length +
        (admin ? "" : "&kind=not.in.(orders,admins)"),
    );
    if (!part.length) break;
    rows.push(...part);
  }
  return rows.some((r) => r.kind === "settings")
    ? rows
    : [...seed, ...rows.filter((r) => r.kind === "orders")];
}
export async function save(items: Row[], remove = false) {
  if (host)
    return db(
      url +
        (remove ? "?kind=eq." + items[0].kind + "&id=eq." + items[0].id : ""),
      remove ? "DELETE" : "POST",
      remove ? undefined : items,
    );
  const m = new Map((await read()).map((r) => [r.kind + "/" + r.id, r]));
  for (const r of items)
    if (remove) m.delete(r.kind + "/" + r.id);
    else m.set(r.kind + "/" + r.id, r);
  fs.writeFileSync(file, JSON.stringify([...m.values()]));
}
export const catalog = cache(async () => {
  const x = project(await read());
  x.settings.whatsapp ||= process.env.WHATSAPP || "212765796549";
  x.settings.telegram ||= process.env.TELEGRAM || "Codecheaps";
  x.settings.email ||= process.env.CONTACT_EMAIL || "codecheap15@gmail.com";
  return x;
});
export const origin =
  process.env.SITE_URL ||
  (process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : publicOrigin);
