import api from "@/lib/api";

export async function subscribeToNewsletter(email) {
  try {
    const res = await api.post("/home/news_letter", { email });

    if (res?.data?.status === 200 || res?.status === 200) {
      return {
        success: true,
        message: res.data?.message || "Subscribed successfully!",
      };
    }
    return {
      success: false,
      message: res.data?.message || "Subscription failed.",
    };
  } catch (error) {
    console.error("Newsletter Service Error:", error);
    return {
      success: false,
      message: "Unable to connect. Please try again later.",
    };
  }
}
