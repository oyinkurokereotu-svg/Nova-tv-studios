import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      seriesSlug,
      seriesTitle,
      episodeNumber,
      plan,
      provider = "lemonsqueezy",
      email,
    } = body as {
      seriesSlug?: string;
      seriesTitle?: string;
      episodeNumber?: number;
      plan?: "episode" | "season";
      provider?: "lemonsqueezy" | "paypal";
      email?: string;
    };

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    // Direct PayPal Hosted Link / PayPal Checkout option if configured
    if (provider === "paypal") {
      const paypalCheckoutUrl =
        plan === "episode"
          ? process.env.PAYPAL_SINGLE_EPISODE_URL
          : process.env.PAYPAL_SEASON_PASS_URL;

      if (paypalCheckoutUrl) {
        return NextResponse.json({ checkoutUrl: paypalCheckoutUrl });
      }
      // Note: LemonSqueezy also natively accepts PayPal on its hosted checkout!
    }

    const apiKey = process.env.LEMONSQUEEZY_API_KEY;
    const storeId = process.env.LEMONSQUEEZY_STORE_ID;
    const variantId =
      plan === "episode"
        ? process.env.LEMONSQUEEZY_EPISODE_VARIANT_ID
        : process.env.LEMONSQUEEZY_SEASON_PASS_VARIANT_ID;

    if (!apiKey || !storeId || !variantId) {
      return NextResponse.json({
        demoMode: true,
        message:
          "Payment keys not configured yet (supports PayPal, Apple Pay, Google Pay & Card).",
      });
    }

    const lsResponse = await fetch("https://api.lemonsqueezy.com/v1/checkouts", {
      method: "POST",
      headers: {
        Accept: "application/vnd.api+json",
        "Content-Type": "application/vnd.api+json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        data: {
          type: "checkouts",
          attributes: {
            checkout_data: {
              email: email || undefined,
              custom: {
                series_slug: seriesSlug ?? "",
                episode_number: episodeNumber ? String(episodeNumber) : "",
                plan: plan ?? "season",
                preferred_provider: provider,
              },
            },
            product_options: {
              name:
                plan === "episode"
                  ? `${seriesTitle ?? "NovaTV"} — Episode ${episodeNumber ?? ""}`
                  : `${seriesTitle ?? "NovaTV"} — Full Series Pass`,
              redirect_url: `${siteUrl}/watch/${seriesSlug ?? ""}?ep=${episodeNumber ?? 6}&unlocked=1`,
            },
          },
          relationships: {
            store: {
              data: {
                type: "stores",
                id: String(storeId),
              },
            },
            variant: {
              data: {
                type: "variants",
                id: String(variantId),
              },
            },
          },
        },
      }),
    });

    if (!lsResponse.ok) {
      const errText = await lsResponse.text();
      return NextResponse.json(
        { error: "Checkout error", details: errText },
        { status: 502 }
      );
    }

    const lsData = await lsResponse.json();
    const checkoutUrl = lsData?.data?.attributes?.url;

    return NextResponse.json({ checkoutUrl });
  } catch (err) {
    return NextResponse.json(
      { error: "Checkout request failed", details: String(err) },
      { status: 500 }
    );
  }
}
