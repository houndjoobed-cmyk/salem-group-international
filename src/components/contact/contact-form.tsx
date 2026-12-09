"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { submitContactMessage } from "@/app/actions/public";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";

interface ContactFormProps {
  services: Array<{ slug: string; title: string }>;
}

export function ContactForm({ services }: ContactFormProps) {
  const t = useTranslations("contactPage");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleSubmit(formData: FormData) {
    setSubmitting(true);
    setStatus("idle");
    try {
      const res = await submitContactMessage(formData);
      if (res.ok) {
        setStatus("success");
        const form = document.getElementById("sgi-contact-form") as HTMLFormElement | null;
        form?.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-none border border-sgi-border bg-white p-6 sm:p-10 sgi-card-shadow">
      <h2 className="font-display text-2xl font-black text-sgi-navy mb-6">
        {t("formTitle")}
      </h2>

      {status === "success" && (
        <div className="mb-6 flex items-start gap-3 rounded-none border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <div className="font-display text-sm font-extrabold">
              {t("successTitle")}
            </div>
            <p className="text-xs mt-1">{t("successDesc")}</p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="mb-6 flex items-start gap-3 rounded-none border border-red-200 bg-red-50 p-4 text-red-900">
          <AlertCircle className="h-5 w-5 text-sgi-red shrink-0 mt-0.5" />
          <p className="text-xs">{t("errorDesc")}</p>
        </div>
      )}

      <form
        id="sgi-contact-form"
        action={handleSubmit}
        className="space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-bold text-sgi-navy mb-1.5"
            >
              {t("name")} *
            </label>
            <input
              id="contact-name"
              name="name"
              required
              placeholder={t("namePlaceholder")}
              className="w-full rounded-none border border-sgi-border bg-sgi-surface px-4 py-3 text-sm text-sgi-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sgi-blue"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-bold text-sgi-navy mb-1.5"
            >
              {t("email")} *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder={t("emailPlaceholder")}
              className="w-full rounded-none border border-sgi-border bg-sgi-surface px-4 py-3 text-sm text-sgi-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sgi-blue"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-xs font-bold text-sgi-navy mb-1.5"
            >
              {t("phone")}
            </label>
            <input
              id="contact-phone"
              name="phone"
              placeholder={t("phonePlaceholder")}
              className="w-full rounded-none border border-sgi-border bg-sgi-surface px-4 py-3 text-sm text-sgi-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sgi-blue"
            />
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="block text-xs font-bold text-sgi-navy mb-1.5"
            >
              {t("service")}
            </label>
            <select
              id="contact-service"
              name="service"
              defaultValue=""
              className="w-full rounded-none border border-sgi-border bg-sgi-surface px-4 py-3 text-sm text-sgi-navy focus:outline-none focus:ring-2 focus:ring-sgi-blue"
            >
              <option value="">{t("servicePlaceholder")}</option>
              {services.map((svc) => (
                <option key={svc.slug} value={svc.title}>
                  {svc.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-bold text-sgi-navy mb-1.5"
          >
            {t("subject")} *
          </label>
          <input
            id="contact-subject"
            name="subject"
            required
            placeholder={t("subjectPlaceholder")}
            className="w-full rounded-xl border border-sgi-border bg-sgi-surface px-4 py-3 text-sm text-sgi-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sgi-blue"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-bold text-sgi-navy mb-1.5"
          >
            {t("message")} *
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            placeholder={t("messagePlaceholder")}
            className="w-full rounded-xl border border-sgi-border bg-sgi-surface px-4 py-3 text-sm text-sgi-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sgi-blue"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2.5 rounded-none sgi-gradient-red sgi-glow-red px-7 py-3.5 text-sm font-extrabold text-white hover:opacity-95 transition-opacity disabled:opacity-60 cursor-pointer"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? t("sending") : t("submit")}</span>
        </button>
      </form>
    </div>
  );
}
