import Link from "next/link";
import { ui, type Locale } from "@/i18n";

export function SiteFooter({ locale }: { locale: Locale }) {
  const text = ui[locale];
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="brand"><span className="brand-mark" aria-hidden="true">C</span><span>CERBERA</span></p>
          <p className="muted">{text.footerTagline}</p>
        </div>
        <div>
          <h2>{text.footerNavigate}</h2>
          <Link href={`/${locale}/about`}>{locale === "uz" ? "Biz haqimizda" : locale === "ru" ? "О компании" : "About"}</Link>
          <Link href={`/${locale}/services`}>{locale === "uz" ? "Xizmatlar" : locale === "ru" ? "Услуги" : "Services"}</Link>
          <Link href={`/${locale}/downloads`}>{locale === "uz" ? "Yuklab olish markazi" : locale === "ru" ? "Центр загрузок" : "Download Center"}</Link>
          <Link href={`/${locale}/responsible-disclosure`}>{locale === "uz" ? "Mas'uliyatli oshkor qilish" : locale === "ru" ? "Ответственное раскрытие" : "Responsible Disclosure"}</Link>
        </div>
        <div>
          <h2>{text.footerContact}</h2>
          <a href="tel:+998710000000">+998 71 000 00 00</a>
          <a href="mailto:hello@cerbera.uz">hello@cerbera.uz</a>
          <p className="muted">{text.businessHours}<br />{locale === "uz" ? "Toshkent, O'zbekiston" : locale === "ru" ? "Ташкент, Узбекистан" : "Tashkent, Uzbekistan"}</p>
        </div>
        <div>
          <h2>{text.footerLegal}</h2>
          <Link href={`/${locale}/privacy`}>{locale === "uz" ? "Maxfiylik siyosati" : locale === "ru" ? "Политика конфиденциальности" : "Privacy Policy"}</Link>
          <Link href={`/${locale}/terms`}>{locale === "uz" ? "Foydalanish shartlari" : locale === "ru" ? "Условия использования" : "Terms of Service"}</Link>
          <a href="/.well-known/security.txt">security.txt</a>
        </div>
      </div>
      <div className="shell footer-bottom">© {new Date().getFullYear()} CERBERA. {text.rights}</div>
    </footer>
  );
}
