import { randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { decryptJson } from "@/lib/crypto";
import { query } from "@/lib/db";
import { resources, type ResourceName } from "@/lib/admin-resources";

export { resourceLabels, resources, type ResourceName } from "@/lib/admin-resources";

const localizedText = z.object({
  uz: z.string().trim().min(1).max(12_000),
  ru: z.string().trim().min(1).max(12_000),
  en: z.string().trim().min(1).max(12_000)
}).strict();
const slug = z.string().trim().regex(/^[a-z0-9-]{2,100}$/);
const bool = z.boolean();

const schemas = {
  services: z.object({ slug, title: localizedText, summary: localizedText, body: localizedText, published: bool, sortOrder: z.number().int().min(0).max(10_000) }).strict(),
  blog: z.object({ slug, title: localizedText, excerpt: localizedText, content: localizedText, category: z.enum(["Threat intelligence", "Compliance", "Security operations", "Leadership"]), published: bool, publishedAt: z.string().datetime({ offset: true }).nullable() }).strict(),
  portfolio: z.object({ slug, title: localizedText, summary: localizedText, industry: z.string().trim().min(2).max(120), outcome: localizedText, published: bool }).strict(),
  languages: z.object({ locale: z.enum(["uz", "ru", "en"]), label: z.string().trim().min(2).max(32), enabled: bool }).strict(),
  messages: z.object({ status: z.enum(["new", "in-progress", "closed"]) }).strict(),
  downloads: z.object({ slug, title: localizedText, description: localizedText, filePath: z.enum(["/downloads/sample-security-report.txt", "/downloads/service-catalog.txt", "/downloads/nda-template.txt", "/downloads/contract-template.txt"]), enabled: bool }).strict(),
  users: z.object({ email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()), displayName: z.string().trim().min(2).max(100), role: z.enum(["owner", "editor", "analyst"]), active: bool, password: z.string().min(16).max(256).optional() }).strict(),
  settings: z.object({ key: z.string().trim().regex(/^[a-z0-9_.-]{2,100}$/), value: z.unknown().refine((value) => value !== undefined, "A value is required.") }).strict(),
  seo: z.object({ path: z.string().trim().regex(/^\/[a-z0-9/-]*$/), title: localizedText, description: localizedText, noindex: bool }).strict()
} as const;

export function isResource(value: string): value is ResourceName {
  return resources.includes(value as ResourceName);
}

export function resourcePermission(resource: ResourceName) {
  if (resource === "users") return "manage-users" as const;
  if (resource === "settings" || resource === "seo") return "manage-settings" as const;
  return "update" as const;
}

export function createPermission(resource: ResourceName) {
  if (resource === "messages") return null;
  if (resource === "users") return "manage-users" as const;
  if (resource === "settings" || resource === "seo") return "manage-settings" as const;
  return "create" as const;
}

export function deletePermission(resource: ResourceName) {
  if (resource === "users") return "manage-users" as const;
  if (resource === "settings" || resource === "seo") return "manage-settings" as const;
  return "delete" as const;
}

type Row = Record<string, unknown>;

export async function listRecords(resource: ResourceName): Promise<Row[]> {
  switch (resource) {
    case "services": return (await query<Row>("SELECT id, slug, title, summary, body, published, sort_order AS \"sortOrder\", created_at AS \"createdAt\", updated_at AS \"updatedAt\" FROM services ORDER BY sort_order, created_at DESC LIMIT 100")).rows;
    case "blog": return (await query<Row>("SELECT id, slug, title, excerpt, content, category, published, published_at AS \"publishedAt\", created_at AS \"createdAt\", updated_at AS \"updatedAt\" FROM posts ORDER BY created_at DESC LIMIT 100")).rows;
    case "portfolio": return (await query<Row>("SELECT id, slug, title, summary, industry, outcome, published, created_at AS \"createdAt\", updated_at AS \"updatedAt\" FROM portfolio_items ORDER BY created_at DESC LIMIT 100")).rows;
    case "languages": return (await query<Row>("SELECT locale AS id, locale, label, enabled, updated_at AS \"updatedAt\" FROM locale_settings ORDER BY locale")).rows;
    case "downloads": return (await query<Row>("SELECT id, slug, title, description, file_path AS \"filePath\", enabled, updated_at AS \"updatedAt\" FROM download_assets ORDER BY slug")).rows;
    case "users": return (await query<Row>("SELECT id, email, display_name AS \"displayName\", role, active, failed_attempts AS \"failedAttempts\", locked_until AS \"lockedUntil\", last_login_at AS \"lastLoginAt\", created_at AS \"createdAt\" FROM users ORDER BY created_at DESC LIMIT 100")).rows;
    case "settings": return (await query<Row>("SELECT key AS id, key, value, updated_at AS \"updatedAt\" FROM site_settings ORDER BY key LIMIT 100")).rows;
    case "seo": return (await query<Row>("SELECT id, path, title, description, noindex, updated_at AS \"updatedAt\" FROM seo_entries ORDER BY path LIMIT 100")).rows;
    case "messages": {
      const rows = (await query<{ id: string; kind: string; status: string; encrypted_payload: string; created_at: Date; updated_at: Date }>(
        "SELECT id, kind, status, encrypted_payload, created_at, updated_at FROM contact_messages ORDER BY created_at DESC LIMIT 100"
      )).rows;
      return rows.map((row) => ({
        id: row.id,
        kind: row.kind,
        status: row.status,
        payload: decryptJson<Record<string, unknown>>(row.encrypted_payload),
        createdAt: row.created_at,
        updatedAt: row.updated_at
      }));
    }
  }
}

export async function createRecord(resource: ResourceName, rawData: unknown) {
  if (resource === "messages") throw new Error("Messages cannot be created from the administrative console.");
  const id = randomUUID();
  switch (resource) {
    case "services": {
      const data = schemas.services.parse(rawData);
      await query("INSERT INTO services (id, slug, title, summary, body, published, sort_order) VALUES ($1, $2, $3::jsonb, $4::jsonb, $5::jsonb, $6, $7)", [id, data.slug, JSON.stringify(data.title), JSON.stringify(data.summary), JSON.stringify(data.body), data.published, data.sortOrder]);
      return id;
    }
    case "blog": {
      const data = schemas.blog.parse(rawData);
      await query("INSERT INTO posts (id, slug, title, excerpt, content, category, published, published_at) VALUES ($1, $2, $3::jsonb, $4::jsonb, $5::jsonb, $6, $7, $8)", [id, data.slug, JSON.stringify(data.title), JSON.stringify(data.excerpt), JSON.stringify(data.content), data.category, data.published, data.publishedAt]);
      return id;
    }
    case "portfolio": {
      const data = schemas.portfolio.parse(rawData);
      await query("INSERT INTO portfolio_items (id, slug, title, summary, industry, outcome, published) VALUES ($1, $2, $3::jsonb, $4::jsonb, $5, $6::jsonb, $7)", [id, data.slug, JSON.stringify(data.title), JSON.stringify(data.summary), data.industry, JSON.stringify(data.outcome), data.published]);
      return id;
    }
    case "languages": {
      const data = schemas.languages.parse(rawData);
      await query("INSERT INTO locale_settings (locale, label, enabled) VALUES ($1, $2, $3)", [data.locale, data.label, data.enabled]);
      return data.locale;
    }
    case "downloads": {
      const data = schemas.downloads.parse(rawData);
      await query("INSERT INTO download_assets (id, slug, title, description, file_path, enabled) VALUES ($1, $2, $3::jsonb, $4::jsonb, $5, $6)", [id, data.slug, JSON.stringify(data.title), JSON.stringify(data.description), data.filePath, data.enabled]);
      return id;
    }
    case "users": {
      const data = schemas.users.parse(rawData);
      if (!data.password) throw new Error("A password is required for a new user.");
      await query("INSERT INTO users (id, email, password_hash, display_name, role, active) VALUES ($1, $2, $3, $4, $5, $6)", [id, data.email, await bcrypt.hash(data.password, 12), data.displayName, data.role, data.active]);
      return id;
    }
    case "settings": {
      const data = schemas.settings.parse(rawData);
      await query("INSERT INTO site_settings (key, value) VALUES ($1, $2::jsonb)", [data.key, JSON.stringify(data.value)]);
      return data.key;
    }
    case "seo": {
      const data = schemas.seo.parse(rawData);
      await query("INSERT INTO seo_entries (id, path, title, description, noindex) VALUES ($1, $2, $3::jsonb, $4::jsonb, $5)", [id, data.path, JSON.stringify(data.title), JSON.stringify(data.description), data.noindex]);
      return id;
    }
  }
}

export async function updateRecord(resource: ResourceName, id: string, rawData: unknown, actorId: string) {
  switch (resource) {
    case "services": {
      const data = schemas.services.parse(rawData);
      await query("UPDATE services SET slug = $1, title = $2::jsonb, summary = $3::jsonb, body = $4::jsonb, published = $5, sort_order = $6, updated_at = NOW() WHERE id = $7", [data.slug, JSON.stringify(data.title), JSON.stringify(data.summary), JSON.stringify(data.body), data.published, data.sortOrder, id]);
      break;
    }
    case "blog": {
      const data = schemas.blog.parse(rawData);
      await query("UPDATE posts SET slug = $1, title = $2::jsonb, excerpt = $3::jsonb, content = $4::jsonb, category = $5, published = $6, published_at = $7, updated_at = NOW() WHERE id = $8", [data.slug, JSON.stringify(data.title), JSON.stringify(data.excerpt), JSON.stringify(data.content), data.category, data.published, data.publishedAt, id]);
      break;
    }
    case "portfolio": {
      const data = schemas.portfolio.parse(rawData);
      await query("UPDATE portfolio_items SET slug = $1, title = $2::jsonb, summary = $3::jsonb, industry = $4, outcome = $5::jsonb, published = $6, updated_at = NOW() WHERE id = $7", [data.slug, JSON.stringify(data.title), JSON.stringify(data.summary), data.industry, JSON.stringify(data.outcome), data.published, id]);
      break;
    }
    case "languages": {
      const data = schemas.languages.parse(rawData);
      await query("UPDATE locale_settings SET label = $1, enabled = $2, updated_at = NOW() WHERE locale = $3", [data.label, data.enabled, id]);
      break;
    }
    case "messages": {
      const data = schemas.messages.parse(rawData);
      await query("UPDATE contact_messages SET status = $1, updated_at = NOW() WHERE id = $2", [data.status, id]);
      break;
    }
    case "downloads": {
      const data = schemas.downloads.parse(rawData);
      await query("UPDATE download_assets SET slug = $1, title = $2::jsonb, description = $3::jsonb, file_path = $4, enabled = $5, updated_at = NOW() WHERE id = $6", [data.slug, JSON.stringify(data.title), JSON.stringify(data.description), data.filePath, data.enabled, id]);
      break;
    }
    case "users": {
      const data = schemas.users.parse(rawData);
      if (id === actorId && (!data.active || data.role !== "owner")) throw new Error("You cannot remove your own owner access.");
      await protectLastOwner(id, data.role, data.active);
      await query("UPDATE users SET email = $1, display_name = $2, role = $3, active = $4, password_hash = COALESCE($5, password_hash), updated_at = NOW() WHERE id = $6", [data.email, data.displayName, data.role, data.active, data.password ? await bcrypt.hash(data.password, 12) : null, id]);
      break;
      }
    case "settings": {
      const data = schemas.settings.parse(rawData);
      if (id !== data.key) throw new Error("Setting keys cannot be renamed.");
      await query("UPDATE site_settings SET value = $1::jsonb, updated_at = NOW() WHERE key = $2", [JSON.stringify(data.value), id]);
      break;
    }
    case "seo": {
      const data = schemas.seo.parse(rawData);
      await query("UPDATE seo_entries SET path = $1, title = $2::jsonb, description = $3::jsonb, noindex = $4, updated_at = NOW() WHERE id = $5", [data.path, JSON.stringify(data.title), JSON.stringify(data.description), data.noindex, id]);
      break;
    }
  }
}

async function protectLastOwner(id: string, nextRole: string, nextActive: boolean) {
  const target = await query<{ role: string; active: boolean }>("SELECT role, active FROM users WHERE id = $1", [id]);
  if (target.rows[0]?.role === "owner" && target.rows[0].active && (nextRole !== "owner" || !nextActive)) {
    const owners = await query<{ count: string }>("SELECT COUNT(*)::text AS count FROM users WHERE role = 'owner' AND active = TRUE");
    if (Number(owners.rows[0]?.count) < 2) throw new Error("At least one active owner is required.");
  }
}

export async function deleteRecord(resource: ResourceName, id: string, actorId: string) {
  if (resource === "users") {
    if (id === actorId) throw new Error("You cannot delete your own account.");
    await protectLastOwner(id, "deleted", false);
  }
  const statements: Record<ResourceName, string> = {
    services: "DELETE FROM services WHERE id = $1",
    blog: "DELETE FROM posts WHERE id = $1",
    portfolio: "DELETE FROM portfolio_items WHERE id = $1",
    languages: "DELETE FROM locale_settings WHERE locale = $1",
    messages: "DELETE FROM contact_messages WHERE id = $1",
    downloads: "DELETE FROM download_assets WHERE id = $1",
    users: "DELETE FROM users WHERE id = $1",
    settings: "DELETE FROM site_settings WHERE key = $1",
    seo: "DELETE FROM seo_entries WHERE id = $1"
  };
  await query(statements[resource], [id]);
}

export function initialRecord(resource: ResourceName): Record<string, unknown> {
  const tr = { uz: "", ru: "", en: "" };
  switch (resource) {
    case "services": return { slug: "new-service", title: tr, summary: tr, body: tr, published: false, sortOrder: 0 };
    case "blog": return { slug: "new-article", title: tr, excerpt: tr, content: tr, category: "Threat intelligence", published: false, publishedAt: null };
    case "portfolio": return { slug: "new-case", title: tr, summary: tr, industry: "Financial services", outcome: tr, published: false };
    case "languages": return { locale: "en", label: "English", enabled: true };
    case "downloads": return { slug: "new-download", title: tr, description: tr, filePath: "/downloads/service-catalog.txt", enabled: true };
    case "users": return { email: "", displayName: "", role: "editor", active: true, password: "" };
    case "settings": return { key: "site.example", value: {} };
    case "seo": return { path: "/en/example", title: tr, description: tr, noindex: false };
    case "messages": return { status: "new" };
  }
}
