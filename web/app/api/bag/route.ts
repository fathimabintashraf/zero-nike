import { NextResponse } from "next/server";
import { findSku } from "@/lib/stock";
import { getApiSecretKey } from "@/lib/secret";

// In-memory bag for demo purposes. Resets when the server restarts.
const bag: { sku: string; size_label: string; price: number; addedAt: string }[] = [];

export async function GET() {
  return NextResponse.json({ items: bag, count: bag.length });
}

export async function POST(request: Request) {
  const apiKey = getApiSecretKey();
  if (!apiKey) {
    // Logged on the server only. The key itself is never sent to the browser.
    console.error("API_SECRET_KEY is missing. Add it to web/.env.local and restart the server.");
    return NextResponse.json(
      { error: "The store isn't set up yet. Please try again later." },
      { status: 500 }
    );
  }
  // apiKey is ready to use here, e.g. in an Authorization header to an outside service.

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Request body must be JSON." }, { status: 400 });
  }

  const sku = (body as { sku?: unknown })?.sku;
  if (typeof sku !== "string" || sku.length === 0) {
    return NextResponse.json({ error: "Please select a size." }, { status: 400 });
  }

  const item = findSku(sku);
  if (!item) {
    return NextResponse.json({ error: "That size doesn't exist." }, { status: 404 });
  }

  // The UI already blocks sold-out sizes, but the server checks too.
  if (!item.in_stock || item.stock_quantity <= 0) {
    return NextResponse.json(
      { error: `${item.size_label} is sold out.` },
      { status: 409 }
    );
  }

  bag.push({
    sku: item.sku,
    size_label: item.size_label,
    price: item.price,
    addedAt: new Date().toISOString(),
  });

  return NextResponse.json(
    { ok: true, message: `Added ${item.size_label} to your bag.`, count: bag.length },
    { status: 201 }
  );
}
