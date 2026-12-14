import CryptoJS from "crypto-js";

export function getVisitorId() {
  if (typeof window === "undefined") return null;

  let id = localStorage.getItem("vid");

  if (!id) {
    const raw = [
      navigator.userAgent,
      screen.width,
      screen.height,
      Intl.DateTimeFormat().resolvedOptions().timeZone,
      Date.now(),
      Math.random(),
    ].join("|");

    id = CryptoJS.SHA256(raw).toString().slice(0, 32);
    localStorage.setItem("vid", id);
  }

  return id;
}

export function getSessionId() {
  if (typeof window === "undefined") return null;

  let sid = sessionStorage.getItem("sid");

  if (!sid) {
    const raw = Date.now() + "|" + Math.random();
    sid = CryptoJS.SHA256(raw).toString().slice(0, 24);
    sessionStorage.setItem("sid", sid);
  }

  return sid;
}
