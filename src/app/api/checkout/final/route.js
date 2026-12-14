import { getFinalData } from "@/lib/checkoutSession";

export async function GET() {
  try {
    const data = await getFinalData();
    return Response.json(data ?? {});
  } catch (err) {
    console.error("CHECKOUT_FINAL_ERROR:", err);
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
