import { CardElement } from "@stripe/react-stripe-js";
import toast from "react-hot-toast";

export async function handleStripePayment({
  stripe,
  elements,
  paymentMethod,
  clientSecret,
  billingDetails,
  redirectUrl,
  fallbackUrl,
}) {
  if (!stripe) throw new Error("Stripe not initialized");

  const handlers = {
    ideal: () =>
      stripe.confirmIdealPayment(clientSecret, {
        payment_method: {
          ideal: { bank: "ing" },
          billing_details: billingDetails,
        },
        return_url: redirectUrl,
      }),

    bancontact: () =>
      stripe.confirmBancontactPayment(clientSecret, {
        payment_method: { billing_details: billingDetails },
        return_url: redirectUrl,
      }),

    klarna: () =>
      stripe.confirmKlarnaPayment(clientSecret, {
        payment_method: { billing_details: billingDetails },
        return_url: redirectUrl,
      }),

    paypal: async () => {
      const res = await stripe.confirmPayPalPayment(clientSecret, {
        return_url: redirectUrl,
      });

      const go =
        res?.paymentIntent?.next_action?.redirect_to_url?.url || fallbackUrl;

      window.location.href = go;
      return null;
    },

    card: async () => {
      const cardElement = elements?.getElement(CardElement);
      if (!cardElement) throw new Error("Kaartveld kon niet worden geladen.");

      const { error, paymentIntent } = await stripe.confirmCardPayment(
        clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: billingDetails,
          },
          return_url: redirectUrl,
        }
      );

      if (error) {
        toast.error(error.message || "Betaling mislukt.");
        return null;
      }

      if (["succeeded", "processing"].includes(paymentIntent?.status)) {
        window.location.href = `${redirectUrl}?redirect_status=${paymentIntent.status}&payment_intent=${paymentIntent.id}`;
        return null;
      }

      toast.error(
        `Onverwachte betalingsstatus: ${paymentIntent?.status || "onbekend"}`
      );
      return null;
    },
  };

  const handler = handlers[paymentMethod];

  if (!handler) {
    throw new Error("Ongeldige betaalmethode.");
  }

  const result = await handler();

  if (result?.error) {
    toast.error(result.error.message);
  }

  return result;
}
