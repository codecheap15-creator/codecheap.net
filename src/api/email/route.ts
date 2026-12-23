import { catalog } from "../../db";
export async function GET(req: Request) {
  const { settings } = await catalog();
  const headers = {
    "Cache-Control": "private, no-store",
    "X-Robots-Tag": "noindex",
    "Referrer-Policy": "no-referrer",
  };
  return Response.json({ email: settings.email }, { headers });
}
