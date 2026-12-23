import { catalog } from "../../db";
export async function GET(req: Request) {
  const { settings } = await catalog();
  if (!/^[1-9]\d{6,14}$/.test(settings.whatsapp))
    return new Response("WhatsApp unavailable", { status: 503 });
  const dest = new URL("https://wa.me/" + settings.whatsapp);
  dest.searchParams.set(
    "text",
    new URL(req.url).searchParams.get("text") || "Hello CodeCheap!",
  );
  return new Response(null, {
    status: 302,
    headers: {
      Location: dest.href,
      "Cache-Control": "private, no-store",
      "Referrer-Policy": "no-referrer",
      "X-Robots-Tag": "noindex",
    },
  });
}
