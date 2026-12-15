"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, FileText, Lock, Mail, MessageSquareText, Phone, Rocket, Send, ShieldCheck, User, Zap } from "lucide-react";
import Container from "../shared/Container";
import { useCmsData, useCmsText } from "@/components/cms/SectionContent";
import { html, rich } from "@/components/cms/rich";
import { submitEnquiry, goToThankYou } from "@/lib/forms";
import Honeypot from "@/components/cms/Honeypot";
import { CmsIcon } from "@/components/cms/CmsIcon";

const EASE = [0.22, 1, 0.36, 1] as const;
const TEAL = "#0d8a91";
const NAVY = "#0d1b3e";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.08 * i, ease: EASE } }),
};

const perks__cms = [{ label: "Free Consultation", icon: MessageSquareText }, { label: "Quick Response", icon: Zap }, { label: "On-Time Delivery", icon: Rocket }, { label: "Long-Term Partnership", icon: ShieldCheck }];


// Tech bubbles on the orbit around the badge (logos are images, replaceable in the CMS)
const orbit__cms = [
  { name: "C#", logo: "/aspnet/tech/csharp.svg" },
  { name: "Azure", logo: "/aspnet/tech/azure.svg" },
  { name: "Entity Framework", logo: "/aspnet/tech/waves.svg" },
  { name: "Visual Studio", logo: "/aspnet/tech/visual-studio.svg" },
  { name: "SQL Server", logo: "/aspnet/tech/sql-server.svg" },
  { name: "GitHub", logo: "/aspnet/tech/github.svg" },
];
const ORBIT_ANGLES = [-128, -52, 180, 0, 140, 40];

function ContactForm() {
  const $t = useCmsText();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [hp, setHp] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError($t("HireAspNetContact__t1", "Please enter your name and a valid email."));
      return;
    }
    setSending(true);
    setError("");
    const r = await submitEnquiry("hire-aspnet-developers", {
      name: form.name,
      email: form.email,
      phone: form.phone || undefined,
      message: form.message || undefined,
      service: "Hire ASP.NET Developers",
      hp,
    });
    setSending(false);
    if (r.ok) {
      setSent(true);
      goToThankYou("hire-aspnet");
    }
    else setError(r.error);
  };

  if (sent) {
    return (
      <div className="mt-6 rounded-xl bg-emerald-50 px-4 py-8 text-center">
        <p className="text-[length:calc(var(--fs-small)+3px)] leading-[1.5] font-semibold text-emerald-700">{html($t("HireAspNetContact__t2", "Thank you! We've received your project details."))}</p>
        <p className="text-[length:calc(var(--fs-caption)+3px)] leading-[1.5] mt-1 text-emerald-700/80">{html($t("HireAspNetContact__t3", "Our ASP.NET team will get back to you shortly."))}</p>
      </div>
    );
  }

  const field = "flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-[17px] leading-[1.45] text-slate-400 transition focus-within:border-[#0d8a91] focus-within:ring-2 focus-within:ring-[#0d8a91]/15";
  const input = "w-full bg-transparent text-slate-700 outline-none placeholder:text-slate-400";
  return (
    <form onSubmit={submit} noValidate className="relative mt-6 flex flex-col gap-3">
      <Honeypot value={hp} onChange={setHp} />
      <label className={field}>
        <CmsIcon k="HireAspNetContact__i5" icon={User} className="h-4 w-4 shrink-0" />
        <input className={input} value={form.name} onChange={set("name")} placeholder={$t("HireAspNetContact__t4", "Your Name")} autoComplete="name" required />
      </label>
      <label className={field}>
        <CmsIcon k="HireAspNetContact__i6" icon={Mail} className="h-4 w-4 shrink-0" />
        <input className={input} type="email" value={form.email} onChange={set("email")} placeholder={$t("HireAspNetContact__t5", "Work Email")} autoComplete="email" required />
      </label>
      <label className={field}>
        <CmsIcon k="HireAspNetContact__i7" icon={Phone} className="h-4 w-4 shrink-0" />
        <input className={input} type="tel" value={form.phone} onChange={set("phone")} placeholder={$t("HireAspNetContact__t6", "Phone Number")} autoComplete="tel" />
      </label>
      <label className={`${field} items-start`}>
        <CmsIcon k="HireAspNetContact__i8" icon={FileText} className="mt-0.5 h-4 w-4 shrink-0" />
        <textarea className={`${input} resize-y`} rows={3} value={form.message} onChange={set("message")} placeholder={$t("HireAspNetContact__t7", "Tell us about your project")} />
      </label>
      {error && (
        <p role="alert" className="text-[length:calc(var(--fs-caption)+3px)] leading-[1.5] font-semibold text-red-600">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={sending}
        className="group mt-1 flex items-center justify-center gap-3 rounded-lg px-4 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.04em] sm:px-5 sm:py-4 sm:text-[16px] sm:tracking-[0.08em] text-white shadow-[0_16px_30px_-16px_rgba(13,95,110,0.9)] transition-opacity hover:opacity-95 disabled:opacity-70"
        style={{ backgroundImage: "linear-gradient(90deg,#0b4a5c,#0d8a91)" }}
      >
        {sending ? $t("HireAspNetContact__t8", "Sending…") : $t("HireAspNetContact__t9", "Get a free consultation")}
        <CmsIcon k="HireAspNetContact__i9" icon={ArrowRight} className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}

/** "Build beyond." - tech orbit, enquiry form (Admin → Leads + email alerts) and the "Your vision" banner. */
export default function HireAspNetContact() {
  const $t = useCmsText();
  const perks = useCmsData("HireAspNetContact__perks", perks__cms);
  const orbit = useCmsData("HireAspNetContact__orbit", orbit__cms);
  const reduce = !!useReducedMotion();

  return (
    <section id="aspnet-contact" className="relative overflow-hidden bg-[linear-gradient(180deg,#f6f8fc_0%,#f2f5fa_100%)] pb-14 pt-14 sm:pb-20 sm:pt-16">
      <Container className="relative max-w-[1300px]">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)_380px] lg:gap-6 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)_400px]">
          {/* left */}
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
            <motion.p variants={fadeUp} className="flex items-center gap-3 text-[15px] font-bold uppercase tracking-[0.22em]" style={{ color: TEAL }}>
              <i aria-hidden className="h-[2px] w-9 bg-[#0d8a91]/70" />
              {html($t("HireAspNetContact__t10", "Let's build the future"))}
            </motion.p>
            <h2 className="text-h1 font-heading mt-6 font-extrabold uppercase leading-[1] tracking-[-0.01em]" style={{ color: NAVY }}>
              <motion.span variants={fadeUp} custom={1} className="block">{html($t("HireAspNetContact__t11", "Build"))}</motion.span>
              <motion.span variants={fadeUp} custom={2} className="block bg-[linear-gradient(95deg,#0b6f78,#1596a5_60%,#0d8a91)] bg-clip-text pb-1 text-transparent">
                {html($t("HireAspNetContact__t12", "Beyond."))}
              </motion.span>
            </h2>
            <motion.p variants={fadeUp} custom={3} className="text-body mt-6 max-w-[380px] text-slate-600">
              {rich($t("HireAspNetContact__t13", "Have a project in mind? Let's turn it into a powerful ASP.NET solution."))}
            </motion.p>
            <motion.svg variants={fadeUp} custom={4} aria-hidden viewBox="0 0 240 14" className="mt-4 h-3.5 w-60" fill="none">
              <path d="M2 11C60 3 150 1 238 6" stroke="url(#aspSwoosh)" strokeWidth="2.4" strokeLinecap="round" />
              <defs>
                <linearGradient id="aspSwoosh" x1="0" x2="1">
                  <stop offset="0" stopColor="#0d8a91" />
                  <stop offset="1" stopColor="#0d8a91" stopOpacity="0" />
                </linearGradient>
              </defs>
            </motion.svg>
            <motion.ul variants={fadeUp} custom={5} className="mt-9 grid max-w-[460px] grid-cols-1 gap-y-3 divide-slate-200 sm:grid-cols-4 sm:gap-y-6 sm:divide-x lg:grid-cols-2 lg:divide-x-0 xl:grid-cols-4 xl:divide-x">
              {perks.map((pk, i) => {
                const Icon = pk.icon;
                return (
                  <li key={i} className="group flex items-center gap-4 sm:flex-col sm:gap-0 sm:px-1.5 sm:text-center">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl sm:h-14 sm:w-14 bg-white shadow-[0_12px_24px_-14px_rgba(13,27,62,0.4)] ring-1 ring-slate-100 transition-transform duration-300 group-hover:-translate-y-1" style={{ color: TEAL }}>
                      <Icon className="h-6 w-6" strokeWidth={1.7} />
                    </span>
                    <span className="text-[14px] font-medium leading-tight text-slate-600 sm:mt-3 sm:text-[15px]">{pk.label}</span>
                  </li>
                );
              })}
            </motion.ul>
          </motion.div>

          {/* centre: orbit with tech bubbles */}
          <motion.div
            className="relative mx-auto w-full max-w-[560px]"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            <Image
              src={$t("HireAspNetContact__t14", "/aspnet/orbit-badge.webp")}
              alt={$t("HireAspNetContact__t15", "ASP.NET badge on a glowing podium with orbiting technologies")}
              width={1482}
              height={1061}
              sizes="(min-width: 1024px) 520px, 100vw"
              className="edge-fade h-auto w-full select-none mix-blend-multiply"
            />
            {orbit.map((o, k) => {
              // the six coded places; with more logos than that they are spread evenly
              const deg = orbit.length <= ORBIT_ANGLES.length ? ORBIT_ANGLES[k] : -90 + (k * 360) / orbit.length;
              const rad = (deg * Math.PI) / 180;
              const left = 50 + 37 * Math.cos(rad);
              const top = 44 + 37 * (1482 / 1061) * Math.sin(rad) * 0.78;
              return (
                <motion.span
                  key={k}
                  className="absolute grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_14px_30px_-14px_rgba(13,27,62,0.45)] ring-1 ring-white sm:h-[70px] sm:w-[70px]"
                  style={{ left: `${left}%`, top: `${top}%` }}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + k * 0.1, ease: EASE }}
                >
                  <motion.span
                    className="grid place-items-center"
                    animate={reduce ? undefined : { y: [0, -5, 0] }}
                    transition={{ duration: 4 + k * 0.4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {o.logo ? <img src={o.logo} alt={o.name} className="h-8 w-8 object-contain sm:h-10 sm:w-10" /> : null}
                  </motion.span>
                </motion.span>
              );
            })}
          </motion.div>

          {/* right: form card */}
          <motion.div
            id="aspnet-form"
            className="relative mx-auto mt-8 w-full max-w-[440px] rounded-[22px] border border-white bg-white/95 px-6 pb-6 pt-14 shadow-[0_30px_60px_-30px_rgba(13,27,62,0.4)] sm:px-8 lg:mt-0"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          >
            <span className="absolute left-1/2 top-0 grid h-[76px] w-[76px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[linear-gradient(135deg,#0b4a5c,#0d8a91)] text-white shadow-[0_0_0_8px_rgba(13,138,145,0.12),0_16px_30px_-12px_rgba(13,95,110,0.8)]">
              <CmsIcon k="HireAspNetContact__i10" icon={Send} className="h-8 w-8" strokeWidth={1.6} />
            </span>
            <h3 className="text-h5 font-heading text-center font-extrabold uppercase tracking-[0.02em]" style={{ color: NAVY }}>{html($t("HireAspNetContact__t16", "Let's talk"))}</h3>
            <p className="text-[length:calc(var(--fs-small)+3px)] leading-[1.5] mx-auto mt-2 max-w-[280px] text-center text-slate-500">
              {rich($t("HireAspNetContact__t17", "Share your project details and our team will get back to you shortly."))}
            </p>
            <ContactForm />
            <p className="mt-4 flex items-center justify-center gap-2 text-[14.5px] text-slate-500">
              <CmsIcon k="HireAspNetContact__i11" icon={Lock} className="h-3.5 w-3.5" style={{ color: TEAL }} />
              {html($t("HireAspNetContact__t18", "We respect your privacy. Your information is safe."))}
            </p>
          </motion.div>
        </div>

        {/* "Your vision" banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative mt-14 overflow-hidden rounded-[28px] bg-[#04111f] shadow-[0_34px_70px_-30px_rgba(4,17,31,0.85)]"
        >
          <div aria-hidden className="absolute inset-y-0 right-0 w-full lg:w-[52%]">
            <Image
              src={$t("HireAspNetContact__t19", "/aspnet/vision-city.webp")}
              alt=""
              fill
              sizes="(min-width: 1024px) 840px, 100vw"
              className="object-cover object-[60%_50%] opacity-40 [mask-image:linear-gradient(90deg,transparent_0%,#000_35%)] lg:opacity-100"
            />
          </div>
          <div className="relative grid gap-8 px-7 py-10 sm:px-12 lg:grid-cols-[auto_1fr] lg:gap-10 lg:py-12">
            <h2 className="text-h3 font-heading font-extrabold uppercase leading-[1.08] text-white">{rich($t("HireAspNetContact__t20mm", "Your <span class=\"text-[#38c6cf]\">Vision.</span><br>Our <span class=\"text-[#38c6cf]\">Technology.</span><br>Real <span class=\"text-[#38c6cf]\">Impact.</span>"))}</h2>
            <div className="max-w-[330px] lg:border-l lg:border-white/20 lg:pl-10">
              <p className="text-[length:calc(var(--fs-small)+3px)] leading-[1.5] text-white/80">
                {rich($t("HireAspNetContact__t26", "Partner with ProManage IT Solutions and experience the power of ASP.NET done right."))}
              </p>
              <Link
                href={$t("HireAspNetContact__t27", "/contact")}
                className="group mt-6 inline-flex items-center gap-4 rounded-lg border border-[#38c6cf]/60 sm:whitespace-nowrap px-5 py-3 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white sm:px-6 sm:py-3.5 sm:text-[16px] sm:tracking-[0.1em] transition-colors hover:bg-white/10"
              >
                {$t("HireAspNetContact__t28", "Start your project")}
                <CmsIcon k="HireAspNetContact__i12" icon={ArrowRight} className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
