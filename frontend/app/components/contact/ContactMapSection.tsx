"use client";

import { motion } from "framer-motion";
import { ExternalLink, MapPin } from "lucide-react";
import Container from "../shared/Container";

const NAVY = "#0f233e";
const TEAL = "#0d7d71";
const EASE = [0.22, 1, 0.36, 1] as const;

const NOIDA_QUERY = encodeURIComponent(
  "ProManage IT Solutions, A-25 ARV Park, Sector 63, Noida, Uttar Pradesh 201301, India"
);
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${NOIDA_QUERY}&t=&z=16&ie=UTF8&iwloc=B&output=embed`;
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${NOIDA_QUERY}`;

export default function ContactMapSection() {
  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-5 sm:pt-14 sm:pb-7">
      <Container>
        {/* Top Centered Eyebrow + Title + Subtitle matching reference image */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto max-w-xl text-center"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#0d7d71]/45" aria-hidden />
            <span
              className="text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{ color: TEAL }}
            >
              FIND US
            </span>
            <span className="h-px w-8 bg-[#0d7d71]/45" aria-hidden />
          </div>

          <h2
            className="mt-3 text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[42px]"
            style={{ color: NAVY }}
          >
            Visit Our
            <br />
            Noida <span style={{ color: TEAL }}>Office</span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            We&apos;d love to meet you. Visit our Noida office to discuss your
            project, explore collaboration opportunities, or simply say hello.
          </p>
        </motion.div>

        {/* Real Interactive Google Map Embed Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
          className="mx-auto mt-9 max-w-[1060px] rounded-[28px] border border-slate-100 bg-white p-2 shadow-[0_24px_70px_-24px_rgba(15,35,62,0.2)] sm:p-2.5"
        >
          <div className="relative h-[340px] w-full overflow-hidden rounded-[22px] bg-slate-100 sm:h-[420px] lg:h-[460px]">
            <iframe
              title="ProManage IT Solutions — Noida Office Location Map"
              src={MAP_EMBED_URL}
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </motion.div>

        {/* Bottom Address Pill & Get Directions CTA */}
        <div className="mx-auto mt-7 flex flex-col items-center gap-4 text-center">
          <div className="inline-flex items-center gap-3.5 rounded-2xl border border-slate-100 bg-[#f8fcfa] px-5 py-3 shadow-[0_8px_24px_-16px_rgba(15,35,62,0.12)]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf8f4] text-[#0d7d71]">
              <MapPin className="h-4 w-4" />
            </span>
            <div className="text-left">
              <p className="text-xs font-bold sm:text-sm" style={{ color: NAVY }}>
                A-25 ARV Park, Sector 63,
              </p>
              <p className="text-[11px] text-slate-500 sm:text-xs">
                Noida 201301, Uttar Pradesh, India
              </p>
            </div>
          </div>

          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold text-white shadow-[0_14px_26px_-14px_rgba(13,125,113,0.9)] transition hover:-translate-y-0.5 hover:brightness-110 sm:text-sm"
            style={{ backgroundColor: TEAL }}
          >
            <span>Get Directions</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </Container>
    </section>
  );
}
