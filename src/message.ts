type Item = {
  name: string;
  type: string;
  terms?: string;
  duration: string;
  platform: string;
  region: string;
  qty: number;
  price: number;
  blocked?: boolean;
};
export function orderMessage(items: Item[], currency: string, site: string) {
  const price = (n: number) =>
    n ? n.toFixed(2) + " " + currency : "Price on Request";

  if (!items.length)
    return "Hello CodeCheap, I have a product inquiry.\nWebsite: " + site;
  const parts = [
    "Hello CodeCheap, I’d like to order the following items.",
    "Website: " + site,
  ];
  items.forEach((v, i) => {
    parts.push(
      "",
      i + 1 + ". " + v.name,
      "Option: " + [...new Set([v.type, v.terms].filter(Boolean))].join(" · "),
    );
    if (v.platform) parts.push("Platform: " + v.platform);
    if (v.duration && v.duration !== "To confirm")
      parts.push("Duration: " + v.duration);
    if (v.region && v.region !== "To confirm")
      parts.push("Region: " + v.region);
    parts.push(
      "Quantity: " + v.qty + " × " + price(v.price),
      "Subtotal: " + price(v.qty * v.price),
    );
    if (v.blocked) parts.push("Please confirm eligibility for shared access.");
  });
  const total = items.every((v) => v.price > 0)
    ? items.reduce((n, v) => n + Math.round(v.price * 100) * v.qty, 0) / 100
    : 0;
  parts.push(
    "",
    "Total: " + price(total),
    "",
    "Please confirm availability, the final amount, delivery time and available payment methods. Thank you!",
  );
  return parts.join("\n");
}
