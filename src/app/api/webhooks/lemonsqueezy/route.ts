import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET;
  const rawBody = await req.text();
  const signature = req.headers.get("x-signature") ?? "";

  if (!secret) {
    return NextResponse.json(
      { error: "Webhook secret not configured" },
      { status: 500 }
    );
  }

  const digest = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");

  const sigBuffer = Buffer.from(signature, "utf8");
  const digestBuffer = Buffer.from(digest, "utf8");

  if (
    sigBuffer.length !== digestBuffer.length ||
    !crypto.timingSafeEqual(sigBuffer, digestBuffer)
  ) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const payload = JSON.parse(rawBody);
  const eventName = payload?.meta?.event_name;
  const customData = payload?.meta?.custom_data ?? {};
  const userEmail = payload?.data?.attributes?.user_email;
  const orderId = String(payload?.data?.id ?? "");

  // When Supabase service role key is set, persist the unlock in public.series_unlocks
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (
    eventName === "order_created" &&
    supabaseUrl &&
    supabaseServiceKey &&
    userEmail &&
    customData.series_slug
  ) {
    await fetch(`${supabaseUrl}/rest/v1/series_unlocks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: supabaseServiceKey,
        Authorization: `Bearer ${supabaseServiceKey}`,
        Prefer: "resolution=ignore-duplicates",
      },
      body: JSON.stringify({
        email: userEmail.toLowerCase(),
        series_slug: customData.series_slug,
        lemonsqueezy_order_id: orderId,
        amount_cents: payload?.data?.attributes?.total ?? 499,
        currency: payload?.data?.attributes?.currency ?? "USD",
      }),
    });
  }

  return NextResponse.json({ received: true, event: eventName });
}
