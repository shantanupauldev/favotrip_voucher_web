import { saveCheckoutObject } from "@/lib/checkoutSession";

export async function POST(req) {
  try {
    const payload = await req.json();
    await saveCheckoutObject(payload || {});
    return Response.json({ ok: true });
  } catch (err) {
    console.error("CHECKOUT_UPDATE_ERROR:", err);
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
