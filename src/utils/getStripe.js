// utils/getStripe.js
import { loadStripe } from "@stripe/stripe-js";

let stripePromise = null;

/**
 * Lazily load Stripe with defensive checks.
 * Ensures we don't attempt to initialize with an undefined key.
 */
// Okay Now radis is on emv boommmmsss

export function getStripePromise() {
  if (stripePromise) return stripePromise;

  const pk = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

  if (!pk) {
    // Keep a sentinel Promise to avoid repeated failed loads in dev/runtime
    console.error(
      "[Stripe] NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is not defined. " +
        "Card payments will not work until this env var is set."
    );
    // Return a rejected promise that other code can detect
    stripePromise = Promise.resolve(null);
    return stripePromise;
  }

  stripePromise = loadStripe(pk);
  return stripePromise;
}
