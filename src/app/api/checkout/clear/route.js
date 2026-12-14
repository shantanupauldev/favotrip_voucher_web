import { resetCheckoutForm } from "@/lib/checkoutSession";

export async function POST() {
  try {
    await resetCheckoutForm();

    return Response.json({ ok: true });
  } catch (err) {
    return Response.json(
      { ok: false, error: err.message },
      { status: 500 }
    );
  }
}
