"use client";

import { FormEvent, useState } from "react";
import type { Locale } from "@/i18n";

const labels: Record<Locale, { submit: string; success: string; error: string; name: string; company: string; email: string; phone: string; message: string; date: string }> = {
  en: { submit: "Send securely", success: "Thank you. Your request was received.", error: "We could not send your request. Please try again or email hello@cerbera.uz.", name: "Full name", company: "Organization", email: "Work email", phone: "Phone (optional)", message: "How can we help?", date: "Preferred date and time" },
  ru: { submit: "Отправить безопасно", success: "Спасибо. Ваш запрос получен.", error: "Не удалось отправить запрос. Попробуйте снова или напишите на hello@cerbera.uz.", name: "Полное имя", company: "Организация", email: "Рабочая почта", phone: "Телефон (необязательно)", message: "Чем мы можем помочь?", date: "Предпочтительные дата и время" },
  uz: { submit: "Xavfsiz yuborish", success: "Rahmat. So'rovingiz qabul qilindi.", error: "So'rov yuborilmadi. Qayta urinib ko'ring yoki hello@cerbera.uz ga yozing.", name: "To'liq ism", company: "Tashkilot", email: "Ishchi elektron pochta", phone: "Telefon (ixtiyoriy)", message: "Qanday yordam bera olamiz?", date: "Qulay sana va vaqt" }
};

export function InquiryForm({ locale, kind }: { locale: Locale; kind: "contact" | "appointment" }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const text = labels[locale];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = new FormData(event.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, kind, locale })
      });
      if (!response.ok) throw new Error("Request failed");
      event.currentTarget.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="inquiry-form" onSubmit={submit}>
      <div className="form-grid">
        <label>{text.name}<input required name="name" autoComplete="name" minLength={2} maxLength={100} /></label>
        <label>{text.company}<input required name="company" autoComplete="organization" minLength={2} maxLength={120} /></label>
        <label>{text.email}<input required name="email" type="email" autoComplete="email" maxLength={254} /></label>
        <label>{text.phone}<input name="phone" type="tel" autoComplete="tel" maxLength={32} /></label>
        {kind === "appointment" && <label>{text.date}<input required name="preferredTime" type="datetime-local" /></label>}
      </div>
      <label>{text.message}<textarea required name="message" minLength={10} maxLength={3000} rows={6} /></label>
      <button className="button" disabled={status === "sending"}>{status === "sending" ? "…" : text.submit}</button>
      <p className={`form-status ${status}`} role="status" aria-live="polite">{status === "success" ? text.success : status === "error" ? text.error : ""}</p>
    </form>
  );
}
