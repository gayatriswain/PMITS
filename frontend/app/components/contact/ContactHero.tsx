"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Building2,
  ChevronDown,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  Star,
  User,
  Users,
  Zap,
} from "lucide-react";
import Container from "../shared/Container";
import { submitEnquiry, goToThankYou } from "@/lib/forms";
import Honeypot from "@/components/cms/Honeypot";
import { useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { CmsIcon } from "@/components/cms/CmsIcon";

const NAVY = "#0f233e";
const TEAL = "#0d7d71";
const EASE = [0.22, 1, 0.36, 1] as const;

export type ContactDetails = {
  phone?: string;
  email?: string;
  address?: string;
  hours?: string;
};

const PROJECT_TYPES = [
  "Website Design & Development",
  "Custom Software & CRM Solution",
  "Mobile App Development",
  "UI/UX Design",
  "eCommerce & Shopify Store",
  "SEO & Digital Marketing",
  "AI & Automation Solution",
  "Other",
];

const COUNTRY_CODES = [
  { code: "+91", label: "🇮🇳 +91" },
  { code: "+1", label: "🇺🇸 +1" },
  { code: "+44", label: "🇬🇧 +44" },
  { code: "+971", label: "🇦🇪 +971" },
  { code: "+61", label: "🇦🇺 +61" },
];

const TRUSTED_AVATARS = [
  { src: "/ravi-sharma-avatar.webp", alt: "Global founder" },
  { src: "/client-testimonial2.webp", alt: "Client lead" },
  { src: "/client-testimonial3.webp", alt: "Product executive" },
];

export default function ContactHero({
  details: _details,
}: {
  details?: ContactDetails;
}) {
  const $t = useCmsText();

  const [form, setForm] = useState({
    name: "",
    email: "",
    dialCode: "+91",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const [hp, setHp] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!form.name.trim() || !form.email.trim()) {
      setError("Please enter your name and email address.");
      return;
    }
    if (!form.service) {
      setError("Please select a project type.");
      return;
    }
    if (!form.message.trim()) {
      setError("Please tell us briefly about your project.");
      return;
    }

    setSending(true);
    setError("");
    const fullPhone = form.phone.trim()
      ? `${form.dialCode} ${form.phone.trim()}`
      : undefined;

    const r = await submitEnquiry("contact", {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: fullPhone,
      company: form.company.trim() || undefined,
      service: form.service,
      message: form.message.trim(),
      hp,
    });

    setSending(false);
    if (r.ok) {
      setSent(true);
      goToThankYou("contact");
    } else {
      setError(r.error);
    }
  };

  const inputWrap =
    "flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 text-sm text-slate-700 transition focus-within:border-[#0d9488] focus-within:ring-2 focus-within:ring-[#0d9488]/15";

  return (
    <section className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      {/* Studio Mint Wave Background Image (/contact-hero.webp) */}
      <Image
        src="/contact-hero.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none select-none object-cover object-center"
      />
      {/* Gentle bottom melt so transition to next section is seamless */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent"
      />

      <Container className="relative z-10">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[1fr_490px] lg:gap-8 xl:grid-cols-[1fr_590px] xl:gap-12">
          {/* Left Hero Storytelling & Proof Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="max-w-2xl lg:pr-8 xl:pr-12"
          >
            {/* Eyebrow badge */}
            <span
              className="inline-flex items-center gap-2 rounded-full border border-[#0d9488]/20 bg-[#e6f7f2]/95 px-3.5 py-1.5 text-xs font-semibold shadow-2xs"
              style={{ color: TEAL }}
            >
              <CmsIcon k="ContactHero__i1" icon={Zap} className="h-3.5 w-3.5 fill-current" />
              {html($t("ContactHero__t5", "Turn Your Ideas Into Real Products"))}
            </span>

            {/* Display Headline */}
            <div className="relative mt-5 w-fit">
              <h1
                className="text-[42px] font-extrabold leading-[1.03] tracking-[-0.03em] sm:text-[56px] lg:text-[64px] xl:text-[72px]"
                style={{ color: NAVY }}
              >
                {rich(
                  $t(
                    "ContactHero__t6m",
                    "Let’s Build<br>Something<br>Great <span class=\"relative inline-block text-[#0d7d71]\">Together.</span>"
                  )
                )}
              </h1>

              {/* Hand-drawn teal brush underline + subtle top-right sparkle strokes */}
              <svg
                viewBox="0 0 210 18"
                className="pointer-events-none -mt-1 ml-[38%] w-[56%] max-w-[305px]"
                fill="none"
                aria-hidden
              >
                <path
                  d="M4 11C62 4 140 3 206 10"
                  stroke="#0d7d71"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              <svg
                viewBox="0 0 36 32"
                className="pointer-events-none absolute -right-8 -top-3 hidden h-7 w-7 text-[#0d7d71] sm:block"
                fill="none"
                aria-hidden
              >
                <path
                  d="M6 20L12 6M14 23L26 11M18 28L31 24"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-slate-600">
              {rich(
                $t(
                  "ContactHero__t8",
                  "From idea to launch, we design, build and scale digital solutions that create real business impact."
                )
              )}
            </p>

            {/* 3 Feature Pillars Row */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="flex flex-col items-start">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0d9488]/20 bg-[#eaf8f4] text-[#0d7d71]">
                  <CmsIcon k="ContactHero__i2" icon={Zap} className="h-4 w-4" />
                </span>
                <p className="mt-3 text-sm font-bold" style={{ color: NAVY }}>
                  Quick Response
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Within 24 hours</p>
              </div>

              <div className="flex flex-col items-start">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0d9488]/20 bg-[#eaf8f4] text-[#0d7d71]">
                  <CmsIcon k="ContactHero__i3" icon={Users} className="h-4 w-4" />
                </span>
                <p className="mt-3 text-sm font-bold" style={{ color: NAVY }}>
                  Expert Guidance
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  From our specialists
                </p>
              </div>

              <div className="flex flex-col items-start">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0d9488]/20 bg-[#eaf8f4] text-[#0d7d71]">
                  <CmsIcon k="ContactHero__i4" icon={ShieldCheck} className="h-4 w-4" />
                </span>
                <p className="mt-3 text-sm font-bold" style={{ color: NAVY }}>
                  Confidential &amp; Secure
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Your ideas are safe
                </p>
              </div>
            </div>

            {/* Avatar Trio + Trusted brands note */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-2.5">
                {TRUSTED_AVATARS.map((av) => (
                  <div
                    key={av.src}
                    className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white bg-slate-100 shadow-xs"
                  >
                    <Image
                      src={av.src}
                      alt={av.alt}
                      fill
                      sizes="42px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="hidden h-8 w-px bg-slate-200 sm:block" />
              <div className="flex items-center gap-3">
                <p className="text-xs font-medium leading-snug text-slate-600">
                  Trusted by growing
                  <br />
                  brands worldwide
                </p>
                {/* Curved directional flourish arrow */}
                <svg
                  viewBox="0 0 56 28"
                  className="hidden h-6 w-12 text-[#0d9488]/75 sm:block"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M4 22C22 24 40 16 50 5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M43 5L51 4L50 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card + Floating KPI Badges */}
          <motion.div
            id="contact-form"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="relative"
          >
            {/* Floating top-left KPI badge ("100+ Projects Delivered") */}
            <div className="pointer-events-none absolute -left-16 top-6 z-20 hidden -rotate-3 flex-col rounded-2xl border border-slate-100 bg-white/95 px-4 py-3.5 shadow-[0_18px_40px_-14px_rgba(15,35,62,0.2)] backdrop-blur-xs lg:-left-20 lg:flex xl:-left-24">
              <CmsIcon k="ContactHero__i5" icon={BarChart3} className="h-4 w-4 text-[#0d7d71]" />
              <span className="mt-1.5 text-xl font-extrabold leading-none text-[#0f233e]">
                100+
              </span>
              <span className="mt-0.5 text-[11px] font-medium text-slate-500">
                Projects Delivered
              </span>
            </div>

            {/* Floating bottom-left Review badge ("4.9/5 Client Satisfaction") */}
            <div className="pointer-events-none absolute -bottom-3 -left-14 z-20 hidden -rotate-6 items-center gap-3 rounded-2xl border border-slate-100 bg-white/95 px-5 py-3.5 shadow-[0_20px_48px_-14px_rgba(15,35,62,0.22)] backdrop-blur-xs lg:-left-18 lg:flex xl:-left-24">
              <CmsIcon k="ContactHero__i6" icon={Star} className="h-5 w-5 fill-amber-400 text-amber-400" />
              <div>
                <p className="text-lg font-extrabold leading-none text-[#0f233e]">
                  4.9/5
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                  Client Satisfaction
                </p>
              </div>
            </div>

            {/* Main White Card ("Start a Conversation") */}
            <div className="relative rounded-[28px] border border-slate-100/90 bg-white p-6 shadow-[0_24px_70px_-22px_rgba(15,35,62,0.22)] sm:p-8">
              <h2
                className="text-2xl font-extrabold tracking-tight"
                style={{ color: NAVY }}
              >
                {html($t("ContactHero__t10", "Start a Conversation"))}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
                {rich(
                  $t(
                    "ContactHero__t11",
                    "Tell us about your project and our team will get back to you shortly with a tailored plan."
                  )
                )}
              </p>

              {sent ? (
                <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/80 px-5 py-10 text-center">
                  <p className="text-base font-bold text-[#065f46]">
                    Thank you! We&apos;ve received your message.
                  </p>
                  <p className="mt-1.5 text-sm text-[#047857]">
                    Our specialists will reach out within 24 hours with a tailored roadmap.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-3.5"
                >
                  <Honeypot value={hp} onChange={setHp} />

                  {/* Row 1: Name & Email */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <label className={inputWrap}>
                      <CmsIcon k="ContactHero__i7" icon={User} className="h-4 w-4 shrink-0 text-slate-400" />
                      <input
                        type="text"
                        name="name"
                        required
                        autoComplete="name"
                        placeholder="Your Name *"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        className="w-full bg-transparent text-slate-800 outline-none placeholder:text-slate-400"
                      />
                    </label>

                    <label className={inputWrap}>
                      <CmsIcon k="ContactHero__i8" icon={Mail} className="h-4 w-4 shrink-0 text-slate-400" />
                      <input
                        type="email"
                        name="email"
                        required
                        autoComplete="email"
                        placeholder="Your Email *"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="w-full bg-transparent text-slate-800 outline-none placeholder:text-slate-400"
                      />
                    </label>
                  </div>

                  {/* Row 2: Phone (+country code) & Company */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div className={inputWrap}>
                      <CmsIcon k="ContactHero__i9" icon={Phone} className="h-4 w-4 shrink-0 text-slate-400" />
                      <select
                        aria-label="Country code"
                        value={form.dialCode}
                        onChange={(e) =>
                          setForm({ ...form, dialCode: e.target.value })
                        }
                        className="cursor-pointer bg-transparent text-xs font-semibold text-slate-700 outline-none"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="min-w-0 flex-1 bg-transparent text-slate-800 outline-none placeholder:text-slate-400"
                      />
                    </div>

                    <label className={inputWrap}>
                      <CmsIcon k="ContactHero__i10" icon={Building2} className="h-4 w-4 shrink-0 text-slate-400" />
                      <input
                        type="text"
                        name="company"
                        autoComplete="organization"
                        placeholder="Company (Optional)"
                        value={form.company}
                        onChange={(e) =>
                          setForm({ ...form, company: e.target.value })
                        }
                        className="w-full bg-transparent text-slate-800 outline-none placeholder:text-slate-400"
                      />
                    </label>
                  </div>

                  {/* Row 3: Project Type dropdown */}
                  <label className={`${inputWrap} relative`}>
                    <CmsIcon k="ContactHero__i11" icon={Layers} className="h-4 w-4 shrink-0 text-slate-400" />
                    <select
                      name="service"
                      required
                      aria-label="Project Type"
                      value={form.service}
                      onChange={(e) =>
                        setForm({ ...form, service: e.target.value })
                      }
                      className={`w-full cursor-pointer appearance-none bg-transparent pr-6 outline-none ${
                        form.service ? "text-slate-800" : "text-slate-400"
                      }`}
                    >
                      <option value="">Project Type *</option>
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type} className="text-slate-800">
                          {type}
                        </option>
                      ))}
                    </select>
                    <CmsIcon k="ContactHero__i12" icon={ChevronDown} className="pointer-events-none absolute right-3.5 h-4 w-4 text-slate-400" />
                  </label>

                  {/* Row 4: Message textarea */}
                  <label className={`${inputWrap} items-start py-3`}>
                    <CmsIcon k="ContactHero__i13" icon={MessageSquare} className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <textarea
                      name="message"
                      rows={4}
                      required
                      maxLength={5000}
                      placeholder="Tell us about your project... *"
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="w-full resize-none bg-transparent text-slate-800 outline-none placeholder:text-slate-400"
                    />
                  </label>

                  {error && (
                    <p role="alert" className="text-xs font-semibold text-red-600">
                      {error}
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={sending}
                    className="mt-1 flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_28px_-14px_rgba(13,125,113,0.85)] transition hover:brightness-110 disabled:opacity-70 cursor-pointer"
                    style={{ backgroundColor: TEAL }}
                  >
                    {sending ? "Sending Message..." : "Send Message"}
                    <CmsIcon k="ContactHero__i14" icon={ArrowRight} className="h-4 w-4" />
                  </button>

                  <p className="flex items-center justify-center gap-1.5 pt-1 text-[11px] text-slate-500">
                    <CmsIcon k="ContactHero__i15" icon={Lock} className="h-3 w-3 text-slate-400" />
                    {rich(
                      $t(
                        "ContactHero__t12",
                        "We respect your privacy. Your information is secure with us."
                      )
                    )}
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
