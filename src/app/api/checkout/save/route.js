import { saveCheckoutField } from "@/lib/checkoutSession";

export async function POST(req) {
  try {
    const { key, value } = await req.json();
    await saveCheckoutField(key, value);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("CHECKOUT_SAVE_ERROR:", err);
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
