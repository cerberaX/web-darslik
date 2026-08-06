import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { getPool } from "../src/lib/db";

async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 16) {
    throw new Error("Set ADMIN_EMAIL and an ADMIN_PASSWORD of at least 16 characters.");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const result = await getPool().query(
    `INSERT INTO users (id, email, password_hash, display_name, role)
     VALUES ($1, $2, $3, $4, 'owner')
     ON CONFLICT (email) DO NOTHING
     RETURNING id`,
    [randomUUID(), email, passwordHash, "CERBERA Administrator"]
  );
  await getPool().end();
  console.log(result.rowCount ? "Bootstrap administrator created." : "Administrator already exists; no change made.");
}

seedAdmin().catch((error: unknown) => {
  console.error("Administrator bootstrap failed:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
