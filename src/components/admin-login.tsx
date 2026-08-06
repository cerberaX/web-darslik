"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), password: form.get("password") })
    });
    setBusy(false);
    if (!response.ok) {
      setError("Unable to sign in with those credentials.");
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return (
    <form className="inquiry-form" onSubmit={submit}>
      <h1>Admin sign in</h1>
      <label>Email<input className="admin-input" name="email" autoComplete="username" type="email" required /></label>
      <label>Password<input className="admin-input" name="password" autoComplete="current-password" type="password" required /></label>
      <button className="admin-button" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      <p className="form-status error" role="alert">{error}</p>
    </form>
  );
}
