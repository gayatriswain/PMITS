"use client";

import React from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  Lock,
  User,
  Server,
  Database,
  ArrowRight,
  Bug,
  RefreshCcw,
  Bell,
  Headset,
  ShieldCheck,
  MonitorSmartphone,
  Zap,
} from 'lucide-react';
import Container from '../shared/Container';
import { useCmsText } from "@/components/cms/SectionContent";
import Link from "next/link";
import Image from "next/image";
import { html, rich } from "@/components/cms/rich";
import { CmsIcon } from "@/components/cms/CmsIcon";

export default function WebHostingSecurity() {
  const $t = useCmsText();
  return (
    <section className="py-8 sm:py-14 lg:py-16 bg-white overflow-hidden">
      <Container>

        {/* ── Top Two-Column Layout ── */}
        {/* Needs real room for the floating cards beside the browser mockup, so the 2-column
            layout only kicks in at xl (1280px+) rather than lg — below that there just isn't
            enough width for both the browser and the side cards without them overlapping. */}
        <div className="grid grid-cols-1 xl:grid-cols-[520px_1fr] gap-6 sm:gap-12 xl:gap-4 items-center">

          {/* ── LEFT: Text & Cards ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-1.5 text-[#0f766e] text-[11px] font-bold tracking-widest uppercase mb-4">
              {html($t("WebHostingSecurity__t1", "SECURITY YOU CAN TRUST "))}<CmsIcon k="WebHostingSecurity__i1" icon={ShieldCheck} size={14} />
            </div>

            <h2 className="text-h2 font-black text-[#0f2923] mb-5">{rich($t("WebHostingSecurity__t2m", "Protected Before<br><span class=\"text-[#0f766e]\">Problems Happen.</span>"))}</h2>

            <p className="text-body text-slate-500 mb-6 sm:mb-10 max-w-[500px]">
              {rich($t("WebHostingSecurity__t4", "Enterprise-grade security that works quietly in the background, so your website stays protected while you focus on your business."))}</p>

            {/* Protection Toggle Card */}
            <div className="bg-white rounded-2xl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-slate-100 mb-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-[13px] font-bold text-[#0f2923]">{html($t("WebHostingSecurity__t5", "Protection"))}</span>
                  <span className="bg-[#10b981] text-white text-[10px] font-black px-2 py-0.5 rounded">{html($t("WebHostingSecurity__t6", "ON"))}</span>
                </div>
                <div className="w-11 h-6 bg-[#10b981] rounded-full relative shadow-inner cursor-pointer">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow"></div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl border border-[#10b981]/30 bg-[#f0fdf9] flex items-center justify-center shrink-0">
                  <CmsIcon k="WebHostingSecurity__i2" icon={Lock} size={17} className="text-[#10b981]" />
                </div>
                <div>
                  <p className="text-small font-bold text-[#0f2923]">{rich($t("WebHostingSecurity__t7", "Your website is secure"))}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{rich($t("WebHostingSecurity__t8", "All protection layers are active"))}</p>
                </div>
              </div>
            </div>

            {/* Flow Diagram Card */}
            <div className="bg-white rounded-2xl p-5 shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-slate-100">
              <div className="flex items-center justify-between gap-2">
                {[
                  { icon: <CmsIcon k="WebHostingSecurity__i3" icon={User} size={16} className="text-[#0f766e]" />, label: $t("WebHostingSecurity__t9", 'Visitor'), sub: $t("WebHostingSecurity__t10", 'User requests\nyour website') },
                  { arrow: true },
                  { icon: <CmsIcon k="WebHostingSecurity__i4" icon={Shield} size={16} className="text-[#10b981]" />, label: $t("WebHostingSecurity__t11", 'Firewall'), sub: $t("WebHostingSecurity__t12", 'We block threats\nand bad bots'), highlight: true },
                  { arrow: true },
                  { icon: <CmsIcon k="WebHostingSecurity__i5" icon={Server} size={16} className="text-[#0f766e]" />, label: $t("WebHostingSecurity__t13", 'Your Website'), sub: $t("WebHostingSecurity__t14", 'Delivers fast and\nsecurely') },
                  { arrow: true },
                  { icon: <CmsIcon k="WebHostingSecurity__i6" icon={ShieldCheck} size={16} className="text-[#0f766e]" />, label: $t("WebHostingSecurity__t15", 'Protected Data'), sub: $t("WebHostingSecurity__t16", 'Your data stays\nsafe and private') },
                ].map((item, i) =>
                  item.arrow ? (
                    <CmsIcon k="WebHostingSecurity__i7" icon={ArrowRight} key={i} size={12} className="text-[#a7f3d0] shrink-0" />
                  ) : (
                    <div key={i} className="flex flex-col items-center text-center gap-1.5 flex-1 min-w-0">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center ${item.highlight ? 'bg-[#f0fdf9] border border-[#10b981]/30' : 'bg-[#f8fcfb]'}`}>
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-[#0f2923] leading-tight">{item.label}</p>
                        <p className="text-[8px] text-slate-400 mt-0.5 leading-tight whitespace-pre-line">{item.sub}</p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT: Big Graphic ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex max-md:flex-col items-center justify-center w-full max-w-[880px] mx-auto md:h-[600px]"
          >
            {/* SVG background: soft shield + dotted orbit with glowing dots (0-600 viewBox, centred) */}
            <svg
              className="max-md:hidden"
              viewBox="0 0 600 600"
              xmlns="http://www.w3.org/2000/svg"
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'visible' }}
            >
              <defs>
                <linearGradient id="shieldOuter" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e6eef4" />
                  <stop offset="100%" stopColor="#f1f6f9" />
                </linearGradient>
                <linearGradient id="shieldInner" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#f2f7fa" />
                </linearGradient>
                <filter id="shieldShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#0f2333" floodOpacity="0.08" />
                </filter>
              </defs>

              {/* dotted orbit */}
              <circle cx="300" cy="300" r="272" stroke="#0f766e" strokeWidth="1.3" fill="none" strokeDasharray="1.5 6" strokeLinecap="round" opacity="0.5" />

              {/* shield: outer soft body + lighter inner plate */}
              <path d="M300 70 C366 118 450 134 534 136 L534 290 C534 396 440 452 300 494 C160 452 66 396 66 290 L66 136 C150 134 234 118 300 70 Z" fill="url(#shieldOuter)" stroke="#dde8ef" strokeWidth="1.2" filter="url(#shieldShadow)" />
              <path d="M300 98 C358 140 430 154 512 156 L512 288 C512 384 428 432 300 470 C172 432 88 384 88 288 L88 156 C170 154 242 140 300 98 Z" fill="url(#shieldInner)" stroke="#e6eef3" strokeWidth="1" />

              {/* glowing dots on the orbit, beside the cards */}
              {[[48, 214], [38, 336], [153, 520], [552, 214], [562, 336], [447, 520]].map(([x, y], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r="9" fill="#14b8a6" opacity="0.14" />
                  <circle cx={x} cy={y} r="4.2" fill="#14b8a6" opacity="0.85" />
                  <circle cx={x} cy={y} r="1.8" fill="#ffffff" />
                </g>
              ))}
            </svg>

            {/* ── Centre: browser mockup + "protected" status card ── */}
            <div className="relative z-10 w-full max-w-[360px]">
              <div className="w-full bg-white rounded-xl shadow-[0_20px_50px_rgba(15,35,51,0.14)] border border-slate-100 overflow-hidden">
                {/* Browser titlebar */}
                <div className="h-8 bg-[#1c2a3a] flex items-center px-3.5 gap-3 relative shrink-0">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 h-[18px] w-40 sm:w-48 bg-[#263547] rounded flex items-center justify-center gap-1.5 px-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></div>
                    <span className="text-[9px] text-slate-300 font-medium tracking-wide">{html($t("WebHostingSecurity__t17", "yourwebsite.com"))}</span>
                  </div>
                </div>

                {/* Browser inner page */}
                <div className="bg-white px-5 pt-3.5 pb-5">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[12px] font-black text-[#0f2923]">{html($t("WebHostingSecurity__t18", "YourWebsite"))}</span>
                    <div className="flex gap-3.5 text-[8px] font-semibold text-[#0f2923]">{rich($t("WebHostingSecurity__t19m", "<span>Home</span><span>About</span><span>Services</span><span>Blog</span><span>Contact</span>"))}</div>
                  </div>

                  <div className="grid grid-cols-[1fr_110px] sm:grid-cols-[1fr_128px] gap-3 items-center">
                    <div>
                      <h3 className="text-[17px] leading-[1.15] font-black text-[#0f2923] mb-2.5 whitespace-nowrap">{rich($t("WebHostingSecurity__t24m", "We Build Websites<br>That <span class=\"text-[#0f766e]\">Drive Results.</span>"))}</h3>
                      <p className="text-[9px] text-slate-500 mb-4">{rich($t("WebHostingSecurity__t27", "Fast. Secure. Reliable."))}</p>
                      <Link href={$t("WebHostingSecurity__u1", "/contact")} className="inline-block bg-[#0f766e] hover:bg-[#0d6a63] text-white text-[9px] font-bold py-1.5 px-4 rounded transition-colors">
                        {$t("WebHostingSecurity__t28", "Get Started")}</Link>
                    </div>
                    <Image
                      src="/web-hosting/client-building.webp"
                      alt=""
                      width={289}
                      height={315}
                      className="h-[128px] w-full rounded-md object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* status card, just under the browser */}
              <div className="relative z-20 mx-auto -mt-3 w-[86%] bg-white rounded-xl shadow-[0_10px_30px_rgba(15,35,51,0.10)] border border-slate-100 px-3.5 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#10b981]/12 flex items-center justify-center shrink-0 bg-[#e7f7f1]">
                  <CmsIcon k="WebHostingSecurity__i8" icon={ShieldCheck} size={18} className="text-[#0f9d6e]" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-[#0f2923]">{rich($t("WebHostingSecurity__t29", "Your website is protected"))}</p>
                  <p className="text-[9px] text-slate-500">{rich($t("WebHostingSecurity__t30", "All security layers are active and monitoring 24/7"))}</p>
                </div>
              </div>
            </div>

            {/* ── floating feature cards (icon + title + text, as in the design) ── */}
            {[
              { k: "WebHostingSecurity__i9", Icon: Lock, title: $t("WebHostingSecurity__t31", "SSL Encryption"), text: $t("WebHostingSecurity__t32m", "Encrypt every connection<br>with SSL certificates."), style: { top: '0%', left: '50%', transform: 'translateX(-50%)', width: 240 }, delay: 0, dir: -7 },
              { k: "WebHostingSecurity__i10", Icon: Server, title: $t("WebHostingSecurity__t34m", "Firewall<br>Protection"), text: $t("WebHostingSecurity__t36", "Advanced firewall blocks malicious traffic and attacks."), style: { left: '0%', top: '38%', width: 212 }, delay: 1, dir: -7 },
              { k: "WebHostingSecurity__i11", Icon: Bug, title: $t("WebHostingSecurity__t37m", "Malware<br>Protection"), text: $t("WebHostingSecurity__t39", "Continuous scanning and monitoring keeps your site clean."), style: { right: '0%', top: '38%', width: 212 }, delay: 2, dir: -7 },
              { k: "WebHostingSecurity__i12", Icon: RefreshCcw, title: $t("WebHostingSecurity__t40", "Daily Backups"), text: $t("WebHostingSecurity__t41m", "Automatic daily backups<br>so you can recover anytime."), style: { bottom: '0%', left: '50%', transform: 'translateX(-50%)', width: 240 }, delay: 3, dir: 7 },
              { k: "WebHostingSecurity__i13", Icon: Database, title: $t("WebHostingSecurity__t43", "Protected Data"), text: $t("WebHostingSecurity__t44", "Your data stays safe and private."), style: { left: '0%', top: '68%', width: 205 }, delay: 1.5, dir: -7 },
            ].map((c) => (
              <motion.div
                key={c.k}
                className="max-md:hidden absolute z-20 bg-white rounded-2xl shadow-[0_10px_34px_rgba(15,35,51,0.09)] border border-slate-100 p-3.5 flex items-center gap-3"
                style={c.style}
                animate={{ y: [0, c.dir, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: c.delay }}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#14b8a6] to-[#0f766e] flex items-center justify-center shrink-0 shadow-[0_6px_14px_rgba(15,118,110,0.28)]">
                  <CmsIcon k={c.k} icon={c.Icon} size={17} className="text-white" />
                </div>
                <div>
                  <p className="text-caption font-bold text-[#0f2923] leading-tight">{rich(c.title.replace(/<br\s*\/?>/gi, " "))}</p>
                  <p className="text-[10px] text-slate-500 leading-snug mt-0.5">{rich(c.text)}</p>
                </div>
              </motion.div>
            ))}

            {/* Phones: the same five points as a grid, so nothing overlaps the mockup */}
            <div className="md:hidden grid grid-cols-2 gap-2.5 mt-3 w-full max-w-[420px]">
              {[
                { Icon: Lock, k: "WebHostingSecurity__i9", title: $t("WebHostingSecurity__t31", "SSL Encryption"), text: $t("WebHostingSecurity__t32m", "Encrypt every connection<br>with SSL certificates.") },
                { Icon: Server, k: "WebHostingSecurity__i10", title: $t("WebHostingSecurity__t34m", "Firewall<br>Protection"), text: $t("WebHostingSecurity__t36", "Advanced firewall blocks malicious traffic and attacks.") },
                { Icon: Bug, k: "WebHostingSecurity__i11", title: $t("WebHostingSecurity__t37m", "Malware<br>Protection"), text: $t("WebHostingSecurity__t39", "Continuous scanning and monitoring keeps your site clean.") },
                { Icon: Database, k: "WebHostingSecurity__i13", title: $t("WebHostingSecurity__t43", "Protected Data"), text: $t("WebHostingSecurity__t44", "Your data stays safe and private.") },
                { Icon: RefreshCcw, k: "WebHostingSecurity__i12", title: $t("WebHostingSecurity__t40", "Daily Backups"), text: $t("WebHostingSecurity__t41m", "Automatic daily backups<br>so you can recover anytime.") },
              ].map((c, i) => (
                <div key={c.k} className={`rounded-2xl border border-slate-100 bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.06)] ${i === 4 ? "col-span-2 flex items-center gap-3" : ""}`}>
                  <div className={`w-9 h-9 rounded-xl bg-[#0f766e] flex items-center justify-center shrink-0 ${i === 4 ? "" : "mb-2"}`}>
                    <CmsIcon k={c.k} icon={c.Icon} size={16} className="text-white" />
                  </div>
                  <div>
                    <p className="text-caption font-bold text-[#0f2923]">{rich(c.title)}</p>
                    <p className="text-[11px] text-slate-500 leading-snug mt-1">{rich(c.text)}</p>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>
        </div>

        {/* ── Bottom Banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-8 sm:mt-20 bg-[#f8fafc] rounded-3xl p-6 md:p-8 border border-slate-100 flex flex-col xl:flex-row items-center justify-between gap-8"
        >
          {/* Left */}
          <div className="flex items-center gap-5">
            <div className="relative shrink-0">
              <div className="w-16 h-16 rounded-full bg-[#0f766e] flex items-center justify-center shadow-[0_8px_24px_rgba(15,118,110,0.25)]">
                <CmsIcon k="WebHostingSecurity__i14" icon={ShieldCheck} size={28} className="text-white" />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-[#0f766e]/20 scale-125"></div>
              <div className="absolute inset-0 rounded-full border border-[#0f766e]/10 scale-[1.6]"></div>
            </div>
            <div>
              <p className="text-body font-semibold text-[#0f2923] mb-1">
                {rich($t("WebHostingSecurity__t45", "Your website shouldn't need a security expert watching it every minute."))}</p>
              <p className="text-body font-black text-[#0f766e]">{rich($t("WebHostingSecurity__t46m", "We keep watch. <span class=\"text-[#10b981]\">You keep growing.</span>"))}</p>
            </div>
          </div>

          {/* Right feature pills */}
          <div className="flex flex-wrap items-center gap-5 bg-white px-6 py-4 rounded-2xl shadow-sm border border-slate-100">
            {[
              { icon: <CmsIcon k="WebHostingSecurity__i15" icon={MonitorSmartphone} size={18} className="text-[#0f766e]" />, title: $t("WebHostingSecurity__t48", '24/7 Monitoring'), sub: $t("WebHostingSecurity__t49", 'Always watching\nfor threats.') },
              { icon: <CmsIcon k="WebHostingSecurity__i16" icon={Zap} size={18} className="text-[#10b981] fill-[#10b981]" />, title: $t("WebHostingSecurity__t50", 'Instant Alerts'), sub: $t("WebHostingSecurity__t51", 'We act fast and\nkeep you informed.') },
              { icon: <CmsIcon k="WebHostingSecurity__i17" icon={Headset} size={18} className="text-[#0f766e]" />, title: $t("WebHostingSecurity__t52", 'Human Support'), sub: $t("WebHostingSecurity__t53", 'Real people ready\nto help you.') },
            ].map((item, i, arr) => (
              <React.Fragment key={i}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#f0fdfa] flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-caption font-bold text-[#0f2923]">{item.title}</p>
                    <p className="text-[10px] text-slate-500 leading-tight whitespace-pre-line mt-0.5">{item.sub}</p>
                  </div>
                </div>
                {i < arr.length - 1 && <div className="hidden sm:block w-px h-10 bg-slate-100"></div>}
              </React.Fragment>
            ))}
          </div>
        </motion.div>

      </Container>
    </section>
  );
}
