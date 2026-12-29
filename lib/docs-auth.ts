import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import type { ObjectId } from "mongodb";
import { getMongoDb } from "@/lib/mongodb";

export type AdminUserDoc = {
  _id: ObjectId;
  email: string;
  name: string;
  passwordHash: string;
  role: "admin";
  isActive: boolean;
};

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key) return false;
  const derived = scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, "hex");
  if (derived.length !== keyBuf.length) return false;
  return timingSafeEqual(derived, keyBuf);
}

export async function authenticateDocsAdmin(
  email: string,
  password: string
): Promise<{ id: string; email: string; name: string; role: "admin" } | null> {
  const db = await getMongoDb();
  const normalizedEmail = email.trim().toLowerCase();
  const admin = await db.collection<AdminUserDoc>("admins").findOne({
    email: normalizedEmail,
    isActive: true,
  });

  if (!admin) return null;
  if (!verifyPassword(password, admin.passwordHash)) return null;

  return {
    id: admin._id.toString(),
    email: admin.email,
    name: admin.name,
    role: "admin",
  };
}
