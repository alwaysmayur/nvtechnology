import fs from "node:fs";
import path from "node:path";
import { randomBytes, scryptSync } from "node:crypto";
import { MongoClient } from "mongodb";

function loadDotEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

async function main() {
  loadDotEnv();

  const uri = process.env.MONGODB_URI;
  const email = (process.argv[2] || process.env.DOCS_ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.argv[3] || process.env.DOCS_ADMIN_PASSWORD || "";
  const name = process.argv[4] || process.env.DOCS_ADMIN_NAME || "NV Technolabs Admin";

  if (!uri) {
    console.error("Missing MONGODB_URI in .env");
    process.exit(1);
  }
  if (!email || !password) {
    console.error("Usage: node scripts/seed-admin.mjs <email> <password> [name]");
    console.error("Or set DOCS_ADMIN_EMAIL and DOCS_ADMIN_PASSWORD in .env");
    process.exit(1);
  }

  const client = new MongoClient(uri);
  await client.connect();

  try {
    const dbName = process.env.MONGODB_DB_NAME || "nvtechnolabs";
    const db = client.db(dbName);
    const admins = db.collection("admins");
    await admins.createIndex({ email: 1 }, { unique: true });

    const now = new Date();
    await admins.updateOne(
      { email },
      {
        $set: {
          email,
          name,
          passwordHash: hashPassword(password),
          role: "admin",
          isActive: true,
          updatedAt: now,
        },
        $setOnInsert: {
          createdAt: now,
        },
      },
      { upsert: true }
    );

    console.log(`Admin account ready in MongoDB (${dbName}.admins): ${email}`);
  } finally {
    await client.close();
  }
}

main().catch((err) => {
  console.error("Failed to seed admin:", err);
  process.exit(1);
});
