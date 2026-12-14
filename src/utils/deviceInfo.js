// export const getDeviceInfo = () => {
//   if (typeof window === "undefined") return {};

//   const ua = navigator.userAgent;
//   const uaLower = ua.toLowerCase();
//   const platform = navigator.platform?.toLowerCase() || "";

//   let os = "unknown";
//   let deviceType = "desktop";
//   let browser = "unknown";

//   /* ---------------- OS + DEVICE ---------------- */
//   if (/android/.test(uaLower)) {
//     os = "android";
//     deviceType = "mobile";
//   } else if (/iphone|ipod/.test(uaLower)) {
//     os = "ios";
//     deviceType = "mobile";
//   } else if (
//     /ipad/.test(uaLower) ||
//     (platform === "macintel" && navigator.maxTouchPoints > 1)
//   ) {
//     os = "ios";
//     deviceType = "tablet";
//   } else if (/win/.test(platform)) {
//     os = "windows";
//   } else if (/mac/.test(platform)) {
//     os = "macos";
//   } else if (/linux/.test(platform)) {
//     os = "linux";
//   }

//   /* ---------------- BROWSER ---------------- */
//   if (/edg\//i.test(ua)) {
//     browser = "edge";
//   } else if (/opr\//i.test(ua)) {
//     browser = "opera";
//   } else if (/brave\//i.test(ua)) {
//     browser = "brave";
//   } else if (/chrome|crios/i.test(ua)) {
//     browser = "chrome";
//   } else if (/safari/i.test(ua) && !/chrome|crios|edg|opr/i.test(ua)) {
//     browser = "safari";
//   } else if (/firefox/i.test(ua)) {
//     browser = "firefox";
//   } else {
//     browser = "others";
//   }

//   return {
//     os,
//     deviceType,
//     browser,
//     userAgent: ua,
//   };
// };


export const getDeviceInfo = async () => {
  if (typeof window === "undefined") return {};

  const ua = navigator.userAgent;
  const uaLower = ua.toLowerCase();
  const platform = navigator.platform?.toLowerCase() || "";

  let os = "unknown";
  let deviceType = "desktop";
  let browser = "others";

  /* ---------- OS + DEVICE ---------- */
  switch (true) {
    case /android/.test(uaLower):
      os = "android";
      deviceType = "mobile";
      break;

    case /iphone|ipod/.test(uaLower):
      os = "ios";
      deviceType = "mobile";
      break;

    case /ipad/.test(uaLower) ||
      (platform === "macintel" && navigator.maxTouchPoints > 1):
      os = "ios";
      deviceType = "tablet";
      break;

    case /win/.test(platform):
      os = "windows";
      break;

    case /mac/.test(platform):
      os = "macos";
      break;

    case /linux/.test(platform):
      os = "linux";
      break;
  }

  /* ---------- BROWSER ---------- */

  // 🔴 MUST BE FIRST
  if (navigator.brave && typeof navigator.brave.isBrave === "function") {
    try {
      const isBrave = await navigator.brave.isBrave();
      if (isBrave) {
        browser = "brave";
        return { os, deviceType, browser, userAgent: ua };
      }
    } catch (e) {
      // ignore
    }
  }

  switch (true) {
    case /edg\//i.test(ua):
      browser = "edge";
      break;

    case /opr\//i.test(ua):
      browser = "opera";
      break;

    case /firefox/i.test(ua):
      browser = "firefox";
      break;

    case /chrome|crios/i.test(ua):
      browser = "chrome";
      break;

    case /safari/i.test(ua):
      browser = "safari";
      break;
  }

  return {
    os,
    deviceType,
    browser,
    userAgent: ua,
  };
};
