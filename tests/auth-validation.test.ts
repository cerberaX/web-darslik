import assert from "node:assert/strict";
import test from "node:test";
import { loginInput } from "../src/lib/auth";

test("admin login validation normalizes email and rejects malformed credentials", () => {
  const valid = loginInput.safeParse({ email: " ADMIN@CERBERA.UZ ", password: "correct horse battery staple" });
  assert.equal(valid.success, true);
  if (valid.success) assert.equal(valid.data.email, "admin@cerbera.uz");

  assert.equal(loginInput.safeParse({ email: "not-an-email", password: "x" }).success, false);
  assert.equal(loginInput.safeParse({ email: "admin@cerbera.uz", password: "x".repeat(257) }).success, false);
});
