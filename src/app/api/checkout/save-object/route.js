import { NextResponse } from "next/server";
import { saveCheckoutObject } from "@/lib/checkoutSession";

export async function POST(req) {
  try {
    const { obj } = await req.json();

    if (!obj || typeof obj !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid object payload" },
        { status: 400 }
      );
    }

    await saveCheckoutObject(obj);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("CHECKOUT_SAVE_OBJECT_ERROR:", err);
    return NextResponse.json(
      { ok: false, error: err.message },
      { status: 500 }
    );
  }
}
