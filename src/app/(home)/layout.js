import Navbar from "@/components/Constant/Navbar";
import StripeProvider from "@/components/StripeProvider";

export default function HomeLayout({ children }) {
  return (
    <>
      <Navbar />
      <StripeProvider>{children}</StripeProvider>

    </>
  );
}
