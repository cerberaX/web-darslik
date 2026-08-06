import Link from "next/link";
import { getPage, localized, serviceHref, ui, type Locale, type PublicPath } from "@/i18n";
import { InquiryForm } from "@/components/inquiry-form";
import { getPublicDownloads, getPublishedPortfolio, getPublishedPosts, getPublishedServices } from "@/lib/public-data";

export async function PublicPage({ locale, path }: { locale: Locale; path: PublicPath }) {
  const page = getPage(path);
  const interfaceText = ui[locale];
  const [serviceRows, posts, portfolio, downloads] = await Promise.all([
    path === "services" ? getPublishedServices() : Promise.resolve([]),
    path === "blog" ? getPublishedPosts() : Promise.resolve([]),
    path === "portfolio" ? getPublishedPortfolio() : Promise.resolve([]),
    path === "downloads" ? getPublicDownloads() : Promise.resolve([])
  ]);
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="eyebrow">CERBERA / {path.toUpperCase()}</p>
          <h1>{localized(page.title, locale)}</h1>
          <p className="hero-lead">{localized(page.lead, locale)}</p>
        </div>
      </section>
      <section className="section">
        <div className="shell reading">
          {page.sections.map((section) => <article key={localized(section.heading, locale)}><h2>{localized(section.heading, locale)}</h2><p>{localized(section.text, locale)}</p></article>)}
        </div>
      </section>
      {path === "services" && <section className="section section-alt"><div className="shell card-grid">{serviceRows.map((service) => <article className="service-card" id={service.slug} key={service.slug}><h3>{service.title[locale]}</h3><p>{service.summary[locale]}</p><Link href={serviceHref(locale, service.slug)}>{locale === "uz" ? "Batafsil" : locale === "ru" ? "Подробнее" : "Learn more"} <span aria-hidden="true">→</span></Link></article>)}</div></section>}
      {path === "blog" && <section className="section section-alt"><div className="shell card-grid three">{posts.map((post) => <article className="article-card" key={post.slug}><p>{post.category}</p><h2>{post.title[locale]}</h2><p>{post.excerpt[locale]}</p></article>)}</div></section>}
      {path === "portfolio" && <section className="section section-alt"><div className="shell card-grid three">{portfolio.map((item) => <article className="article-card" key={item.slug}><p>{item.industry}</p><h2>{item.title[locale]}</h2><p>{item.summary[locale]}</p><p>{item.outcome[locale]}</p></article>)}</div></section>}
      {path === "case-studies" && <section className="section section-alt"><div className="shell reading"><article><h2>{interfaceText.caseTitle}</h2><p>{interfaceText.caseText}</p></article></div></section>}
      {path === "downloads" && <section className="section section-alt"><div className="shell download-list">{downloads.map((item) => <a key={item.slug} href={item.filePath} download><span><strong>{item.title[locale]}</strong><br /><small>{item.description[locale]}</small></span><span aria-hidden="true">{interfaceText.download} ↓</span></a>)}</div></section>}
      {(path === "contact" || path === "appointment") && <section className="section section-alt"><div className="shell form-shell"><InquiryForm locale={locale} kind={path === "contact" ? "contact" : "appointment"} /></div></section>}
      {path === "contact" && <section className="section"><div className="shell reading"><article><h2>{locale === "uz" ? "Shahar xaritasi" : locale === "ru" ? "Карта города" : "City map"}</h2><p><a href="https://www.openstreetmap.org/?mlat=41.2995&mlon=69.2401#map=13/41.2995/69.2401" target="_blank" rel="noopener noreferrer">{locale === "uz" ? "Toshkent xaritasini ochish" : locale === "ru" ? "Открыть карту Ташкента" : "Open Tashkent map"}</a></p></article></div></section>}
      {path !== "contact" && path !== "appointment" && <section className="section cta-band"><div className="shell cta-content"><div><p className="eyebrow">{interfaceText.nextStep}</p><h2>{interfaceText.protectTitle}</h2></div><Link className="button" href={`/${locale}/appointment`}>{locale === "uz" ? "Konsultatsiyani bron qilish" : locale === "ru" ? "Запланировать консультацию" : "Book consultation"}</Link></div></section>}
    </>
  );
}
