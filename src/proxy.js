import { NextResponse } from "next/server";

/* -------------------------------
   Utilities
-------------------------------- */

function isPrivateIP(ip) {
  return (
    /^10\./.test(ip) ||
    /^192\.168\./.test(ip) ||
    /^172\.(1[6-9]|2\d|3[0-1])\./.test(ip)
  );
}

function parseUserAgent(ua = "") {
  const isMobile = /mobile|iphone|android/i.test(ua);
  const isTablet = /ipad|tablet/i.test(ua);

  let os = "unknown";
  let osVersion = "unknown";
  let browser = "unknown";
  let browserVersion = "unknown";
  let deviceModel = "unknown";
  let app = "web";

  // OS detection
  if (/android/i.test(ua)) {
    os = "android";
    osVersion = ua.match(/Android\s([\d.]+)/)?.[1] || "unknown";
    deviceModel =
      ua.match(/;\s([^;]+)\sBuild\//)?.[1]?.trim() || "unknown";
  } else if (/iphone/i.test(ua)) {
    os = "ios";
    osVersion = ua.match(/OS\s([\d_]+)/)?.[1]?.replace(/_/g, ".") || "unknown";
  } else if (/windows/i.test(ua)) {
    os = "windows";
  } else if (/mac os x/i.test(ua)) {
    os = "macos";
  }

  // Browser / App detection
  if (/musical_ly|bytedancewebview|tiktok/i.test(ua)) {
    app = "tiktok";
    browser = "in-app";
  } else if (/instagram/i.test(ua)) {
    app = "instagram";
    browser = "in-app";
  } else if (/fbav|facebook/i.test(ua)) {
    app = "facebook";
    browser = "in-app";
  } else if (/chrome/i.test(ua)) {
    browser = "chrome";
    browserVersion = ua.match(/Chrome\/([\d.]+)/)?.[1] || "unknown";
  } else if (/safari/i.test(ua)) {
    browser = "safari";
    browserVersion = ua.match(/Version\/([\d.]+)/)?.[1] || "unknown";
  }

  return {
    deviceType: isTablet ? "tablet" : isMobile ? "mobile" : "desktop",
    os,
    osVersion,
    browser,
    browserVersion,
    deviceModel,
    app,
  };
}

/* -------------------------------
   Middleware
-------------------------------- */

export function proxy(request) {
  const ua = request.headers.get("user-agent") || "";

  // IP extraction
  const forwardedFor = request.headers.get("x-forwarded-for");
  let ip =
    forwardedFor?.split(",")[0]?.trim() ||
    request.headers.get("x-vercel-forwarded-for") ||
    request.headers.get("cf-connecting-ip") ||
    request.ip ||
    "unknown";

  const ipType =
    ip !== "unknown" && isPrivateIP(ip) ? "proxy" : "public";

  if (ipType === "proxy") {
    ip = "masked-by-proxy";
  }

  // Parse user agent
  const deviceInfo = parseUserAgent(ua);

  // Campaign identifiers
  const url = new URL(request.url);
  const trafficInfo = {
    ttclid: url.searchParams.get("ttclid"),
    utm_source: url.searchParams.get("utm_source"),
    utm_medium: url.searchParams.get("utm_medium"),
    utm_campaign: url.searchParams.get("utm_campaign"),
  };

  // Attach headers for downstream APIs
  const requestHeaders = new Headers(request.headers);

  requestHeaders.set("x-client-ip", ip);
  requestHeaders.set("x-ip-type", ipType);
  requestHeaders.set("x-device-type", deviceInfo.deviceType);
  requestHeaders.set("x-os", deviceInfo.os);
  requestHeaders.set("x-os-version", deviceInfo.osVersion);
  requestHeaders.set("x-browser", deviceInfo.browser);
  requestHeaders.set("x-browser-version", deviceInfo.browserVersion);
  requestHeaders.set("x-device-model", deviceInfo.deviceModel);
  requestHeaders.set("x-app-source", deviceInfo.app);
  requestHeaders.set("x-traffic-source", trafficInfo.utm_source || "direct");
  requestHeaders.set("x-ttclid", trafficInfo.ttclid || "none");

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/api/:path*"],
};
