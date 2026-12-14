import api from "@/lib/api";

export async function preVoucherTransaction(payload) {
  if (!payload?.voucher_id || !payload?.code) {
    throw new Error("Missing required pre-transaction fields");
  }

  const { data } = await api.post(
    "/deals/pre-voucher-transaction",
    payload,
    { timeout: 8000 }
  );

  return data;
}
