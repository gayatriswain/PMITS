"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { wallProjects, type HeroProject } from "./heroProjects";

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

/** One project as a card: its image, with name and category on a white strip underneath. */
function projectSlide(p: HeroProject, img: HTMLImageElement | undefined, id: string): ProjectSlideDef {
  const accent = p.accent || "#0d9488";
  return {
    id,
    accent,
    bgTint: "#eef5f4",
    title: p.name,
    renderArt: (ctx, W, H) => {
      const x = 26, y = 26, w = W - 52, h = H - 52;
      const footer = 164;
      const imgH = h - footer;
      if (img && img.naturalWidth) {
        const r = Math.max(w / img.naturalWidth, imgH / img.naturalHeight);
        const dw = img.naturalWidth * r, dh = img.naturalHeight * r;
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, w, imgH);
        ctx.clip();
        ctx.drawImage(img, x + (w - dw) / 2, y + (imgH - dh) / 2, dw, dh);
        ctx.restore();
      }
      const top = y + imgH;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(x, top, w, footer);
      ctx.beginPath();
      ctx.arc(x + 52, top + 62, 13, 0, Math.PI * 2);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#0f2340";
      ctx.font = "800 50px Inter, system-ui, sans-serif";
      ctx.fillText(p.name, x + 86, top + 62, w - 126);
      if (p.category) {
        ctx.fillStyle = "#64748b";
        ctx.font = "500 36px Inter, system-ui, sans-serif";
        ctx.fillText(p.category, x + 86, top + 116, w - 126);
      }
    },
  };
}

const MIN_CARDS = 9;

function useSlides(projects: HeroProject[] | undefined) {
  const wall = useMemo(() => wallProjects(projects, MIN_CARDS), [projects]);
  const [imgs, setImgs] = useState<Record<string, HTMLImageElement>>({});
  useEffect(() => {
    for (const p of wall) {
      if (!p.image || imgs[p.image]) continue;
      const im = new Image();
      im.crossOrigin = "anonymous";
      im.onload = () => setImgs((m) => ({ ...m, [p.image!]: im }));
      im.src = p.image;
    }
  }, [wall, imgs]);
  return useMemo(
    () => ({
      defs: wall.map((p, i) => projectSlide(p, p.image ? imgs[p.image] : undefined, `${p.slug}-${i}`)),
      slugs: wall.map((p) => p.slug),
    }),
    [wall, imgs],
  );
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
  const phaseRef = useRef(3.0); // card at index 3 starts in the centre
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

  // a card opens its project's case study
  const select = (idx: number) => window.location.assign(`/portfolio/${slugs[idx]}`);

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
