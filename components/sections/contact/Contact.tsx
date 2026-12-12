"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, Send } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { contactEmail } from "@/lib/data/company";
import { industries } from "@/lib/data/industries";
import { services } from "@/lib/data/services";

const inputClass =
  "w-full border border-slate-300 bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition focus:border-brand-blue focus:outline-none focus:ring-4 focus:ring-brand-blue/10";

export default function Contact({
  initialService,
  initialIndustry,
}: {
  initialService?: string;
  initialIndustry?: string;
}) {
  const [notice, setNotice] = useState<{ type: "error" | "info"; message: string } | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      setNotice({
        type: "error",
        message: "Inquiry delivery is not configured on this website. Your details have not been sent. Please try again later.",
      });
      return;
    }

    const data = new FormData(form);
    const body = [
      `Name: ${data.get("name")}`,
      `Company: ${data.get("company") || "Not provided"}`,
      `Business email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "Not provided"}`,
      `Service: ${data.get("service") || "Not selected"}`,
      `Industry: ${data.get("industry") || "Not selected"}`,
      `Scope: ${data.get("scope") || "Not selected"}`,
      `Budget: ${data.get("budget") || "Not provided"}`,
      `Timeline: ${data.get("timeline") || "Not provided"}`,
      `Preferred contact: ${data.get("preferredContact")}`,
      "",
      "Project description:",
      `${data.get("description")}`,
    ].join("\n");
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(`Project inquiry — ${data.get("name")}`)}&body=${encodeURIComponent(body)}`;
    setNotice({
      type: "info",
      message: "An email draft should open in your mail app. Your inquiry is not sent until you review and send that draft.",
    });
  }

  return (
    <section className="container grid gap-12 py-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:py-20">
      <aside>
        <p className="eyebrow">Project discovery</p>
        <h2 className="mt-4 text-3xl">A useful first conversation starts with context.</h2>
        <p className="mt-5">
          Tell us what you want to improve or build. We can use the details to understand the problem before discussing an approach.
        </p>
        <div className="mt-8 border-t border-slate-200 pt-6">
          <h3 className="text-sm font-bold uppercase tracking-wide">Privacy note</h3>
          <p className="mt-3 text-sm">
            This form does not transmit information to a server. If inquiry email delivery is configured, it opens a draft for you to review and send.
          </p>
        </div>
        {contactEmail && (
          <a href={`mailto:${contactEmail}`} className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-blue">
            <Mail className="h-4 w-4" /> {contactEmail}
          </a>
        )}
      </aside>

      <form onSubmit={onSubmit} className="grid gap-5 border border-slate-200 bg-white p-6 shadow-card sm:grid-cols-2 sm:p-9">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Full name <span aria-hidden>*</span></label>
          <input id="name" name="name" required maxLength={100} autoComplete="name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-semibold">Company</label>
          <input id="company" name="company" maxLength={120} autoComplete="organization" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Business email <span aria-hidden>*</span></label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">Phone <span className="font-normal text-ink-muted">(optional)</span></label>
          <input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={inputClass} />
        </div>
        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-semibold">Service of interest</label>
          <select id="service" name="service" defaultValue={initialService ?? ""} className={inputClass}>
            <option value="">Not sure yet</option>
            {services.map((service) => <option key={service.id} value={service.slug}>{service.title}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="industry" className="mb-1.5 block text-sm font-semibold">Industry <span className="font-normal text-ink-muted">(optional)</span></label>
          <select id="industry" name="industry" defaultValue={initialIndustry ?? ""} className={inputClass}>
            <option value="">Choose if relevant</option>
            {industries.map((industry) => <option key={industry.slug} value={industry.slug}>{industry.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="scope" className="mb-1.5 block text-sm font-semibold">Project scope</label>
          <select id="scope" name="scope" defaultValue="" className={inputClass}>
            <option value="">Choose if known</option>
            <option>New product or MVP</option>
            <option>Enhancement or modernization</option>
            <option>Integration or automation</option>
            <option>Architecture review</option>
            <option>Exploring options</option>
          </select>
        </div>
        <div>
          <label htmlFor="budget" className="mb-1.5 block text-sm font-semibold">Budget range <span className="font-normal text-ink-muted">(optional)</span></label>
          <select id="budget" name="budget" defaultValue="" className={inputClass}>
            <option value="">Prefer not to say</option>
            <option>Under $10,000</option>
            <option>$10,000–$50,000</option>
            <option>$50,000–$100,000</option>
            <option>$100,000+</option>
            <option>To be determined</option>
          </select>
        </div>
        <div>
          <label htmlFor="timeline" className="mb-1.5 block text-sm font-semibold">Expected timeline</label>
          <select id="timeline" name="timeline" defaultValue="" className={inputClass}>
            <option value="">Choose if known</option>
            <option>As soon as practical</option>
            <option>Within 1–3 months</option>
            <option>Within 3–6 months</option>
            <option>More than 6 months</option>
            <option>Still exploring</option>
          </select>
        </div>
        <fieldset className="sm:col-span-2">
          <legend className="mb-2 text-sm font-semibold">Preferred contact method</legend>
          <div className="flex flex-wrap gap-5 text-sm">
            <label className="inline-flex items-center gap-2"><input type="radio" name="preferredContact" value="Email" defaultChecked className="accent-brand-blue" /> Email</label>
            <label className="inline-flex items-center gap-2"><input type="radio" name="preferredContact" value="Phone" className="accent-brand-blue" /> Phone</label>
          </div>
        </fieldset>
        <div className="sm:col-span-2">
          <label htmlFor="description" className="mb-1.5 block text-sm font-semibold">Project description <span aria-hidden>*</span></label>
          <textarea id="description" name="description" required minLength={20} maxLength={5000} rows={6} placeholder="What are you trying to achieve, and what should we understand about the current situation?" className={`${inputClass} resize-y`} />
          <p className="mt-1 text-xs text-ink-muted">Please provide at least 20 characters and do not include passwords or sensitive personal data.</p>
        </div>
        <div className="flex items-start gap-3 sm:col-span-2">
          <input id="consent" name="consent" type="checkbox" required className="mt-1 h-4 w-4 accent-brand-blue" />
          <label htmlFor="consent" className="text-sm">I agree that the information I enter may be used to respond to this inquiry. <span aria-hidden>*</span></label>
        </div>
        <div className="sm:col-span-2">
          <AnimatePresence mode="wait">
            {notice && (
              <motion.p
                key={notice.message}
                role={notice.type === "error" ? "alert" : "status"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className={`mb-4 border p-4 text-sm ${notice.type === "error" ? "border-red-300 bg-red-50 text-red-900" : "border-blue-300 bg-blue-50 text-blue-900"}`}
              >
                {notice.message}
              </motion.p>
            )}
          </AnimatePresence>
          <button type="submit" disabled={!ready} className="btn-gradient w-full disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto">
            Prepare inquiry <Send className="h-4 w-4" />
          </button>
          <p className="mt-3 text-xs text-ink-muted"><ArrowUpRight className="mr-1 inline h-3 w-3" />No information is transmitted unless an email draft is configured and you send it.</p>
        </div>
      </form>
    </section>
  );
}
