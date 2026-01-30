import { NextResponse } from "next/server";

/**
 * POST /api/razorpay/create-order
 * Creates a Razorpay order via REST API. Amount in INR (rupees).
 * Razorpay expects amount in paise: 1 INR = 100 paise.
 *
 * Body: { amount: number (INR), receipt?: string, campaignId?: string, campaignTitle?: string }
 */
export const dynamic = "force-dynamic";

export async function POST(request) {
  try {
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID?.trim();
    const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "Razorpay credentials not configured. Add NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env.local and restart the dev server." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const amountINR = Number(body.amount);
    const receipt = (body.receipt || `rcpt_${Date.now()}`).slice(0, 40);
    const campaignId = String(body.campaignId || "").slice(0, 256);
    const campaignTitle = String(body.campaignTitle || "Donation").slice(0, 256);

    if (!amountINR || amountINR < 1) {
      return NextResponse.json(
        { error: "Amount must be at least ₹1" },
        { status: 400 }
      );
    }

    const amountPaise = Math.round(amountINR * 100);

    const orderPayload = {
      amount: amountPaise,
      currency: "INR",
      receipt,
    };
    if (campaignId || campaignTitle) {
      orderPayload.notes = {};
      if (campaignId) orderPayload.notes.campaignId = campaignId;
      if (campaignTitle) orderPayload.notes.campaignTitle = campaignTitle;
    }

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const razorpayRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${auth}`,
      },
      body: JSON.stringify(orderPayload),
    });

    const data = await razorpayRes.json();

    if (!razorpayRes.ok) {
      let msg = data?.error?.description || data?.error?.reason || "Razorpay request failed";
      if (razorpayRes.status === 401) {
        msg =
          "Invalid Razorpay credentials (401). Check RAZORPAY_KEY_SECRET in .env.local. " +
          "Use Test mode keys from Razorpay Dashboard → Account & Settings → API Keys. " +
          "If you regenerated the secret, use the new one and restart the dev server.";
      }
      return NextResponse.json(
        { error: msg },
        { status: razorpayRes.status >= 400 && razorpayRes.status < 500 ? razorpayRes.status : 500 }
      );
    }

    return NextResponse.json({
      orderId: data.id,
      amount: data.amount,
      currency: data.currency || "INR",
    });
  } catch (err) {
    console.error("Razorpay create-order error:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to create order" },
      { status: 500 }
    );
  }
}
