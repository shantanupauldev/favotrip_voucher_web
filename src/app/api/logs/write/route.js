import { logVoucher } from "@/lib/logger/voucherLogger";

export async function POST(req) {
  try {
    const body = await req.json();
    const headers = req.headers;

    logVoucher({
      message: body.message,
      data: {
        ...body.data,

        // Network
        ip: headers.get("x-client-ip") || "unknown",
        ipType: headers.get("x-ip-type") || "unknown",

        // Device
        deviceType: headers.get("x-device-type") || "unknown",
        os: headers.get("x-os") || "unknown",
        osVersion: headers.get("x-os-version") || "unknown",
        browser: headers.get("x-browser") || "unknown",
        browserVersion: headers.get("x-browser-version") || "unknown",
        deviceModel: headers.get("x-device-model") || "unknown",
        appSource: headers.get("x-app-source") || "web",

        // Marketing
        trafficSource: headers.get("x-traffic-source") || "direct",
        ttclid: headers.get("x-ttclid") || null,
      },
    });

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Log API error:", err);
    return Response.json({ ok: false }, { status: 500 });
  }
}
