"use client";
import { useEffect } from "react";

export default function CheckoutPageWrapper({ children }) {
  useEffect(() => {
    return () => {
      fetch("/api/checkout/clear", { method: "POST" });
    };
  }, []);

  return <>{children}</>;
}
