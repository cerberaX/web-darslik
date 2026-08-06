"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { resourceLabels, resources, type ResourceName } from "@/lib/admin-resources";

type Props = {
  resource: ResourceName;
  records: Record<string, unknown>[];
  initial: Record<string, unknown>;
  csrfToken: string;
  allowCreate: boolean;
  allowUpdate: boolean;
  allowDelete: boolean;
};

const omittedFields = new Set(["id", "createdAt", "updatedAt", "failedAttempts", "lockedUntil", "lastLoginAt", "payload"]);

function editableRecord(record: Record<string, unknown>, resource: ResourceName) {
  if (resource === "messages") return { status: record.status };
  return Object.fromEntries(Object.entries(record).filter(([key]) => !omittedFields.has(key)));
}

function JsonEditor({
  label,
  value,
  onSave,
  action,
  disabled
}: {
  label: string;
  value: Record<string, unknown>;
  onSave: (value: Record<string, unknown>) => Promise<void>;
  action: string;
  disabled?: boolean;
}) {
  const [json, setJson] = useState(() => JSON.stringify(value, null, 2));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    try {
      const value = JSON.parse(json) as Record<string, unknown>;
      if (!value || Array.isArray(value) || typeof value !== "object") throw new Error("Enter a JSON object.");
      setBusy(true);
      setError("");
      await onSave(value);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Invalid JSON.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <label>{label}<textarea className="admin-textarea" value={json} onChange={(event) => setJson(event.target.value)} disabled={disabled} /></label>
      {!disabled && <button className="admin-button" disabled={busy}>{busy ? "Saving…" : action}</button>}
      {error && <p className="form-status error" role="alert">{error}</p>}
    </form>
  );
}

export function AdminConsole({ resource, records, initial, csrfToken, allowCreate, allowUpdate, allowDelete }: Props) {
  const router = useRouter();
  const [apiError, setApiError] = useState("");
  async function request(method: "POST" | "PATCH" | "DELETE", data: Record<string, unknown>, id?: string) {
    setApiError("");
    const response = await fetch(`/api/admin/${resource}`, {
      method,
      headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
      body: JSON.stringify({ id, data })
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      setApiError(typeof payload.error === "string" ? payload.error : "Request failed.");
      throw new Error(typeof payload.error === "string" ? payload.error : "Request failed.");
    }
    router.refresh();
  }

  return (
    <div className="admin-panel">
      <nav className="admin-nav" aria-label="Administration">
        {resources.map((item) => <Link key={item} href={`/admin/${item}`}>{resourceLabels[item]}</Link>)}
      </nav>
      <h1>{resourceLabels[resource]}</h1>
      <p>Records are validated on the server. Localized values require <code>uz</code>, <code>ru</code>, and <code>en</code> keys.</p>
      {apiError && <p className="form-status error" role="alert">{apiError}</p>}
      {allowCreate && <details><summary>Create record</summary><JsonEditor label="Record JSON" value={initial} action="Create" onSave={(data) => request("POST", data)} /></details>}
      <div className="admin-records">
        {records.length === 0 ? <p>No records yet.</p> : records.map((record) => (
          <details key={String(record.id)} className="admin-record">
            <summary>{String(record.slug ?? record.email ?? record.key ?? record.locale ?? record.path ?? record.id)} · {String(record.status ?? "")}</summary>
            {resource === "messages" && <pre>{JSON.stringify(record.payload, null, 2)}</pre>}
            <JsonEditor label="Record JSON" value={editableRecord(record, resource)} action="Save changes" disabled={!allowUpdate} onSave={(data) => request("PATCH", data, String(record.id))} />
            {allowDelete && <button className="admin-button danger" onClick={() => { if (window.confirm("Delete this record permanently?")) void request("DELETE", {}, String(record.id)); }}>Delete</button>}
          </details>
        ))}
      </div>
    </div>
  );
}

export function LogoutButton({ csrfToken }: { csrfToken: string }) {
  const router = useRouter();
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST", headers: { "X-CSRF-Token": csrfToken } });
    router.replace("/admin/login");
    router.refresh();
  }
  return <button className="admin-button danger" onClick={logout}>Sign out</button>;
}
