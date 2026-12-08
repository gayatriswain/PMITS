"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { DRAWN_SCREENS, wallProjects, type HeroProject } from "./heroProjects";

/* ─── Elliptical Concave U-Curve Geometry Constants ─── */
const CURVE_RX = 5.0;
const CURVE_RZ = 4.8;
const CURVE_CZ = 1.75;
const PANEL_CARD_HEIGHT = 1.68;
const CARD_TEX_W = 1024;
const CARD_TEX_H = 740;
const MIRROR_TEX_H = 260;
const TOTAL_TEX_H = CARD_TEX_H + MIRROR_TEX_H;
const PANEL_HEIGHT = PANEL_CARD_HEIGHT * (TOTAL_TEX_H / CARD_TEX_H);
const PANEL_Y_OFFSET = -0.08;
const U_STEP = THREE.MathUtils.degToRad(19.6);
const U_SPAN = THREE.MathUtils.degToRad(18.55);
const SEGMENTS_X = 24;
const SEGMENTS_Y = 4;
const GLIDE_SPEED = 0.34; // Lively continuous showroom glide speed (slots/sec)

type ProjectSlideDef = {
  id: string;
  accent: string;
  bgTint: string;
  title: string;
  renderArt: (ctx: CanvasRenderingContext2D, w: number, h: number) => void;
};

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function createSlideTexture(def: ProjectSlideDef): THREE.CanvasTexture {
  const W = CARD_TEX_W;
  const H = CARD_TEX_H;

  // 1. Render crisp main UI card onto cardCanvas
  const cardCanvas = document.createElement("canvas");
  cardCanvas.width = W;
  cardCanvas.height = H;
  const ctx = cardCanvas.getContext("2d")!;

  ctx.clearRect(0, 0, W, H);

  // Subtle drop aura inside glass frame
  ctx.save();
  drawRoundRect(ctx, 6, 6, W - 12, H - 12, 42);
  ctx.fillStyle = "rgba(255, 255, 255, 0.98)";
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = "rgba(218, 240, 238, 0.95)";
  ctx.stroke();
  ctx.restore();

  // Inner viewport clip
  ctx.save();
  drawRoundRect(ctx, 26, 26, W - 52, H - 52, 30);
  ctx.clip();

  // Light clean base
  ctx.fillStyle = def.bgTint;
  ctx.fillRect(26, 26, W - 52, H - 52);

  // Custom crisp UI mockup for this card
  def.renderArt(ctx, W, H);

  // Subtle top glass sheen overlay
  const sheen = ctx.createLinearGradient(0, 26, W * 0.45, H * 0.65);
  sheen.addColorStop(0, "rgba(255,255,255,0.22)");
  sheen.addColorStop(0.5, "rgba(255,255,255,0.03)");
  sheen.addColorStop(1, "rgba(13,148,136,0.04)");
  ctx.fillStyle = sheen;
  ctx.fillRect(26, 26, W - 52, H - 52);
  ctx.restore();

  // 2. Render vertically-flipped frosted mirror reflection right below the card
  const reflCanvas = document.createElement("canvas");
  reflCanvas.width = W;
  reflCanvas.height = MIRROR_TEX_H;
  const rctx = reflCanvas.getContext("2d")!;

  rctx.save();
  rctx.filter = "blur(1.8px)";
  rctx.translate(0, H);
  rctx.scale(1, -1);
  rctx.drawImage(cardCanvas, 0, 0);
  rctx.restore();

  // Feather reflection smoothly to pure transparent
  rctx.globalCompositeOperation = "destination-in";
  const fadeMask = rctx.createLinearGradient(0, 0, 0, MIRROR_TEX_H - 16);
  fadeMask.addColorStop(0, "rgba(0, 0, 0, 0.34)");
  fadeMask.addColorStop(0.32, "rgba(0, 0, 0, 0.14)");
  fadeMask.addColorStop(0.7, "rgba(0, 0, 0, 0.035)");
  fadeMask.addColorStop(1, "rgba(0, 0, 0, 0)");
  rctx.fillStyle = fadeMask;
  rctx.fillRect(0, 0, W, MIRROR_TEX_H);

  // 3. Composite pure mirror reflection + main card (zero grey lines/slabs)
  const outCanvas = document.createElement("canvas");
  outCanvas.width = W;
  outCanvas.height = TOTAL_TEX_H;
  const octx = outCanvas.getContext("2d")!;
  octx.clearRect(0, 0, W, TOTAL_TEX_H);

  // Pure mirror reflection directly beneath the bottom bezel
  octx.drawImage(reflCanvas, 0, H - 14);

  // Main curved card cleanly layered on top
  octx.drawImage(cardCanvas, 0, 0);

  const texture = new THREE.CanvasTexture(outCanvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

const SLIDE_DEFS: ProjectSlideDef[] = [
  {
    id: "gvs",
    accent: "#0d7f6c",
    bgTint: "#f7fbfa",
    title: "Genuine Verification Services",
    renderArt: (ctx, W, H) => {
      // Soft aqua gradient wash bottom-left
      const g = ctx.createRadialGradient(820, 120, 30, 820, 120, 520);
      g.addColorStop(0, "rgba(153, 246, 228, 0.4)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // Navbar
      ctx.fillStyle = "#0d7f6c";
      ctx.beginPath();
      ctx.arc(92, 92, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 22px system-ui, sans-serif";
      ctx.fillText("G", 83, 100);
      ctx.fillStyle = "#0b2538";
      ctx.font = "800 34px system-ui, sans-serif";
      ctx.fillText("GVS", 128, 103);

      ctx.fillStyle = "#64748b";
      ctx.font = "600 20px system-ui, sans-serif";
      ctx.fillText("Home    About    Services    Contact", 430, 99);

      drawRoundRect(ctx, 810, 68, 148, 46, 23);
      ctx.fillStyle = "#0d7f6c";
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 18px system-ui, sans-serif";
      ctx.fillText("Get Started", 835, 97);

      // Headline
      ctx.fillStyle = "#0b2538";
      ctx.font = "800 54px system-ui, sans-serif";
      ctx.fillText("Genuine", 74, 232);
      ctx.fillText("Verification", 74, 294);
      ctx.fillText("Services", 74, 356);

      ctx.fillStyle = "#475569";
      ctx.font = "500 24px system-ui, sans-serif";
      ctx.fillText("Verification and background screening", 74, 424);
      ctx.fillText("solutions for individuals and businesses.", 74, 460);

      // CTA
      drawRoundRect(ctx, 74, 520, 214, 62, 31);
      ctx.fillStyle = "#0d7f6c";
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 22px system-ui, sans-serif";
      ctx.fillText("Get Started  ->", 102, 558);

      // Architectural glass building on right
      const sky = ctx.createLinearGradient(520, 170, 970, 660);
      sky.addColorStop(0, "#cfe9f2");
      sky.addColorStop(1, "#fef3c7");
      drawRoundRect(ctx, 528, 184, 434, 494, 26);
      ctx.fillStyle = sky;
      ctx.fill();

      // Sunlit glass tower polygon
      ctx.save();
      drawRoundRect(ctx, 528, 184, 434, 494, 26);
      ctx.clip();
      ctx.beginPath();
      ctx.moveTo(570, 678);
      ctx.lineTo(570, 326);
      ctx.lineTo(758, 224);
      ctx.lineTo(942, 304);
      ctx.lineTo(942, 678);
      ctx.closePath();
      const bld = ctx.createLinearGradient(570, 224, 942, 678);
      bld.addColorStop(0, "#0f2e3a");
      bld.addColorStop(0.55, "#1f4e5f");
      bld.addColorStop(1, "#f59e0b");
      ctx.fillStyle = bld;
      ctx.fill();

      // Grid mullions
      ctx.strokeStyle = "rgba(255,255,255,0.35)";
      ctx.lineWidth = 4;
      for (let i = 0; i < 6; i++) {
        const y = 310 + i * 62;
        ctx.beginPath();
        ctx.moveTo(570, y);
        ctx.lineTo(758, y - 55);
        ctx.lineTo(942, y - 10);
        ctx.stroke();
      }
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(758, 224);
      ctx.lineTo(758, 678);
      ctx.stroke();
      ctx.restore();
    },
  },
  {
    id: "diaspora",
    accent: "#f43f5e",
    bgTint: "#fff5f7",
    title: "DiasporaHeart",
    renderArt: (ctx, W, H) => {
      const glow = ctx.createRadialGradient(W / 2, H * 0.65, 30, W / 2, H * 0.65, 420);
      glow.addColorStop(0, "rgba(251, 113, 133, 0.35)");
      glow.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Brand header
      ctx.fillStyle = "#f43f5e";
      ctx.beginPath();
      ctx.arc(260, 128, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 32px system-ui, sans-serif";
      ctx.fillText("♥", 246, 140);
      ctx.fillStyle = "#111827";
      ctx.font = "800 44px system-ui, sans-serif";
      ctx.fillText("DiasporaHeart", 308, 143);

      // Back tilted phone
      ctx.save();
      ctx.translate(650, 460);
      ctx.rotate(0.18);
      drawRoundRect(ctx, -125, -210, 250, 420, 34);
      ctx.fillStyle = "#0f172a";
      ctx.fill();
      drawRoundRect(ctx, -113, -198, 226, 396, 26);
      const p2 = ctx.createLinearGradient(-113, -198, 113, 198);
      p2.addColorStop(0, "#fda4af");
      p2.addColorStop(1, "#e11d48");
      ctx.fillStyle = p2;
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(0, -10, 48, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e11d48";
      ctx.font = "800 54px system-ui, sans-serif";
      ctx.fillText("♥", -20, 8);
      ctx.restore();

      // Front tilted phone
      ctx.save();
      ctx.translate(410, 465);
      ctx.rotate(-0.08);
      drawRoundRect(ctx, -145, -245, 290, 490, 38);
      ctx.fillStyle = "#0f172a";
      ctx.fill();
      drawRoundRect(ctx, -132, -232, 264, 464, 30);
      const p1 = ctx.createLinearGradient(0, -232, 0, 232);
      p1.addColorStop(0, "#fecdd3");
      p1.addColorStop(0.55, "#fb7185");
      p1.addColorStop(1, "#fff1f2");
      ctx.fillStyle = p1;
      ctx.fill();

      // Portrait card inside phone
      drawRoundRect(ctx, -110, -160, 220, 280, 24);
      ctx.fillStyle = "#7c2d12";
      ctx.fill();
      ctx.fillStyle = "#fdba74";
      ctx.beginPath();
      ctx.arc(0, -45, 58, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.fillRect(-52, 28, 104, 72);
      ctx.fillStyle = "#f43f5e";
      ctx.beginPath();
      ctx.arc(0, 152, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 32px system-ui, sans-serif";
      ctx.fillText("♥", -13, 163);
      ctx.restore();
    },
  },
  {
    id: "lifestrong",
    accent: "#0d7f6c",
    bgTint: "#f2fbf8",
    title: "LifeStrong CRM",
    renderArt: (ctx, W, H) => {
      // Header
      ctx.fillStyle = "#0d7f6c";
      ctx.font = "900 44px system-ui, sans-serif";
      ctx.fillText("+", 170, 134);
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 40px system-ui, sans-serif";
      ctx.fillText("LifeStrong CRM", 216, 134);

      // App frame
      drawRoundRect(ctx, 90, 200, W - 180, H - 246, 28);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Sidebar
      drawRoundRect(ctx, 90, 200, 184, H - 246, 28);
      ctx.fillStyle = "#0d5c50";
      ctx.fill();
      ctx.fillRect(230, 200, 44, H - 246);
      for (let i = 0; i < 6; i++) {
        drawRoundRect(ctx, 114, 248 + i * 56, 134, 34, 10);
        ctx.fillStyle = i === 0 ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)";
        ctx.fill();
      }

      // Main grid + calendar schedule
      ctx.fillStyle = "#0f172a";
      ctx.font = "700 28px system-ui, sans-serif";
      ctx.fillText("Patient Appointments & Care", 310, 260);
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 5; c++) {
          drawRoundRect(ctx, 310 + c * 118, 304 + r * 86, 102, 68, 12);
          ctx.fillStyle = (r + c) % 3 === 0 ? "#ccfbf1" : "#f1f5f9";
          ctx.fill();
        }
      }
    },
  },
  {
    id: "praxis",
    accent: "#0f766e",
    bgTint: "#f6fafc",
    title: "Praxis Tracker",
    renderArt: (ctx, W, H) => {
      ctx.fillStyle = "#0f766e";
      ctx.font = "900 44px system-ui, sans-serif";
      ctx.fillText("P", 190, 136);
      ctx.fillStyle = "#0b2538";
      ctx.font = "800 42px system-ui, sans-serif";
      ctx.fillText("Praxis Tracker", 242, 136);

      drawRoundRect(ctx, 92, 198, W - 184, H - 244, 26);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Dark sidebar
      drawRoundRect(ctx, 92, 198, 178, H - 244, 26);
      ctx.fillStyle = "#0f2738";
      ctx.fill();
      ctx.fillRect(230, 198, 40, H - 244);

      const bars = [
        { w: 420, c: "#0d9488" },
        { w: 340, c: "#2563eb" },
        { w: 490, c: "#0ea5e9" },
        { w: 280, c: "#14b8a6" },
        { w: 390, c: "#3b82f6" },
      ];
      bars.forEach((b, idx) => {
        drawRoundRect(ctx, 314, 264 + idx * 72, 570, 42, 14);
        ctx.fillStyle = "#f1f5f9";
        ctx.fill();
        drawRoundRect(ctx, 314, 264 + idx * 72, b.w, 42, 14);
        ctx.fillStyle = b.c;
        ctx.fill();
      });
    },
  },
  {
    id: "medidocx",
    accent: "#4f46e5",
    bgTint: "#f5f7ff",
    title: "MedidocX",
    renderArt: (ctx, W, H) => {
      ctx.fillStyle = "#4f46e5";
      ctx.beginPath();
      ctx.arc(250, 128, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 36px system-ui, sans-serif";
      ctx.fillText("+", 239, 140);
      ctx.fillStyle = "#0b2538";
      ctx.font = "800 44px system-ui, sans-serif";
      ctx.fillText("MedidocX", 302, 142);

      drawRoundRect(ctx, 92, 200, W - 184, H - 246, 26);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 3;
      ctx.stroke();

      // Purple sidebar
      drawRoundRect(ctx, 92, 200, 168, H - 246, 26);
      ctx.fillStyle = "#4338ca";
      ctx.fill();
      ctx.fillRect(220, 200, 40, H - 246);

      // Patient cards
      for (let i = 0; i < 4; i++) {
        drawRoundRect(ctx, 294, 246 + i * 96, 360, 74, 16);
        ctx.fillStyle = i === 0 ? "#eef2ff" : "#f8fafc";
        ctx.fill();
        ctx.fillStyle = "#6366f1";
        ctx.beginPath();
        ctx.arc(334, 283 + i * 96, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#334155";
        ctx.fillRect(374, 270 + i * 96, 190, 14);
        ctx.fillStyle = "#94a3b8";
        ctx.fillRect(374, 294 + i * 96, 130, 10);
      }

      // Diagnostic hologram
      drawRoundRect(ctx, 686, 246, 210, 380, 22);
      ctx.fillStyle = "#eef2ff";
      ctx.fill();
      ctx.strokeStyle = "#818cf8";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(791, 330, 36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(791, 366);
      ctx.lineTo(791, 500);
      ctx.moveTo(736, 412);
      ctx.lineTo(846, 412);
      ctx.moveTo(791, 500);
      ctx.lineTo(754, 588);
      ctx.moveTo(791, 500);
      ctx.lineTo(828, 588);
      ctx.stroke();
    },
  },
  {
    id: "silverwater",
    accent: "#1e293b",
    bgTint: "#f6f5f2",
    title: "Silver Water",
    renderArt: (ctx, W, H) => {
      // Top storefront header
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(26, 26, W - 52, 168);
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(240, 114, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 28px system-ui, sans-serif";
      ctx.fillText("S", 230, 124);
      ctx.fillStyle = "#0f172a";
      ctx.font = "800 44px system-ui, sans-serif";
      ctx.fillText("Silver Water", 286, 128);

      // Warm studio backdrop
      const studio = ctx.createLinearGradient(26, 194, W - 26, H - 26);
      studio.addColorStop(0, "#d6cec2");
      studio.addColorStop(0.65, "#ebe4d8");
      studio.addColorStop(1, "#c7beb1");
      ctx.fillStyle = studio;
      ctx.fillRect(26, 194, W - 52, H - 220);

      // Wooden plinth
      ctx.fillStyle = "#c8b39a";
      ctx.fillRect(210, 520, W - 420, 140);
      ctx.fillStyle = "#e6d8c5";
      ctx.fillRect(210, 504, W - 420, 26);

      // Sleek brushed-steel thermal bottle
      const bottle = ctx.createLinearGradient(462, 260, 562, 504);
      bottle.addColorStop(0, "#94a3b8");
      bottle.addColorStop(0.35, "#f8fafc");
      bottle.addColorStop(0.65, "#cbd5e1");
      bottle.addColorStop(1, "#64748b");
      drawRoundRect(ctx, 466, 288, 92, 218, 22);
      ctx.fillStyle = bottle;
      ctx.fill();
      drawRoundRect(ctx, 486, 248, 52, 42, 10);
      ctx.fillStyle = "#0f172a";
      ctx.fill();

      // Decorative leafy pots
      ctx.fillStyle = "#166534";
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.ellipse(125 + i * 24, 410 - i * 18, 28, 70, -0.25 + i * 0.15, 0, Math.PI * 2);
        ctx.fill();
      }
    },
  },
  {
    id: "dashboard",
    accent: "#0d7f6c",
    bgTint: "#f1f9f9",
    title: "Dashboard",
    renderArt: (ctx, W, H) => {
      // Dark navy left sidebar
      ctx.fillStyle = "#0e293b";
      ctx.fillRect(26, 26, 210, H - 52);
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      drawRoundRect(ctx, 50, 72, 160, 44, 12);
      ctx.fill();
      for (let i = 0; i < 6; i++) {
        drawRoundRect(ctx, 50, 152 + i * 54, 150, 28, 8);
        ctx.fillStyle = "rgba(255,255,255,0.1)";
        ctx.fill();
      }

      ctx.fillStyle = "#0b2538";
      ctx.font = "800 40px system-ui, sans-serif";
      ctx.fillText("Dashboard", 276, 118);

      // Main chart card
      drawRoundRect(ctx, 276, 156, 468, 290, 22);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Area spline wave
      ctx.beginPath();
      ctx.moveTo(304, 396);
      ctx.bezierCurveTo(360, 270, 415, 390, 475, 290);
      ctx.bezierCurveTo(535, 210, 585, 360, 645, 265);
      ctx.bezierCurveTo(680, 235, 705, 315, 722, 295);
      ctx.strokeStyle = "#0d9488";
      ctx.lineWidth = 7;
      ctx.stroke();

      // Donut KPI card on right
      drawRoundRect(ctx, 772, 156, 200, 290, 22);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(872, 304, 64, 0, Math.PI * 2);
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 22;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(872, 304, 64, -Math.PI / 2, Math.PI * 1.15);
      ctx.strokeStyle = "#0d9488";
      ctx.lineWidth = 22;
      ctx.stroke();

      // Bottom metric cards
      for (let i = 0; i < 2; i++) {
        drawRoundRect(ctx, 276 + i * 356, 474, 336, 196, 22);
        ctx.fillStyle = "#ffffff";
        ctx.fill();
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = "#0d9488";
        ctx.fillRect(306 + i * 356, 514, 120, 20);
        ctx.fillStyle = "#e2e8f0";
        ctx.fillRect(306 + i * 356, 558, 250, 14);
        ctx.fillRect(306 + i * 356, 590, 190, 14);
      }
    },
  },
  {
    id: "educlimb",
    accent: "#0d9488",
    bgTint: "#f2fbf9",
    title: "EduClimb LMS",
    renderArt: (ctx, W, H) => {
      ctx.fillStyle = "#0b2538";
      ctx.font = "800 42px system-ui, sans-serif";
      ctx.fillText("EduClimb LMS", 120, 126);

      drawRoundRect(ctx, 90, 178, W - 180, H - 224, 26);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 3;
      ctx.stroke();

      const cards = ["#0d9488", "#0284c7", "#14b8a6"];
      cards.forEach((c, idx) => {
        drawRoundRect(ctx, 130 + idx * 265, 226, 238, 390, 20);
        ctx.fillStyle = "#f8fafc";
        ctx.fill();
        drawRoundRect(ctx, 130 + idx * 265, 226, 238, 120, 20);
        ctx.fillStyle = c;
        ctx.fill();
        ctx.fillStyle = "#334155";
        ctx.fillRect(156 + idx * 265, 384, 172, 18);
        ctx.fillStyle = "#cbd5e1";
        ctx.fillRect(156 + idx * 265, 424, 140, 14);
        drawRoundRect(ctx, 156 + idx * 265, 488, 180, 24, 12);
        ctx.fillStyle = c;
        ctx.fill();
      });
    },
  },
  {
    id: "velore",
    accent: "#0ea5e9",
    bgTint: "#f0f9ff",
    title: "Velore Mobility",
    renderArt: (ctx, W, H) => {
      ctx.fillStyle = "#0b2538";
      ctx.font = "800 42px system-ui, sans-serif";
      ctx.fillText("Velore Mobility", 120, 126);

      drawRoundRect(ctx, 90, 178, W - 180, H - 224, 26);
      ctx.fillStyle = "#0f172a";
      ctx.fill();

      const glow = ctx.createRadialGradient(512, 420, 30, 512, 420, 340);
      glow.addColorStop(0, "rgba(45, 212, 191, 0.38)");
      glow.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(90, 178, W - 180, H - 224);

      ctx.strokeStyle = "#2dd4bf";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(512, 430, 126, Math.PI * 0.85, Math.PI * 2.15);
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 76px system-ui, sans-serif";
      ctx.fillText("94%", 442, 444);
      ctx.fillStyle = "#94a3b8";
      ctx.font = "600 24px system-ui, sans-serif";
      ctx.fillText("FLEET CHARGE", 426, 488);
    },
  },
];

function createCurvedPanelGeometry(): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const cols = SEGMENTS_X + 1;
  const rows = SEGMENTS_Y + 1;
  const vertCount = cols * rows;

  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices: number[] = [];

  for (let iy = 0; iy < rows; iy++) {
    const vNorm = iy / SEGMENTS_Y;
    for (let ix = 0; ix < cols; ix++) {
      const uNorm = ix / SEGMENTS_X;
      const idx = iy * cols + ix;
      uvs[idx * 2] = uNorm;
      uvs[idx * 2 + 1] = vNorm;
    }
  }

  for (let iy = 0; iy < SEGMENTS_Y; iy++) {
    for (let ix = 0; ix < SEGMENTS_X; ix++) {
      const a = iy * cols + ix;
      const b = a + 1;
      const d = (iy + 1) * cols + ix;
      const c = d + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

function updateCurvedPanelGeometry(
  geo: THREE.BufferGeometry,
  uCenter: number,
  uSpan: number,
  height: number
) {
  const posAttr = geo.getAttribute("position") as THREE.BufferAttribute;
  const normAttr = geo.getAttribute("normal") as THREE.BufferAttribute;
  const cols = SEGMENTS_X + 1;
  const rows = SEGMENTS_Y + 1;

  for (let ix = 0; ix < cols; ix++) {
    const t = ix / SEGMENTS_X - 0.5;
    const u = uCenter + t * uSpan;
    const sinU = Math.sin(u);
    const cosU = Math.cos(u);

    const x = CURVE_RX * sinU;
    const z = CURVE_CZ - CURVE_RZ * cosU;

    // Inward concave normal along the elliptical cylinder
    let nx = -CURVE_RZ * sinU;
    let nz = CURVE_RX * cosU;
    const invLen = 1 / Math.hypot(nx, nz);
    nx *= invLen;
    nz *= invLen;

    for (let iy = 0; iy < rows; iy++) {
      const yNorm = iy / SEGMENTS_Y - 0.5;
      const y = yNorm * height + PANEL_Y_OFFSET;
      const idx = iy * cols + ix;
      posAttr.setXYZ(idx, x, y, z);
      normAttr.setXYZ(idx, nx, 0, nz);
    }
  }

  posAttr.needsUpdate = true;
  normAttr.needsUpdate = true;
  geo.computeBoundingSphere();
}

function CurvedPanel({
  slotIndex,
  total,
  phaseRef,
  textures,
  onSelect,
}: {
  slotIndex: number;
  total: number;
  phaseRef: React.MutableRefObject<number>;
  textures: THREE.CanvasTexture[];
  onSelect: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshBasicMaterial>(null);
  const geo = useMemo(() => createCurvedPanelGeometry(), []);

  useEffect(() => {
    return () => {
      geo.dispose();
    };
  }, [geo]);

  useFrame(() => {
    const N = total;
    const rawRel = ((slotIndex - phaseRef.current) % N + N) % N;
    const rel = rawRel > N / 2 ? rawRel - N : rawRel; // [-N/2, +N/2] around center

    const uCenter = rel * U_STEP;
    const absU = Math.abs(uCenter);

    // Smooth opacity fade right past outer hero edges so wrap-around is seamless
    const fadeStart = THREE.MathUtils.degToRad(66);
    const fadeEnd = THREE.MathUtils.degToRad(84);
    const opacity =
      absU <= fadeStart
        ? 1
        : Math.max(0, 1 - (absU - fadeStart) / (fadeEnd - fadeStart));

    if (meshRef.current) {
      meshRef.current.visible = opacity > 0.01;
    }
    if (matRef.current) {
      matRef.current.opacity = opacity;
    }
    if (opacity > 0.01) {
      updateCurvedPanelGeometry(geo, uCenter, U_SPAN, PANEL_HEIGHT);
    }
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geo}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <meshBasicMaterial
        ref={matRef}
        map={textures[slotIndex]}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </mesh>
  );
}

/** A featured project without a drawn screen: its image filling the card, with its name on a chip. */
function imageSlide(p: HeroProject, img: HTMLImageElement | undefined, id: string): ProjectSlideDef {
  const accent = p.accent || "#0d9488";
  return {
    id,
    accent,
    bgTint: "#f2f7f6",
    title: p.name,
    renderArt: (ctx, W, H) => {
      const x = 26, y = 26, w = W - 52, h = H - 52;
      if (img && img.naturalWidth) {
        const r = Math.max(w / img.naturalWidth, h / img.naturalHeight);
        const dw = img.naturalWidth * r, dh = img.naturalHeight * r;
        ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
      }
      // name chip
      ctx.font = "700 30px Inter, system-ui, sans-serif";
      const tw = Math.min(ctx.measureText(p.name).width, w - 140);
      drawRoundRect(ctx, x + 24, y + 24, tw + 76, 54, 27);
      ctx.fillStyle = "rgba(255,255,255,0.95)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 52, y + 51, 9, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.fillStyle = "#0f2340";
      ctx.textBaseline = "middle";
      ctx.fillText(p.name, x + 72, y + 52, w - 140);
    },
  };
}

/** Cards of the wall: the featured projects (drawn screen when the design has one), else the designed set. */
function useSlides(projects: HeroProject[] | undefined) {
  const wall = useMemo(() => wallProjects(projects, SLIDE_DEFS.length), [projects]);
  const [imgs, setImgs] = useState<Record<string, HTMLImageElement>>({});
  useEffect(() => {
    for (const p of wall) {
      if (DRAWN_SCREENS[p.slug] || !p.image || imgs[p.image]) continue;
      const im = new Image();
      im.crossOrigin = "anonymous";
      im.onload = () => setImgs((m) => ({ ...m, [p.image!]: im }));
      im.src = p.image;
    }
  }, [wall, imgs]);
  return useMemo(() => {
    if (!wall.length) return { defs: SLIDE_DEFS, slugs: SLIDE_DEFS.map(() => "") };
    const defs = wall.map((p, i) => {
      const drawn = DRAWN_SCREENS[p.slug] && SLIDE_DEFS.find((d) => d.id === DRAWN_SCREENS[p.slug].slide);
      if (drawn) return { ...drawn, id: `${p.slug}-${i}`, title: p.name, accent: p.accent || drawn.accent };
      return imageSlide(p, p.image ? imgs[p.image] : undefined, `${p.slug}-${i}`);
    });
    return { defs, slugs: wall.map((p) => p.slug) };
  }, [wall, imgs]);
}

function ShowcaseScene({
  paused,
  still,
  projects,
}: {
  paused: boolean;
  still: boolean;
  projects?: HeroProject[];
}) {
  const phaseRef = useRef(3.0); // Centers Praxis Tracker (index 3) between GVS .. Dashboard
  const { defs, slugs } = useSlides(projects);
  const textures = useMemo(() => defs.map((d) => createSlideTexture(d)), [defs]);

  useEffect(() => {
    return () => {
      textures.forEach((t) => t.dispose());
    };
  }, [textures]);

  useFrame(({ camera, size }, delta) => {
    const persp = camera as THREE.PerspectiveCamera;
    const aspect = Math.max(1.6, size.width / Math.max(1, size.height));
    const targetFov = THREE.MathUtils.radToDeg(2 * Math.atan(1.76 / aspect));
    if (Math.abs(persp.fov - targetFov) > 0.1) {
      persp.fov = targetFov;
      persp.updateProjectionMatrix();
    }

    camera.position.set(0, 0.06, 2.08);
    camera.lookAt(0, -0.2, -2.5);
    if (!paused && !still) {
      phaseRef.current += Math.min(delta, 0.05) * GLIDE_SPEED;
    }
  });

  // a featured project's card opens its case study; the designed set scrolls to the grid
  const select = (idx: number) => {
    if (slugs[idx]) window.location.assign(`/portfolio/${slugs[idx]}`);
    else document.getElementById("portfolio-grid")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <group>
      {defs.map((slide, idx) => (
        <CurvedPanel
          key={slide.id}
          slotIndex={idx}
          total={defs.length}
          phaseRef={phaseRef}
          textures={textures}
          onSelect={() => select(idx)}
        />
      ))}
    </group>
  );
}

export default function PortfolioStage3D({
  still,
  onReady,
  projects,
}: {
  still: boolean;
  onReady: () => void;
  projects?: HeroProject[];
}) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="relative h-full w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Canvas
        className="!absolute inset-0"
        dpr={[1, 2]}
        resize={{ offsetSize: true }}
        camera={{ fov: 72, near: 0.1, far: 40, position: [0, 0.08, 2.08] }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          onReady();
        }}
        frameloop={still ? "demand" : "always"}
      >
        <ShowcaseScene paused={paused} still={still} projects={projects} />
      </Canvas>
    </div>
  );
}
