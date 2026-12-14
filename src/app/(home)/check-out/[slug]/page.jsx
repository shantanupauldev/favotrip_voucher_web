import Checkout from "@/components/CheckOut/Checkout";

export const metadata = {
  title: "Checkout – Voltooi je boeking",
  description: "Rond de betaling en reservering veilig af.",
};

const Page = async ({ params }) => {
  const { slug } = await params;  
  const decodedSlug = decodeURIComponent(slug);
  return (
    <div className="bg-gray-50">
      <Checkout decoded={decodedSlug} />
    </div>
  );
};

export default Page;
