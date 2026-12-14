"use client";
import { Elements } from "@stripe/react-stripe-js";
import { getStripePromise } from "@/utils/getStripe";

export default function StripeProvider({ children }) {
  const stripePromise = getStripePromise();

  return <Elements stripe={stripePromise}>{children}</Elements>;
}
