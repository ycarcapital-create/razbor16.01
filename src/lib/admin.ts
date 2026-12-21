import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "bm_admin";

export function adminConfigured(): boolean {
  return (process.env.ADMIN_PASSWORD?.trim() ?? "") !== "";
}

export function adminCookieValue(token: string): string {
  return createHmac("sha256", token).update("business-minsk-admin").digest("hex");
}

export async function isAdmin(): Promise<boolean> {
  const token = process.env.ADMIN_PASSWORD?.trim() ?? "";
  if (!token) return false;
  const jar = await cookies();
  const value = jar.get(COOKIE)?.value ?? "";
  const expected = adminCookieValue(token);
  const a = Buffer.from(value);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function adminCookieName(): string {
  return COOKIE;
}
