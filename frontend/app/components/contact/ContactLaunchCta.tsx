"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mail, Phone, Play, Rocket } from "lucide-react";
import Container from "../shared/Container";

const NAVY = "#0f233e";
const TEAL = "#0d7d71";
const EASE = [0.22, 1, 0.36, 1] as const;

export default function ContactLaunchCta({ email }: { email?: string }) {
  const contactEmail = email?.trim() || "contact@promanageitsolution.com";

  const scrollToForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const formEl = document.getElementById("contact-form");
    if (formEl) {
      e.preventDefault();
      formEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section className="bg-white pt-3 pb-10 sm:pt-5 sm:pb-14 lg:pt-5 lg:pb-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: EASE }}
          className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[28px] border border-emerald-100/80 bg-[linear-gradient(115deg,#ffffff_0%,#f1fcf9_48%,#daf7ef_100%)] px-6 py-10 shadow-[0_24px_64px_-24px_rgba(15,35,62,0.14)] sm:px-10 sm:py-12 lg:px-14 lg:py-14"
        >
          {/* Flowing layered aqua-emerald corner waves matching reference artwork */}
          <svg
            aria-hidden
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              d="M660 420 C 760 280, 900 120, 1200 0 L 1200 420 Z"
              fill="#7fdcc8"
              opacity="0.52"
            />
            <path
              d="M780 420 C 890 300, 1020 175, 1200 85 L 1200 420 Z"
              fill="#0d8a7a"
              opacity="0.72"
            />
            <path
              d="M920 420 C 1015 335, 1105 255, 1200 205 L 1200 420 Z"
              fill="#065f46"
              opacity="0.92"
            />
            <path
              d="M520 420 C 640 315, 795 275, 960 350 C 1030 382, 1110 400, 1200 420 Z"
              fill="#2dd4bf"
              opacity="0.32"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            {/* Left Copy & Action Buttons */}
            <div className="max-w-xl">
              <span
                className="inline-flex items-center gap-2 rounded-full border border-[#0d9488]/20 bg-[#e6f7f2] px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em]"
                style={{ color: TEAL }}
              >
                <Rocket className="h-3.5 w-3.5" />
                HAVE AN IDEA OR A PROJECT IN MIND?
              </span>

              <h2
                className="mt-4 text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-[46px]"
                style={{ color: NAVY }}
              >
                Tell us what
                <br />
                you&apos;re <span style={{ color: TEAL }}>launching.</span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15.5px]">
                Whether you&apos;re building a new brand, scaling an existing
                platform, or engineering a custom solution, we&apos;re here to
                turn your idea into a digital product that creates real impact.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="#contact-form"
                  onClick={scrollToForm}
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold text-white shadow-[0_14px_28px_-14px_rgba(15,35,62,0.75)] transition hover:-translate-y-0.5 hover:brightness-110 sm:text-sm"
                  style={{ backgroundColor: NAVY }}
                >
                  Start a Conversation
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-2.5 text-xs font-bold transition hover:opacity-85 sm:text-sm"
                  style={{ color: NAVY }}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0d7d71]/25 bg-white text-[#0f233e] shadow-xs transition group-hover:scale-105">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                  </span>
                  <span>See Our Work</span>
                </Link>
              </div>
            </div>

            {/* Right Elevated Direct Contact Card */}
            <div className="w-full rounded-[22px] border border-white/80 bg-white p-6 shadow-[0_22px_54px_-18px_rgba(6,78,59,0.28)] sm:p-7">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400">
                GET IN TOUCH DIRECTLY
              </p>

              {/* Email row */}
              <a
                href={`mailto:${contactEmail}`}
                className="mt-4 flex items-center gap-3 border-b border-slate-100 pb-4 transition hover:opacity-80"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf8f4] text-[#0d7d71]">
                  <Mail className="h-4 w-4" />
                </span>
                <span
                  className="truncate text-sm font-bold sm:text-[15.5px]"
                  style={{ color: NAVY }}
                >
                  {contactEmail}
                </span>
              </a>

              {/* India & UK Direct Phone Numbers */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:divide-x sm:divide-slate-100">
                <a
                  href="tel:+918741435926"
                  className="flex items-center gap-2.5 rounded-lg py-1 pr-2 transition hover:bg-slate-50"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eaf8f4] text-[#0d7d71]">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-semibold text-[#0f233e]">
                    <span className="text-slate-400">IND: </span>
                    +91 8741 435 926
                  </span>
                </a>

                <a
                  href="tel:+447859693726"
                  className="flex items-center gap-2.5 rounded-lg py-1 transition hover:bg-slate-50 sm:pl-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eaf8f4] text-[#0d7d71]">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-xs font-semibold text-[#0f233e]">
                    <span className="text-slate-400">UK: </span>
                    +44 7859 693 726
                  </span>
                </a>
              </div>

              {/* Primary Emerald Schedule CTA */}
              <Link
                href="#contact-form"
                onClick={scrollToForm}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-bold text-white shadow-[0_12px_24px_-12px_rgba(13,125,113,0.8)] transition hover:brightness-110 sm:text-sm"
                style={{ backgroundColor: TEAL }}
              >
                <span>Schedule a Free Strategy Call</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
