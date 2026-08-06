import Link from "next/link";
import { isLocale } from "@/i18n";

export default async function LocalizedNotFound({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const text = isLocale(locale)
    ? locale === "uz"
      ? { title: "Sahifa topilmadi", lead: "Siz so'ragan sahifa mavjud emas yoki ko'chirilgan.", button: "Bosh sahifaga qaytish" }
      : locale === "ru"
        ? { title: "Страница не найдена", lead: "Запрошенная страница не существует или была перемещена.", button: "Вернуться на главную" }
        : { title: "Page not found", lead: "The page you requested does not exist or has moved.", button: "Return home" }
    : { title: "Page not found", lead: "The page you requested does not exist or has moved.", button: "Return home" };
  return (
    <section className="page-hero">
      <div className="shell">
        <p className="eyebrow">404</p>
        <h1>{text.title}</h1>
        <p className="hero-lead">{text.lead}</p>
        <Link className="button" href={`/${isLocale(locale) ? locale : "en"}`}>{text.button}</Link>
      </div>
    </section>
  );
}
