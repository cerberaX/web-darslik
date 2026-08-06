import { query } from "@/lib/db";
import type { Locale } from "@/i18n";

export type LocalizedContent = Record<Locale, string>;
type JsonRecord = Record<string, unknown>;

export type PublishedService = { slug: string; title: LocalizedContent; summary: LocalizedContent };
export type PublishedPost = { slug: string; title: LocalizedContent; excerpt: LocalizedContent; category: string };
export type PublishedPortfolio = { slug: string; title: LocalizedContent; summary: LocalizedContent; industry: string; outcome: LocalizedContent };
export type PublicDownload = { slug: string; title: LocalizedContent; description: LocalizedContent; filePath: string };

function localizedValue(value: unknown): LocalizedContent {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value) ||
    typeof (value as JsonRecord).uz !== "string" ||
    typeof (value as JsonRecord).ru !== "string" ||
    typeof (value as JsonRecord).en !== "string"
  ) {
    throw new Error("Invalid localized content in the database.");
  }
  return value as LocalizedContent;
}

export async function getPublishedServices(): Promise<PublishedService[]> {
  const result = await query<{ slug: string; title: unknown; summary: unknown }>(
    "SELECT slug, title, summary FROM services WHERE published = TRUE ORDER BY sort_order, created_at"
  );
  return result.rows.map((row) => ({ slug: row.slug, title: localizedValue(row.title), summary: localizedValue(row.summary) }));
}

export async function getPublishedPosts(): Promise<PublishedPost[]> {
  const result = await query<{ slug: string; title: unknown; excerpt: unknown; category: string }>(
    "SELECT slug, title, excerpt, category FROM posts WHERE published = TRUE ORDER BY published_at DESC NULLS LAST, created_at DESC LIMIT 6"
  );
  return result.rows.map((row) => ({ slug: row.slug, title: localizedValue(row.title), excerpt: localizedValue(row.excerpt), category: row.category }));
}

export async function getPublishedPortfolio(): Promise<PublishedPortfolio[]> {
  const result = await query<{ slug: string; title: unknown; summary: unknown; industry: string; outcome: unknown }>(
    "SELECT slug, title, summary, industry, outcome FROM portfolio_items WHERE published = TRUE ORDER BY created_at DESC LIMIT 12"
  );
  return result.rows.map((row) => ({ slug: row.slug, title: localizedValue(row.title), summary: localizedValue(row.summary), industry: row.industry, outcome: localizedValue(row.outcome) }));
}

export async function getPublicDownloads(): Promise<PublicDownload[]> {
  const result = await query<{ slug: string; title: unknown; description: unknown; file_path: string }>(
    "SELECT slug, title, description, file_path FROM download_assets WHERE enabled = TRUE ORDER BY slug"
  );
  return result.rows.map((row) => ({ slug: row.slug, title: localizedValue(row.title), description: localizedValue(row.description), filePath: row.file_path }));
}
