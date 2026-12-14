export async function saveCheckoutFrom(payload) {
  if (!payload?.voucher || !payload?.pax) {
    throw new Error("Invalid checkout session payload");
  }

  const res = await fetch("/api/checkout/save-object", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ obj: payload }),
  });

  if (!res.ok) {
    throw new Error("Failed to save checkout session");
  }

  return res.json();
}
