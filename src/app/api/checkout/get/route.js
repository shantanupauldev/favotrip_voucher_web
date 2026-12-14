import { getCheckoutForm } from "@/lib/checkoutSession";

export async function GET() {
  try {
    const data = await getCheckoutForm();
    return Response.json(data);
  } catch (err) {
    console.error("CHECKOUT_GET_ERROR:", err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}
