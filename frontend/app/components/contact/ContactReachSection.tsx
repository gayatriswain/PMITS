"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import Container from "../shared/Container";

const NAVY = "#0f233e";
const TEAL = "#0d7d71";
const EASE = [0.22, 1, 0.36, 1] as const;

// Inline SVG flags: Windows has no flag emoji and shows "IN" / "US" instead.
const FLAG = "h-3.5 w-5 shrink-0 rounded-[3px] ring-1 ring-black/10";

function IndiaFlag() {
  return (
    <svg viewBox="0 0 30 20" className={FLAG} aria-hidden>
      <path fill="#fff" d="M0 0h30v20H0z" />
      <path fill="#ff9933" d="M0 0h30v6.67H0z" />
      <path fill="#138808" d="M0 13.33h30V20H0z" />
      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.8" />
      <circle cx="15" cy="10" r="0.7" fill="#000080" />
    </svg>
  );
}

function UsaFlag() {
  return (
    <svg viewBox="0 0 30 20" className={FLAG} aria-hidden>
      <path fill="#fff" d="M0 0h30v20H0z" />
      <path
        stroke="#b22234"
        strokeWidth="1.54"
        d="M0 .77h30M0 3.85h30M0 6.92h30M0 10h30M0 13.08h30M0 16.15h30M0 19.23h30"
      />
      <path fill="#3c3b6e" d="M0 0h13v10.77H0z" />
      <path
        stroke="#fff"
        strokeWidth="1"
        strokeDasharray="1 1.6"
        d="M1.2 2h11M2.5 4.2h9M1.2 6.4h11M2.5 8.6h9"
      />
    </svg>
  );
}

export type ContactReachProps = {
  email?: string;
};

export default function ContactReachSection({ email }: ContactReachProps) {
  const contactEmail = email?.trim() || "contact@promanageitsolution.com";

  return (
    <section
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-16"
      style={{
        backgroundImage:
          "radial-gradient(65% 85% at 100% 0%, rgba(153, 246, 228, 0.38) 0%, rgba(224, 250, 245, 0.22) 45%, rgba(255, 255, 255, 0) 78%)",
      }}
    >
      {/* Phones/tablets: top-right aqua waves (the section is too tall for one image) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70 lg:hidden"
        style={{
          maskImage:
            "radial-gradient(110% 45% at 100% 0%, #000 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(110% 45% at 100% 0%, #000 20%, transparent 100%)",
        }}
      >
        <Image
          src="/contact-us.webp"
          alt=""
          fill
          sizes="100vw"
          className="select-none object-cover object-right-top"
        />
      </div>

      {/* Desktop: one full image, so there is no seam. Phones/tablets: bottom
          building only, with the fade on the image itself. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden lg:top-0 lg:-bottom-28 lg:-left-32 2xl:-bottom-12 2xl:left-0"
      >
        <Image
          src="/contact-us.webp"
          alt=""
          width={1938}
          height={812}
          sizes="100vw"
          className="h-auto w-[900px] max-w-none translate-y-[26%] select-none [mask-image:linear-gradient(to_bottom,transparent,#000_30%)] sm:w-full lg:h-full lg:translate-y-0 lg:object-cover lg:object-left-bottom lg:[mask-image:none]"
        />
      </div>

      <Container className="relative z-10">
        <div className="mx-auto grid max-w-[1280px] items-start gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12 xl:gap-16">
          {/* Left Column: Upper Intro with guaranteed clear zone above the bottom-left building */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: EASE }}
            className="pb-6 sm:pb-10 lg:pb-36 xl:pb-40"
          >
            <span
              className="inline-flex items-center gap-2 rounded-full border border-[#0d9488]/20 bg-[#e6f7f2]/95 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] shadow-2xs"
              style={{ color: TEAL }}
            >
              <Send className="h-3 w-3" />
              GET IN TOUCH
            </span>

            <div className="relative mt-4 w-fit">
              <h2
                className="text-[34px] font-extrabold leading-[1.06] tracking-[-0.025em] sm:text-[44px] lg:text-[48px] xl:text-[52px]"
                style={{ color: NAVY }}
              >
                Let’s Build
                <br />
                Something Great
                <br />
                <span className="relative inline-block text-[#0d7d71]">
                  Together.
                </span>
              </h2>

              {/* Curved brush stroke under "Together." */}
              <svg
                viewBox="0 0 210 18"
                className="pointer-events-none -mt-1 w-[56%] max-w-[240px]"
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

              {/* Sparkle accent strokes */}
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

            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-slate-600">
              Have a project in mind? Reach out to our team, we&apos;d be happy
              to discuss your goals and how we can help.
            </p>

            {/* 3 Highlight Badges */}
            <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0d9488]/20 bg-[#eaf8f4] text-[#0d7d71]">
                  <Zap className="h-4 w-4" />
                </span>
                <p className="mt-2 text-xs font-bold" style={{ color: NAVY }}>
                  Quick Response
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Within 24 hours
                </p>
              </div>

              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0d9488]/20 bg-[#eaf8f4] text-[#0d7d71]">
                  <Users className="h-4 w-4" />
                </span>
                <p className="mt-2 text-xs font-bold" style={{ color: NAVY }}>
                  Expert Guidance
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  From our specialists
                </p>
              </div>

              <div>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0d9488]/20 bg-[#eaf8f4] text-[#0d7d71]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <p className="mt-2 text-xs font-bold" style={{ color: NAVY }}>
                  Confidential &amp; Secure
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Your ideas are safe
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Elevated Contact Directory Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            className="rounded-[28px] border border-slate-100/90 bg-white/98 p-6 shadow-[0_24px_70px_-22px_rgba(15,35,62,0.2)] backdrop-blur-xs sm:p-8"
          >
            {/* Row 1: Email Us */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:flex-wrap sm:items-center">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#eaf8f4] text-[#0d7d71]">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold" style={{ color: NAVY }}>
                    Email Us
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    For project enquiries or collaboration.
                  </p>
                </div>
              </div>

              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex max-w-full min-w-0 items-center sm:shrink-0 justify-center gap-2 rounded-full border border-[#0d7d71]/40 bg-white px-4 py-2 text-xs font-semibold text-[#0d7d71] transition hover:bg-emerald-50"
              >
                <span className="truncate">{contactEmail}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>

            {/* Row 2: Call Our Team */}
            <div className="flex flex-col justify-between gap-5 border-b border-slate-100 py-6 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#eaf8f4] text-[#0d7d71]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold" style={{ color: NAVY }}>
                    Call Our Team
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Talk to our experts and get quick guidance.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 sm:min-w-[270px]">
                <a
                  href="tel:+919958653780"
                  className="flex items-center justify-between gap-4 rounded-xl px-2 py-1 transition hover:bg-slate-50"
                >
                  <span className="flex items-center gap-2.5 text-xs text-slate-500">
                    <IndiaFlag />
                    <span>India:</span>
                    <strong className="font-bold text-[#0f233e]">
                      +91 9958653780
                    </strong>
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eaf8f4] text-[#0d7d71]">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                </a>

                <a
                  href="tel:+18774058560"
                  className="flex items-center justify-between gap-4 rounded-xl px-2 py-1 transition hover:bg-slate-50"
                >
                  <span className="flex items-center gap-2.5 text-xs text-slate-500">
                    <UsaFlag />
                    <span>USA:</span>
                    <strong className="font-bold text-[#0f233e]">
                      1 (877) 405-8560
                    </strong>
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eaf8f4] text-[#0d7d71]">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>

            {/* Row 3: Visit Our Offices */}
            <div className="pt-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#eaf8f4] text-[#0d7d71]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-extrabold" style={{ color: NAVY }}>
                    Visit Our Offices
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Meet our team at one of our global locations.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {/* India Office */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-[#f8fcfa] p-5">
                  <div>
                    <p
                      className="flex items-center gap-2 text-sm font-bold"
                      style={{ color: NAVY }}
                    >
                      <IndiaFlag />
                      India Office
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      A-25 ARV Park, Sector 63,
                      <br />
                      Noida – 201301, Uttar Pradesh, India
                    </p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=A-25+ARV+Park,+Sector+63,+Noida+201301,+India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:brightness-110"
                    style={{ backgroundColor: TEAL }}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Get Directions
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* US Office */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-[#f8fcfa] p-5">
                  <div>
                    <p
                      className="flex items-center gap-2 text-sm font-bold"
                      style={{ color: NAVY }}
                    >
                      <UsaFlag />
                      United States Office
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      10685B Hazelhurst Dr,
                      <br />
                      Houston, TX 77043, USA
                    </p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=10685B+Hazelhurst+Dr,+Houston,+TX+77043,+USA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:brightness-110"
                    style={{ backgroundColor: TEAL }}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Get Directions
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
