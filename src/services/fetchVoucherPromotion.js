import api from "@/lib/api";

export async function fetchVoucherPromotion(packageCode) {
  if (!packageCode) return null;

  const res = await api.post(`/deals/fetchVoucherPromotion`, {
    package_code: packageCode,
  });

  return res?.data?.data || null;
}
