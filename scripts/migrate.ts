import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { getPool } from "../src/lib/db";

async function migrate() {
  const sql = await readFile(resolve(process.cwd(), "migrations/001_initial.sql"), "utf8");
  await getPool().query(sql);
  await getPool().end();
  console.log("Migration 001_initial applied.");
}

migrate().catch((error: unknown) => {
  console.error("Migration failed:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
