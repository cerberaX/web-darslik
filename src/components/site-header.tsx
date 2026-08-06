"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { copy, localeLabels, locales, ui, type Locale } from "@/i18n";

type Props = { locale: Locale };

const links = [
  ["services", 1],
  ["industries", 2],
  ["methodology", 3],
  ["blog", 4],
  ["trust-center", 5],
  ["contact", 6]
] as const;

export function SiteHeader({ locale }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const languagePath = (target: Locale) => {
    const rest = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "");
    return `/${target}${rest || ""}`;
  };
  const text = copy[locale];

  return (
    <header className="site-header">
      <div className="shell nav-wrap">
        <Link className="brand" href={`/${locale}`} aria-label="CERBERA home">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>CERBERA</span>
        </Link>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          <span className="sr-only">{ui[locale].menu}</span>
          <span aria-hidden="true">{open ? ui[locale].close : ui[locale].menu}</span>
        </button>
        <nav id="site-nav" className={open ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <Link href={`/${locale}`} onClick={() => setOpen(false)}>{text.nav[0]}</Link>
          {links.map(([path, label]) => (
            <Link key={path} href={`/${locale}/${path}`} onClick={() => setOpen(false)}>{text.nav[label]}</Link>
          ))}
          <label className="language-picker">
            <span className="sr-only">Language</span>
            <select value={locale} onChange={(event) => { window.location.href = languagePath(event.target.value as Locale); }}>
              {locales.map((item) => <option key={item} value={item}>{localeLabels[item]}</option>)}
            </select>
          </label>
          <Link className="button button-small" href={`/${locale}/appointment`} onClick={() => setOpen(false)}>{text.cta.consultation}</Link>
        </nav>
      </div>
    </header>
  );
}
