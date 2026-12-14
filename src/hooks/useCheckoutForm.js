"use client";

import { useEffect, useState } from "react";

export function useCheckoutForm() {
  const [formData, setFormData] = useState(null);

  // Load form on mount
  useEffect(() => {
    fetch("/api/checkout/get")
      .then((r) => r.json())
      .then((data) => setFormData(data));
  }, []);

  async function setFormValue(key, value) {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));

    // Persist to Redis
    await fetch("/api/checkout/save", {
      method: "POST",
      body: JSON.stringify({ key, value }),
    });
  }

  return { formData, setFormValue };
}
