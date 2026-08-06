import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Home } from "@/components/home";
import { copy, isLocale, type Locale } from "@/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const title = `CERBERA | ${copy[locale].home.title}`;
  const description = copy[locale].home.lead;
  return {
    title,
    description,
    alternates: { canonical: `/${locale}`, languages: { uz: "/uz", ru: "/ru", en: "/en" } },
    openGraph: { title, description, locale },
    twitter: { card: "summary_large_image", title, description }
  };
}

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Home locale={locale as Locale} />;
}
