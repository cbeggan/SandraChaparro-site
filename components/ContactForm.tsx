"use client";

import { useState } from "react";
import { track } from "@vercel/analytics";
import { site } from "@/lib/site";
import { ui, type Lang } from "@/lib/i18n";

// Replaces the Wix contact form. Sends through Web3Forms (free, no server needed)
// when NEXT_PUBLIC_WEB3FORMS_KEY is set; otherwise opens the visitor's email app.
const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export default function ContactForm({ lang, dark = false }: { lang: Lang; dark?: boolean }) {
  const t = ui[lang].form;
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (!accessKey) {
      const body = `${data.get("message")}\n\n${data.get("name")} <${data.get("email")}>`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(String(data.get("subject") || t.defaultSubject))}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus("sending");
    data.append("access_key", accessKey);
    data.append("from_name", "sandrachaparro.com");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      setStatus(json.success ? "sent" : "error");
      if (json.success) { (e.target as HTMLFormElement).reset(); track("Contact form sent"); }
    } catch {
      setStatus("error");
    }
  }

  const field = `w-full border-b bg-transparent py-3 outline-none placeholder:opacity-70 ${
    dark ? "border-white/60 text-white placeholder:text-white focus:border-white" : "border-navy/40 focus:border-teal"
  }`;

  return (
    <form onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <input name="name" type="text" placeholder={t.name} required className={field} />
        <input name="email" type="email" placeholder={t.email} required className={field} />
      </div>
      <input name="subject" type="text" placeholder={t.subject} className={field} />
      <textarea name="message" placeholder={t.message} rows={4} required className={field} />
      {/* Spam honeypot */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="flex items-center gap-4">
        <button type="submit" disabled={status === "sending"} className={dark ? "btn-outline" : "btn-navy"}>
          {status === "sending" ? t.sending : t.submit}
        </button>
        {status === "sent" && <p role="status">{t.sent}</p>}
        {status === "error" && (
          <p role="alert">{t.error} <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
        )}
      </div>
    </form>
  );
}
