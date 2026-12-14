import api from "@/lib/api";

export async function createPaymentIntent(payload) {
  if (!payload?.amount || !payload?.paymentMethod) {
    throw new Error("Missing payment intent payload");
  }
  const { data } = await api.post(
    "/payments/create-intent",
    payload,
    { timeout: 10000 }
  );

  return data;
}
