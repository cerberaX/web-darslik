import Link from "next/link";
import { copy, industries, localized, processSteps, serviceHref, ui, type Locale } from "@/i18n";
import { getPublishedPosts, getPublishedServices } from "@/lib/public-data";

export async function Home({ locale }: { locale: Locale }) {
  const text = copy[locale];
  const interfaceText = ui[locale];
  const [serviceRows, posts] = await Promise.all([getPublishedServices(), getPublishedPosts()]);
  return (
    <>
      <section className="hero">
        <div className="shell hero-grid">
          <div>
            <p className="eyebrow">{text.home.eyebrow}</p>
            <h1>{text.home.title}</h1>
            <p className="hero-lead">{text.home.lead}</p>
            <div className="button-row">
              <Link className="button" href={`/${locale}/appointment`}>{text.cta.consultation}</Link>
              <Link className="button button-secondary" href={`/${locale}/contact`}>{text.cta.proposal}</Link>
            </div>
          </div>
          <aside className="hero-panel">
            <p className="eyebrow">CERBERA / 01</p>
            <p>{locale === "uz" ? "Muhim narsani o'lchang. Ishonchni himoya qiling." : locale === "ru" ? "Измеряйте важное. Защищайте доверенное." : "Measure what matters. Protect what is trusted."}</p>
            <div className="signal-line" aria-hidden="true" />
            <small>{locale === "uz" ? "Baholash · Himoya · Ishonch" : locale === "ru" ? "Оценка · Защита · Уверенность" : "Assessment · Defense · Assurance"}</small>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="shell split-heading">
          <div><p className="eyebrow">01 / CERBERA</p><h2>{text.home.why}</h2></div>
          <p className="lead">{text.home.whyText}</p>
        </div>
        <div className="shell card-grid three">
          {text.home.benefits.map((benefit, index) => (
            <article className="metric-card" key={benefit}><span>0{index + 1}</span><h3>{benefit}</h3><p>{interfaceText.metricText}</p></article>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="shell section-heading">
          <div><p className="eyebrow">02 / SERVICES</p><h2>{interfaceText.servicesTitle}</h2></div>
          <Link href={`/${locale}/services`} className="text-link">{text.cta.learn} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="shell card-grid">
          {serviceRows.map((service, index) => (
            <article className="service-card" key={service.slug}>
              <span>0{index + 1}</span>
              <h3>{service.title[locale]}</h3>
              <p>{service.summary[locale]}</p>
              <Link href={serviceHref(locale, service.slug)}>{text.cta.learn} <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="shell section-heading">
          <div><p className="eyebrow">03 / INDUSTRIES</p><h2>{interfaceText.industriesTitle}</h2></div>
          <Link href={`/${locale}/industries`} className="text-link">{text.cta.learn} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="shell industry-list">
          {industries.map((industry, index) => <div key={localized(industry, locale)}><span>0{index + 1}</span>{localized(industry, locale)}</div>)}
        </div>
      </section>

      <section className="section section-alt">
        <div className="shell split-heading">
          <div><p className="eyebrow">04 / DELIVERY</p><h2>{text.home.process}</h2></div>
          <p className="lead">{interfaceText.processLead}</p>
        </div>
        <ol className="shell process-list">
          {processSteps.map((step, index) => <li key={localized(step, locale)}><span>{String(index + 1).padStart(2, "0")}</span>{localized(step, locale)}{index === 9 && <small>{interfaceText.optional}</small>}</li>)}
        </ol>
      </section>

      <section className="section">
        <div className="shell section-heading">
          <div><p className="eyebrow">05 / INTELLIGENCE</p><h2>{text.home.insight}</h2></div>
          <Link href={`/${locale}/blog`} className="text-link">{text.cta.learn} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="shell card-grid three">
          {posts.map((post) => <article className="article-card" key={post.slug}><p>{post.category}</p><h3>{post.title[locale]}</h3><p className="muted">{post.excerpt[locale]}</p></article>)}
        </div>
      </section>

      <section className="section cta-band">
        <div className="shell cta-content"><div><p className="eyebrow">06 / CONTACT</p><h2>{text.home.contact}</h2><p>{interfaceText.protectLead}</p></div><Link className="button" href={`/${locale}/contact`}>{text.cta.proposal}</Link></div>
      </section>
    </>
  );
}
