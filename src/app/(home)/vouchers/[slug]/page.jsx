import Voucher from "@/components/Voucher/Voucher";
export const metadata = {
  title: "Voucher Details",
  description: "Bekijk de details van onze exclusieve voucher aanbiedingen.",
};

export default async function Page({ params }) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  return <Voucher slug={decodeURIComponent(decoded)} />;
}
