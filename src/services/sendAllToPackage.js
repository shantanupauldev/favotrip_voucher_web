import api from "@/lib/api";

export async function fetchVoucherBySlug(slug) {
  const { data } = await api.post(
    `/deals/voucher-as-slug`,
    { slug },
    { timeout: 8000 }
  );

  return data?.data;
}
