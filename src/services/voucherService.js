import api from "@/lib/api";

export const VoucherService = {
  getAll: async () => {
    const response = await api.get("/deals/package-as-voucher");
    return response?.data?.data; 
  },
};
