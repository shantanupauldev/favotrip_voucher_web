import api from "@/lib/api";

export async function getHotelsForVoucherDeals(dealsId) {
  if (!dealsId) return [];

  const res = await api.get(`/hotels/getHotelsForVoucherDeals`, {
    params: { dealsId },
  });

  return res?.data?.data || [];
}
