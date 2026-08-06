import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicPage } from "@/components/public-page";
import { getPage, isLocale, publicPaths, localized, type Locale, type PublicPath } from "@/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string[] }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || slug.length !== 1 || !publicPaths.includes(slug[0] as PublicPath)) return {};
  const page = getPage(slug[0] as PublicPath);
  const title = localized(page.title, locale);
  const description = localized(page.lead, locale);
  return { title, description, alternates: { canonical: `/${locale}/${slug[0]}`, languages: { uz: `/uz/${slug[0]}`, ru: `/ru/${slug[0]}`, en: `/en/${slug[0]}` } }, openGraph: { title, description } };
}

export default async function ContentPage({ params }: { params: Promise<{ locale: string; slug: string[] }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || slug.length !== 1 || !publicPaths.includes(slug[0] as PublicPath)) notFound();
  return <PublicPage locale={locale as Locale} path={slug[0] as PublicPath} />;
}
