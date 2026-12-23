import { catalog } from "../../db";
export async function GET(req: Request) {
  const { settings } = await catalog();
  const headers = {
    "Cache-Control": "private, no-store",
    "X-Robots-Tag": "noindex",
    "Referrer-Policy": "no-referrer",
  };
  if (!/^[a-zA-Z0-9_]{5,32}$/.test(settings.telegram))
    return new Response("Telegram unavailable", { status: 503 });
  const dest = new URL("https://t.me/" + settings.telegram);
  dest.searchParams.set(
    "text",
    new URL(req.url).searchParams.get("text") || "Hello CodeCheap!",
  );
  return new Response(null, {
    status: 302,
    headers: { ...headers, Location: dest.href },
  });
}
