import { createHmac, timingSafeEqual } from "node:crypto";
const env = process.env;
const reply =
  env.ORDER_REPLY ||
  "Thanks for contacting CodeCheap! We’ve received your order request.\n\nOur team will check availability and confirm the final total, estimated delivery time and payment options for your order. Please wait for our confirmation before paying.\n\nOnce payment is verified, we’ll send your product and activation instructions here.";
function matches(a: string | null, b?: string) {
  if (!a || !b) return false;
  const x = Buffer.from(a),
    y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
const deny = () => new Response(null, { status: 403 });
export function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  return q.get("hub.mode") === "subscribe" &&
    matches(q.get("hub.verify_token"), env.WA_VERIFY_TOKEN)
    ? new Response(q.get("hub.challenge"))
    : deny();
}
const seen = new Map<string, number>();
async function send(id: string, url: string, payload: object, token?: string) {
  const now = Date.now();
  for (const [k, t] of seen) if (t < now) seen.delete(k);
  if (seen.has(id)) return;
  seen.set(id, now + 86400000);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw Error();
  } catch {
    seen.delete(id);
    throw Error();
  }
}
const order = (text: unknown) =>
  typeof text === "string" &&
  text.startsWith("Hello CodeCheap,") &&
  text.includes("\nWebsite: ") &&
  text.includes("\nTotal: ");
export async function POST(req: Request) {
  const raw = await req.text();
  if (raw.length > 500000) return deny();
  try {
    if (
      matches(
        req.headers.get("x-telegram-bot-api-secret-token"),
        env.TG_WEBHOOK_SECRET,
      ) &&
      env.TG_BOT_TOKEN &&
      env.TG_BUSINESS_CONNECTION
    ) {
      const m = JSON.parse(raw).business_message;
      if (
        m?.business_connection_id === env.TG_BUSINESS_CONNECTION &&
        m.chat?.type === "private" &&
        m.from?.id === m.chat.id &&
        !m.from.is_bot &&
        order(m.text)
      ) {
        await send(
          "tg-" + m.chat.id + "-" + m.message_id,
          "https://api.telegram.org/bot" + env.TG_BOT_TOKEN + "/sendMessage",
          {
            business_connection_id: m.business_connection_id,
            chat_id: m.chat.id,
            text: reply,
          },
        );
      }
    } else {
      if (
        !env.WA_APP_SECRET ||
        !env.WA_ACCESS_TOKEN ||
        !env.WA_PHONE_ID ||
        !env.WA_GRAPH_VERSION ||
        !matches(
          req.headers.get("x-hub-signature-256"),
          "sha256=" +
            createHmac("sha256", env.WA_APP_SECRET).update(raw).digest("hex"),
        )
      )
        return deny();
      for (const entry of JSON.parse(raw).entry || [])
        for (const { value } of entry.changes || []) {
          if (value?.metadata?.phone_number_id !== env.WA_PHONE_ID) continue;
          for (const m of value.messages || [])
            if (m.type === "text" && m.id && m.from && order(m.text?.body)) {
              await send(
                "wa-" + m.id,
                "https://graph.facebook.com/" +
                  env.WA_GRAPH_VERSION +
                  "/" +
                  env.WA_PHONE_ID +
                  "/messages",
                {
                  messaging_product: "whatsapp",
                  to: m.from,
                  type: "text",
                  text: { body: reply },
                },
                env.WA_ACCESS_TOKEN,
              );
            }
        }
    }
    return Response.json({ ok: true });
  } catch {
    return new Response(null, { status: 502 });
  }
}
