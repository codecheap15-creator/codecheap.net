"use client";
import { useState } from "react";
import type { Row } from "../data";
const seed:Row[]=[{"kind":"settings","data":{"title":"","description":"","currency":"USD","whatsapp":"","telegram":"","headline":"","banner":""}},{"kind":"variants","data":{"product":"","platform":"","type":"","terms":"","duration":"","region":"","supplier":"","activation":"","verified":false,"priceEUR":0,"priceUSD":0}},{"kind":"products","data":{"name":"","category":"","image":"","recommended":false,"description":"","title":""}}]
const models: Record<string, any> = {
  products: {
    ...seed.find((x) => x.kind === "products")!.data,
    name: "",
    title: "",
    added: "",
    sales: 0,
  },
  variants: {
    ...seed.find((x) => x.kind === "variants")!.data,
    priceUSD: 0,
    terms: "",
    suspended: false,
    product: "",
  },
  categories: { name: "", section: "Gaming" },
  suppliers: {
    name: "",
    authorized: false,
    sharedAccessPermission: "",
    notes: "",
  },
  inventory: { available: false },
  promotions: { priceEUR: 0, priceUSD: 0, verified: false, ends: "" },
  pages: { title: "", description: "", body: "" },
  settings: seed[0].data,
  orders: {},
};
export default function Admin() {
  const [rows, R] = useState<Row[]>(),
    [pass, P] = useState(""),
    [kind, K] = useState("products"),
    [filter, F] = useState(""),
    [r, E] = useState<Row>(),
    [msg, M] = useState("");
  async function api(action: string, value?: any) {
    try {
      const res = await fetch("/api", {
          method: "POST",
          body: JSON.stringify({ action, value }),
        }),
        x = await res.json();
      if (!res.ok) throw Error(x.error);
      M("Done");
      if (action === "upload") {
        field("image" in r!.data ? "image" : "banner", x.url);
        M("Image ready. Save to apply.");
        return;
      }
      R(action === "logout" ? undefined : x);
      P("");
      E(undefined);
    } catch (e) {
      M(String(e));
    }
  }
  function field(key: string, value: any) {
    E({ ...r!, data: { ...r!.data, [key]: value } });
  }
  return (
    <main className="wrap py-8">
      <a href="/">← CodeCheap</a>
      <h1>Store admin</h1>
      <p role="status">{msg}</p>
      {!rows ? (
        <>
          <input
            type="password"
            placeholder="Administrator password"
            value={pass}
            onChange={(e) => P(e.target.value)}
          />
          <button onClick={() => api("login", pass)}>Sign in</button>
        </>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {Object.keys(models).map((k) => (
              <button
                className={k === kind ? "active" : ""}
                key={k}
                onClick={() => {
                  K(k);
                  E(undefined);
                  F("");
                }}
              >
                {k}
              </button>
            ))}
            <button onClick={() => api("logout")}>Sign out</button>
          </div>
          <article>
            <label>
              Import CSV · kind,id,data
              <input
                type="file"
                accept=".csv"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (f && confirm("Upsert all CSV rows?"))
                    api("csv", await f.text());
                }}
              />
            </label>
            <button
              onClick={() =>
                confirm("Write starter records, replacing matching IDs?") &&
                api("seed")
              }
            >
              Install starter catalog
            </button>
          </article>
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <input
                placeholder="Filter records"
                value={filter}
                onChange={(e) => F(e.target.value)}
              />
              {!["settings", "orders"].includes(kind) && (
                <button
                  className="btn my-3"
                  onClick={() => E({ kind, id: "", data: models[kind] })}
                >
                  New record
                </button>
              )}
              <div className="grid gap-1 overflow-auto max-h-96">
                {rows
                  .filter((x) => x.kind === kind && x.id.includes(filter))
                  .map((x) => (
                    <button
                      key={x.id}
                      onClick={() =>
                        E({ ...x, data: { ...models[kind], ...x.data } })
                      }
                    >
                      {x.id}
                    </button>
                  ))}
              </div>
            </div>
            {r &&
              (kind === "orders" ? (
                <pre className="whitespace-pre-wrap">
                  {JSON.stringify(r.data, null, 2)}
                </pre>
              ) : (
                <div className="grid gap-3">
                  <label>
                    Record ID · lowercase slug
                    <input
                      value={r.id}
                      onChange={(e) => E({ ...r, id: e.target.value })}
                    />
                  </label>
                  {Object.entries(r.data).map(([k, v]) => (
                    <label key={k}>
                      {k}{" "}
                      {typeof v === "boolean" ? (
                        <input
                          className="w-5!"
                          type="checkbox"
                          checked={v}
                          onChange={(e) => field(k, e.target.checked)}
                        />
                      ) : ["image", "banner"].includes(k) ? (
                        <>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={async (e) => {
                              const f = e.target.files?.[0];
                              if (!f) return;
                              const a = await createImageBitmap(f),
                                c = document.createElement("canvas");
                              c.width = Math.min(
                                a.width,
                                k === "banner" ? 1800 : 900,
                              );
                              c.height = (c.width * a.height) / a.width;
                              c.getContext("2d")!.drawImage(
                                a,
                                0,
                                0,
                                c.width,
                                c.height,
                              );
                              api(
                                "upload",
                                c.toDataURL("image/webp", 0.84).split(",")[1],
                              );
                            }}
                          />
                          {v && <img src={v} alt="Uploaded art" />}
                        </>
                      ) : (
                        <textarea
                          rows={k === "body" ? 10 : 1}
                          value={v}
                          onChange={(e) =>
                            field(
                              k,
                              typeof v === "number"
                                ? Number(e.target.value)
                                : e.target.value,
                            )
                          }
                        />
                      )}
                    </label>
                  ))}
                  <button className="btn" onClick={() => api("save", r)}>
                    Save
                  </button>
                  {kind !== "settings" && (
                    <button
                      onClick={() =>
                        confirm("Delete " + r.id + "?") && api("delete", r)
                      }
                    >
                      Delete
                    </button>
                  )}
                </div>
              ))}
          </div>
        </>
      )}
    </main>
  );
}
