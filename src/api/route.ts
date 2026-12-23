
import { createHmac, randomUUID } from "crypto";
import { read, save, host, origin, db, catalog } from "../db";
import { seed } from "../data";
import { parse } from "csv-parse/sync";
import { z } from "zod";
const id = z.string().regex(/^[a-z0-9-]{1,100}$/),
  s = z.string().trim().min(1).max(300),
  b = z.boolean(),
  t = z.string().max(15000),
  price = z.number().nonnegative(),
  img = z
    .string()
    .refine(
      (x) =>
        !x ||
        /^\/(art|logos)\/[a-z0-9-]+\.(png|jpg|webp)$/.test(x) ||
        x.startsWith("https://image.api.playstation.com/vulcan/") ||
        x.startsWith(
          "https://shared.akamai.steamstatic.com/store_item_assets/",
        ) ||
        x.startsWith("https://www.google.com/s2/favicons?") ||
        x.startsWith(host + "/storage/v1/object/public/art/") ||
        /^data:image\/webp;base64,[\w+/=]+$/.test(x),
    );
const schemas: Record<string, z.ZodType> = {
  products: z.object({
    name: s,
    category: id,
    image: img,
    recommended: b,
    description: s,
    title: t.optional(),
    sales: z.number().int().nonnegative().optional(),
    added: t.optional(),
  }),
  variants: z.object({
    product: id,
    platform: s,
    type: s,
    terms: t.optional(),
    suspended: b.optional(),
    duration: s,
    region: s,
    supplier: t,
    activation: t,
    verified: b,
    priceEUR: price,
    priceUSD: price,
  }),
  inventory: z.object({ available: b }),
  suppliers: z.object({
    name: s,
    authorized: b,
    sharedAccessPermission: t.optional(),
    notes: t,
  }),
  categories: z.object({
    name: s,
    section: z.enum(["Gaming", "Digital Accounts & Keys"]),
  }),
  pages: z.object({ title: s, description: s, body: t }),
  settings: z.object({
    title: s,
    description: s,
    headline: s,
    banner: img,
    whatsapp: z.string().regex(/^([1-9]\d{6,14})?$/),
    telegram: z.string().regex(/^([a-zA-Z0-9_]{5,32})?$/),
    currency: z.enum(["EUR", "USD"]),
  }),
  promotions: z.object({
    priceEUR: price,
    priceUSD: price,
    verified: b,
    ends: s,
  }),
};
const pass = process.env.ADMIN_PASSWORD;
const sign = (time: string) =>
  createHmac("sha256", pass!).update(time).digest("hex");
const json = Response.json.bind(Response);
const bad = () =>
  json(
    { error: "Check credentials, configuration and field values." },
    { status: 400 },
  );
const limits = new Map<string, number>();
export async function POST(req: Request, jar: any) {
  try {
    if (
      req.headers.get("origin") !== origin ||
      Number(req.headers.get("content-length")) > 3500000 ||
      (!host && process.env.NODE_ENV === "production")
    )
      return bad();
    const ip = (req.headers.get("x-real-ip") || "local").slice(0, 64);
    if (host) {
      if (!(await db("/rest/v1/rpc/consume", "POST", { bucket: ip })))
        return bad();
    } else {
      const k = ip + Math.floor(Date.now() / 60000);
      limits.set(k, (limits.get(k) || 0) + 1);
      if (limits.get(k)! > 60) return bad();
    }
    const { action, value, currency, channel } = await req.json();
    if (action === "order") {
      const unit = z.literal("USD").parse(currency);
      const medium = z.enum(["telegram", "whatsapp"]).parse(channel);
      const lines = z
        .array(z.object({ id, qty: z.number().int().min(1).max(99) }))
        .min(1)
        .max(50)
        .parse(value);
      const { products, settings } = await catalog();
      if (!settings[medium]) return bad();
      const items = lines.map((l) => {
        const p = products.find((p) =>
          p.options.some((v: any) => v.id === l.id),
        );
        return {
          name: p.name,
          ...p.options.find((v: any) => v.id === l.id).prices[unit],
          qty: l.qty,
        };
      });
      await save([
        {
          kind: "orders",
          id: randomUUID(),
          data: {
            items,
            inquiryOnly: items.some((item) => item.blocked),
            currency: unit,
            channel: medium,
            created: new Date().toISOString(),
          },
        },
      ]);
      return json({ ok: true });
    }
    if (!pass || pass.length < 20) return bad();
    
    if (action === "logout") {
      jar.delete("kr");
      return json({});
    }
    if (action === "login" && value === pass) {
      const time = String(Date.now() + 3600000);
      jar.set("kr", time + "." + sign(time), {
        httpOnly: true,
        sameSite: "strict",
        secure: origin.startsWith("https"),
        maxAge: 3600,
      });
    } else {
      const [time, sig] = (jar.get("kr")?.value || "").split(".");
      if (!(Number(time) > Date.now()) || sig !== sign(time)) return bad();
    }
    if (action === "upload") {
      const buf = Buffer.from(value, "base64");
      if (buf.length > 2000000 || buf.toString("ascii", 8, 12) !== "WEBP")
        return bad();
      const path = "/art/" + randomUUID() + ".webp";
      if (host)
        await db("/storage/v1/object" + path, "POST", buf, {
          "Content-Type": "image/webp",
        });
      return json({
        url: host
          ? host + "/storage/v1/object/public" + path
          : "data:image/webp;base64," + value,
      });
    }
    if (action === "seed") await save(seed);
    if (["save", "delete", "csv"].includes(action)) {
      const rows =
        action === "csv"
          ? parse(value, {
              columns: true,
              skip_empty_lines: true,
              bom: true,
            }).map((r: any) => ({
              kind: r.kind,
              id: r.id,
              data: JSON.parse(r.data),
            }))
          : [value];
      if (!rows.length || rows.length > 500) return bad();
      await save(
        rows.map((r: any) => {
          const kind = id.parse(r.kind);
          if (kind === "settings" && (r.id !== "main" || action === "delete"))
            throw Error();
          return {
            kind,
            id: id.parse(r.id),
            data: schemas[kind].parse(r.data),
          };
        }),
        action === "delete",
      );
    }
    return json(await read(true));
  } catch {
    return bad();
  }
}
