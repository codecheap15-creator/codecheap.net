"use client";
import { publicOrigin } from "./domain";
import { DigitalGuide, guides } from "./digital";
import { useState, useEffect } from "react";
import {
  Mail,
  Gamepad2,
  Search,
  ShoppingBag,
  ShieldCheck,
  Globe,
  Clock,
  Layers,
  ArrowRight,
  X,
  Monitor,
  Headphones,
  KeyRound,
} from "lucide-react";
const siWhatsapp={"path":"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"},siTelegram={"path":"M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"}
import { orderMessage } from "./message";
const sections = ["Gaming","Digital Accounts & Keys"];
function Icon({ tg = false }) {
  return (
    <svg width="19" height="19" fill="currentColor" viewBox="0 0 24 24">
      <path d={(tg ? siTelegram : siWhatsapp).path} />
    </svg>
  );
}

export default function Shop({
  products: rawProducts,
  pages,
  settings: s,
  product: rawProduct,
  page,
}: any) {
  const currency = "USD";
  const products = rawProducts.map((p: any) => ({
    ...p,
    options: p.options.map((v: any) => v.prices[currency]),
  }));
  const product =
    rawProduct && products.find((p: any) => p.id === rawProduct.id);
  const selector = <span className="text-sm font-bold">USD</span>;
  const [q, Q] = useState(""),
    [section, S] = useState(sections[0]),
    [group, G] = useState(""),
    [cart, C] = useState<Record<string, number>>({}),
    [open, O] = useState(false),
    [limit, L] = useState(24),
    [tab, T] = useState("All products");
  useEffect(() => {
    C(JSON.parse(localStorage.kr || "{}"));
    const n = new URLSearchParams(location.search).get("section");
    if (n) S(sections[+n] || "");
    if (new URLSearchParams(location.search).get("q")) S("");
    Q(new URLSearchParams(location.search).get("q") || "");
  }, []);
  const money = (n: number) =>
    n ? n.toFixed(2) + " " + currency : "Price on Request · " + currency;
  function update(id: string, n: number) {
    const a = { ...cart, [id]: Math.min(99, Math.max(0, n)) };
    localStorage.kr = JSON.stringify(a);
    C(a);
  }
  const lines = products.flatMap((p: any) =>
    p.options
      .filter((v: any) => cart[v.id])
      .map((v: any) => ({ ...v, name: p.name, qty: cart[v.id] })),
  );
  const total = (a: any[]) =>
    money(
      a.every((v) => v.price) ? a.reduce((n, v) => n + v.qty * v.price, 0) : 0,
    );
  function order(a: any[] = [], channel: "whatsapp" | "telegram" = "whatsapp") {
    const target = s[channel];
    const tg = channel === "telegram";
    const msg = orderMessage(a, currency, publicOrigin);
    if (!target) {
      alert(
        (tg ? "Telegram" : "WhatsApp") +
          " is not configured yet. Order preview:\n" +
          msg,
      );
      return;
    }
    if (a.length)
      navigator.sendBeacon(
        "/api",
        JSON.stringify({
          action: "order",
          currency,
          channel,
          value: a.map(({ id, qty }) => ({ id, qty })),
        }),
      );
    window.open(
      (tg
        ? target === "redirect"
          ? "/api/telegram"
          : "https://t.me/" + target
        : target === "redirect"
          ? "/api/whatsapp"
          : "https://wa.me/" + target) +
        "?text=" +
        encodeURIComponent(msg),
      "_blank",
      "noopener",
    );
  }

  const [email, setEmail] = useState("");
  async function reveal() {
    if (email) {
      setEmail("");
      return;
    }
    try {
      const address =
        s.email === "redirect"
          ? (await (await fetch("/api/email")).json()).email
          : s.email;
      if (!address) throw Error();
      setEmail(address);
      location.href = "mailto:" + address;
    } catch {
      alert("Email unavailable. Please try another contact option.");
    }
  }
  const contacts = (
    <div className="channels">
      <button aria-label="WhatsApp" className="wa" onClick={() => order()}>
        <Icon />
      </button>
      <button
        aria-label="Telegram"
        className="tg"
        onClick={() => order([], "telegram")}
      >
        <Icon tg />
      </button>
      <button aria-label="Email" aria-expanded={!!email} onClick={reveal}>
        <Mail />
      </button>
    </div>
  );
  function choose(x: string) {
    S(x);
    G("");
    Q("");
    T("All products");
    L(24);
    window.scrollTo(0, 0);
  }
  const tabs: Record<string, (p: any) => boolean> = {
    "All products": () => true,
    Recommended: (p) => p.recommended,
    "Best Sellers": (p) => p.sales > 0,
    "New Arrivals": (p) =>
      Date.now() - Date.parse(p.added) < 2592000000 &&
      Date.parse(p.added) <= Date.now(),
    "Special Offers": (p) => p.options.some((v: any) => v.offer),
  };
  const filtered = products.filter(
    (p: any) =>
      (!section || section === p.section) &&
      (!group || group === p.group) &&
      tabs[tab](p) &&
      [
        p.name,
        p.group,
        ...p.options.map((v: any) =>
          [v.platform, v.type, v.terms, v.duration, v.region].join(" "),
        ),
      ]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  if (tab === "Best Sellers")
    filtered.sort((a: any, b: any) => b.sales - a.sales);
  const home = !product && !page;
  return (
    <>
      <header>
        <div className="wrap flex items-center gap-5 flex-wrap">
          <a className="logo" href="/">
            Code<span>Cheap</span>
          </a>
          {sections.map((x, i) => (
            <button
              key={x}
              className={"nav " + (section === x ? "active" : "")}
              onClick={() =>
                home ? choose(x) : location.assign("/?section=" + i)
              }
            >
              {i ? <KeyRound /> : <Gamepad2 />}
              {x}
            </button>
          ))}
          <form className="flex gap-2 items-center flex-1" action="/">
            <Search />
            <input
              name="q"
              placeholder="Search games, keys and more"
              value={q}
              onChange={(e) => {
                Q(e.target.value);
                S(e.target.value ? "" : sections[0]);
                G("");
                T("All products");
              }}
            />
          </form>
          {selector}
          <button onClick={() => O(true)}>
            <ShoppingBag /> Cart ·{" "}
            {lines.reduce((a: number, v: any) => a + v.qty, 0)}
          </button>
        </div>
      </header>
      <main className="wrap">
        {!home && (
          <a className="block my-6" href="/">
            ← All products
          </a>
        )}
        {product ? (
          <Card {...{ p: product, cart, update, order, money, O }} detail />
        ) : page ? (
          <article>
            <h1>{page.title}</h1>
            <p className="whitespace-pre-line">{page.body}</p>
            {page.id === "contact-us" && contacts}
          </article>
        ) : (
          <>
            {!q && section === sections[0] && (
              <section
                className="hero"
                style={
                  s.banner
                    ? {
                        backgroundImage:
                          "linear-gradient(90deg,#060d18 0%,#060d18ee 30%,transparent 72%),url(" +
                          s.banner +
                          ")",
                      }
                    : {}
                }
              >
                {!s.banner && (
                  <div className="pitch">
                    <i />
                  </div>
                )}
                <div className="relative">
                  <small>STEAM PC • DIGITAL DELUXE</small>
                  <h1>{s.headline}</h1>
                  <a
                    className="btn"
                    href="/product/god-of-war-ragnarok-digital-deluxe"
                  >
                    View game <ArrowRight />
                  </a>
                </div>
              </section>
            )}
            <div id="store" className="flex gap-2 flex-wrap items-center my-5">
              <h2 className="mr-auto">
                {q ? "Search results" : section || "Explore products"}
              </h2>
              <span className="count">{filtered.length} products</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-5">
              {Object.keys(tabs)
                .filter((x) => x !== "All products" && products.some(tabs[x]))
                .map((x) => (
                  <button
                    key={x}
                    className={tab === x ? "active" : ""}
                    onClick={() => T(tab === x ? "All products" : x)}
                  >
                    {x}
                  </button>
                ))}
            </div>
            <div className="cards">
              {filtered.slice(0, limit).map((p: any) => (
                <Card key={p.id} {...{ p, cart, update, order, money, O }} />
              ))}
            </div>
            {!filtered.length && <p>No matches found.</p>}
            {filtered.length > limit && (
              <button className="mx-auto mt-6" onClick={() => L(limit + 12)}>
                Show more · {filtered.length - limit} remaining
              </button>
            )}
          </>
        )}
        <article>
          <h2>Can't Find What You're Looking For?</h2>
          <p>
            We offer many more digital products, game keys, software licenses,
            and premium subscriptions that are not currently listed on our
            website.
          </p>
          <p>
            Contact us directly on WhatsApp or Telegram, tell us what you need,
            and we will check availability, pricing, and activation options for
            you.
          </p>
          {contacts}
        </article>
        <section className="trust">
          <div>
            <ShieldCheck />
            <h3>Clear payment terms</h3>
            <p>
              Confirm the final price, currency and payment recipient before you
              pay.
            </p>
          </div>
          <div>
            <Headphones />
            <h3>Support requests 24/7</h3>
            <p>Send a question any time. Reply times vary.</p>
          </div>
          <div>
            <KeyRound />
            <h3>Private activation</h3>
            <p>
              Keep your password and recovery codes private. Share only a
              redacted error message.
            </p>
          </div>
        </section>

        <footer>
          {pages.map((a: any) => (
            <a key={a.id} href={"/" + a.id}>
              {a.title}
            </a>
          ))}
        </footer>
      </main>
      <aside>
        {email && (
          <a className="mail-address" href={"mailto:" + email}>
            {email}
          </a>
        )}
        {contacts}
      </aside>
      {open && (
        <div
          className="fixed inset-0 bg-black/70 z-20"
          onClick={() => O(false)}
        >
          <section
            className="ml-auto bg-[#151922] w-full max-w-md h-full overflow-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="float-right"
              onClick={() => O(false)}
              aria-label="Close"
            >
              <X />
            </button>
            <h2>Your cart</h2>
            {!lines.length ? (
              <p>Your cart is empty.</p>
            ) : (
              <>
                {lines.map((v: any) => (
                  <article key={v.id}>
                    {v.name}
                    <p>
                      {[
                        v.platform,
                        v.region,
                        v.duration,
                        v.blocked
                          ? v.type +
                            " (inquiry only — confirm platform permission)"
                          : v.type,
                        v.terms === v.type ? "" : v.terms,
                        money(v.price),
                      ]
                        .filter((x) => x && x !== "To confirm")
                        .join(" · ")}
                    </p>
                    <div className="flex gap-4 items-center">
                      <button onClick={() => update(v.id, v.qty - 1)}>−</button>
                      {v.qty}
                      <button onClick={() => update(v.id, v.qty + 1)}>+</button>
                    </div>
                  </article>
                ))}
                {selector}
                <p>Total · {total(lines)}</p>
                <button className="wa" onClick={() => order(lines)}>
                  <Icon />{" "}
                  {lines.some((v: any) => v.blocked)
                    ? "Request quote via WhatsApp"
                    : "Order via WhatsApp"}
                </button>
                <button
                  className="tg mt-3"
                  onClick={() => order(lines, "telegram")}
                >
                  <Icon tg />
                  Send via Telegram
                </button>
              </>
            )}
          </section>
        </div>
      )}
    </>
  );
}
function Card({ p, cart, update, order, money, O, detail }: any) {
  const [i, I] = useState(0),
    v = p.options[i],
    href = "/product/" + p.id;
  const game =
    p.section === "Gaming" &&
    p.options.some((a: any) => ["Online", "Full", "Offline"].includes(a.type));
  const offline = v.type === "Offline";

  const hue = [212, 260, 143, 23, 350, 175, 45, 315][
    (p.name.charCodeAt(0) + p.name.length) % 8
  ];
  return (
    <section className={"card " + (detail ? "detail" : "")}>
      <a
        href={href}
        className={p.image?.startsWith("/logos/") ? "cover brand" : "cover"}
        style={{
          background:
            "linear-gradient(125deg,hsl(" +
            hue +
            " 60% 16%),hsl(" +
            hue +
            " 65% 41%))",
        }}
      >
        {p.image ? (
          <>
            {p.image.startsWith("/logos/") && <strong>{p.name}</strong>}
            <img
              referrerPolicy="no-referrer"
              loading="lazy"
              alt={p.name}
              src={p.image}
            />
          </>
        ) : (
          <>
            <strong>{p.name}</strong>
            {p.section === "Gaming" ? <Gamepad2 /> : <Layers />}
          </>
        )}
      </a>
      <div className="p-4 flex flex-col gap-3 flex-1">
        <small>
          {v.blocked
            ? "On request · " + v.platform
            : v.available
              ? "● Available"
              : "● On request · " + v.platform + ""}
        </small>
        <h3>
          <a href={href}>{p.name}</a>
        </h3>
        <p className={detail ? "" : "excerpt"}>{p.description}</p>
        {game && p.options.length === 2 && p.options[1].type === "Offline" ? (
          <div
            className="formats"
            role="group"
            aria-label={p.name + " access type"}
          >
            {p.options.map((a: any, j: number) => (
              <button key={a.id} aria-pressed={i === j} onClick={() => I(j)}>
                {a.type}
              </button>
            ))}
          </div>
        ) : (
          p.options.length > 1 && (
            <select
              aria-label="Variant"
              value={i}
              onChange={(e) => I(+e.target.value)}
            >
              {p.options.map((a: any, j: number) => (
                <option key={j} value={j}>
                  {[
                    a.duration === "To confirm" ? a.terms : a.duration,
                    money(a.price),
                  ].join(" · ")}
                </option>
              ))}
            </select>
          )
        )}
        <div className="terms">
          {[
            v.terms,
            v.duration === "To confirm" || p.options.length > 1
              ? ""
              : v.duration,
          ]
            .filter(Boolean)
            .join(" · ")}
        </div>
        {game && !detail && offline && (
          <p className="offline-note">
            Shared access · No online play.{" "}
            <a href={href}>Activation rules ↗</a>
          </p>
        )}{" "}
        {detail && offline && (
          <OfflineGuide name={p.name} platform={v.platform} />
        )}{" "}
        {detail ? (
          <div className="meta">
            <label>
              <Monitor />
              {v.platform}
            </label>
            <label>
              <Layers />
              {v.type}
            </label>
            <label>
              <Clock />
              {v.duration}
            </label>
            <label>
              <Globe />
              {v.region}
            </label>
          </div>
        ) : null}
        {detail && guides[p.id] && (
          <DigitalGuide id={p.id} name={p.name} duration={v.duration} />
        )}
        {detail && !offline && !guides[p.id] && (
          <div className="benefits">
            <div>
              <span>🏆</span>
              <div>
                <b>What you get</b>
                <p>
                  {game
                    ? p.name +
                      " — " +
                      v.terms +
                      ". Confirm eligibility before purchase."
                    : "For " +
                      p.name +
                      ", confirm the " +
                      v.type.toLowerCase() +
                      " format, supported devices, region and validity period before payment."}
                </p>
              </div>
            </div>
            <div>
              <span>🕓</span>
              <div>
                <b>CodeCheap support</b>
                <p>
                  Send your request any time, including weekends. Mention{" "}
                  {p.name} and your region so we can check compatibility.
                  Response times vary.
                </p>
              </div>
            </div>
            <div>
              <span>📦</span>
              <div>
                <b>Digital delivery</b>
                <p>
                  {v.blocked
                    ? "Confirm platform permission and availability before arranging delivery."
                    : "Send your cart through WhatsApp or Telegram for a quote. Confirm the final price, delivery method and expected timing before paying."}
                </p>
              </div>
            </div>
            <div>
              <span>🔐</span>
              <div>
                <b>Activation help</b>
                <p>
                  Keep passwords and recovery codes private. If activation
                  fails, share the error message with personal details hidden.
                </p>
              </div>
            </div>
          </div>
        )}
        {detail && v.activation && <p>{v.activation}</p>}
        <>
          <b className="mt-auto" aria-live="polite">
            {/starting price|• from/i.test(v.terms) ? "From " : ""}
            {money(v.price)}
          </b>
          <div className="flex gap-2">
            <button
              className="btn flex-1"
              onClick={() => {
                update(v.id, (cart[v.id] || 0) + 1);
                if (detail) O(true);
              }}
            >
              <ShoppingBag />
              Add to cart {cart[v.id] ? " · " + cart[v.id] : ""}
            </button>

            <button
              className="wa"
              aria-label={
                v.blocked ? "Request quote via WhatsApp" : "Order via WhatsApp"
              }
              onClick={() => order([{ ...v, name: p.name, qty: 1 }])}
            >
              <Icon />
            </button>
          </div>
        </>
      </div>
    </section>
  );
}
function OfflineGuide({ name, platform }: { name: string; platform: string }) {
  const pc = platform === "Steam PC";
  return (
    <div className="benefits">
      <div>
        <span>🏆</span>
        <div>
          <b>{name} · Shared account</b>
          <p>
            Interested in playing {name} offline on {platform}? This offer is
            for shared access. Multiple people use the account, so you won’t
            receive a personal key or own the account. Online multiplayer is
            excluded.
          </p>
        </div>
      </div>
      <div>
        <span>🎮</span>
        <div>
          <b>Offline activation on {platform}</b>
          <p>
            {pc
              ? "For eligible games, connect to the internet for setup, install updates and launch the game once. Close the game, then choose Steam → Go Offline. Some launchers and license checks may require you to reconnect. Offline mode does not authorize sharing a Steam login."
              : "Before ordering, ask us to check whether your PS5 and the game license support Console Sharing and Offline Play. Initial setup requires internet access. Changing consoles may require a new activation."}
          </p>
          <p>
            Ask how saves work before switching profiles. Other users may affect
            access or saved progress. Separate saves and uninterrupted access
            aren’t guaranteed.
          </p>
        </div>
      </div>
      <div>
        <span>🕓</span>
        <div>
          <b>Contact CodeCheap anytime</b>
          <p>
            Send your request for {name} on WhatsApp or Telegram, day or night.
            Include your region and {pc ? "PC setup" : "console model"} so we
            can check compatibility. Reply times vary.
          </p>
        </div>
      </div>
      <div>
        <span>🚚</span>
        <div>
          <b>Confirmation and digital delivery</b>
          <p>
            Wait for our team to confirm platform permission, availability,
            device limits, price and delivery time before paying. Once payment
            is verified, we’ll send activation instructions through the agreed
            channel.
          </p>
        </div>
      </div>
      <div>
        <span>💬</span>
        <div>
          <b>How did it go?</b>
          <p>
            Tell us about your experience with {name}. If you need help, send
            the error message with personal details hidden. Keep passwords and
            recovery codes private.
          </p>
        </div>
      </div>
    </div>
  );
}
