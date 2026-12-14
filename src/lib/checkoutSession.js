import { cookies } from "next/headers";
import crypto from "crypto";
import redis from "./redis";

export const COOKIE_NAME = "checkout_sid";

const DEFAULT_FORM_DATA = {
  firstName: "",
  lastName: "",
  email: "",
  termsAccepted: false,
};

export const TTL_SECONDS = 300;

// Get or create session ID
export async function getSessionId() {
  const cookieStore = await cookies();
  let sid = cookieStore.get(COOKIE_NAME)?.value;

  if (!sid) {
    sid = crypto.randomUUID();
    cookieStore.set(COOKIE_NAME, sid, {
      httpOnly: true,
      secure: true,
      path: "/",
      sameSite: "lax",
    });
  }

  return sid;
}

// Save single field
export async function saveCheckoutField(key, value) {
  const sid = await getSessionId();
  await redis.hset(`checkout:${sid}`, key, JSON.stringify(value));
  await redis.expire(`checkout:${sid}`, TTL_SECONDS);
}

// Save object (voucher + pax)
export async function saveCheckoutObject(obj = {}) {
  const sid = await getSessionId();
  const flat = {};

  for (const [k, v] of Object.entries(obj)) {
    flat[k] = JSON.stringify(v);
  }

  if (Object.keys(flat).length > 0) {
    await redis.hset(`checkout:${sid}`, flat);
    await redis.expire(`checkout:${sid}`, TTL_SECONDS);
  }
}

// Read saved checkout form
export async function getCheckoutForm() {
  const cookieStore = await cookies();
  const sid = cookieStore.get(COOKIE_NAME)?.value;

  if (!sid) return DEFAULT_FORM_DATA;

  const fields = await redis.hgetall(`checkout:${sid}`);
  if (!fields) return DEFAULT_FORM_DATA;

  const parsed = { ...DEFAULT_FORM_DATA };
  for (const key of Object.keys(DEFAULT_FORM_DATA)) {
    parsed[key] = fields[key] ? JSON.parse(fields[key]) : DEFAULT_FORM_DATA[key];
  }

  return parsed;
}

// Retrieve ALL saved data for finalization
export async function getFinalData() {
  const cookieStore = await cookies();
  const sid = cookieStore.get(COOKIE_NAME)?.value;
  if (!sid) return null;

  const fields = await redis.hgetall(`checkout:${sid}`);
  if (!fields || Object.keys(fields).length === 0) return null;

  const parsed = {};
  for (const [k, v] of Object.entries(fields)) {
    try {
      parsed[k] = JSON.parse(v);
    } catch {
      parsed[k] = v;
    }
  }
  return parsed;
}

// Clear session
export async function resetCheckoutForm() {
  const cookieStore = await cookies();
  const sid = cookieStore.get(COOKIE_NAME)?.value;

  if (sid) {
    await redis.del(`checkout:${sid}`);
    cookieStore.set(COOKIE_NAME, "", {
      expires: new Date(0),
      path: "/",
    });
  }
}
