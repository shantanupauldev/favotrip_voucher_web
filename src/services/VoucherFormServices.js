import api from "@/lib/api";

export async function fetchVoucherCode(voucherId) {
  if (!voucherId) {
    throw new Error("voucher_id is required");
  }

  const { data } = await api.post(
    "/deals/voucher-code",
    { voucher_id: voucherId },
    { timeout: 8000 }
  );
  return data;
}
