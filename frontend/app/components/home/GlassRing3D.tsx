"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrthographicCamera } from "@react-three/drei";

/**
 * The shiny glass belt and pedestal of the home hero, in real 3D (three.js).
 *
 * The orthographic camera is set up so the belt lands exactly where the 2D layout expects it on the
 * 1100 x 382 stage: top rim centred at (550, 128) with a 535 x 70 ellipse and a 112 px tall belt.
 * The HTML service cards are laid over it at those positions.
 */
/** Must match the 2D layout in HomeHero.tsx: STAGE, RIM and BAND there. */
export const LAYOUT = { stageH: 392, rimY: 70, rx: 535, ry: 62, band: 150, pedestalY: 300 };
const TILT = Math.asin(LAYOUT.ry / LAYOUT.rx); // camera looks down by this angle (gives the flat ellipse)
export const RING = { radius: LAYOUT.rx, height: LAYOUT.band / Math.cos(TILT), wall: 26 };
/** Symmetric frustum (1 unit = 1 stage px). The scene is moved so the rim lands at y=128 on the stage. */
const FRUSTUM = { left: -550, right: 550, top: LAYOUT.stageH / 2, bottom: -LAYOUT.stageH / 2 };
/** Moves the scene so the top rim's centre lands at rimY on the stage. */
const SHIFT = LAYOUT.rimY + LAYOUT.band - FRUSTUM.top;

/** Cross-section of the belt (a rounded rectangle), turned around the vertical axis. */
function useBeltGeometry() {
  return useMemo(() => {
    const { radius: R, height: H, wall: W } = RING;
    const r = 6;
    const inner = R - W;
    const pts: THREE.Vector2[] = [];
    const corner = (cx: number, cy: number, from: number) => {
      for (let i = 0; i <= 6; i++) {
        const a = from + (i / 6) * (Math.PI / 2);
        pts.push(new THREE.Vector2(cx + Math.cos(a) * r, cy + Math.sin(a) * r));
      }
    };
    corner(R - r, r, -Math.PI / 2); // outer bottom
    corner(R - r, H - r, 0); // outer top
    corner(inner + r, H - r, Math.PI / 2); // inner top
    corner(inner + r, r, Math.PI); // inner bottom
    pts.push(pts[0].clone());
    return new THREE.LatheGeometry(pts, 720);
  }, []);
}

/** Studio lights that only exist in the reflections; they turn slowly so light sweeps over the glass. */
function MovingLights({ still }: { still: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!still && group.current) group.current.rotation.y += dt * 0.35;
  });
  return (
    <group ref={group}>
      <Lightformer form="rect" intensity={5} color="#ffffff" position={[0, 4, -8]} scale={[14, 2.5, 1]} />
      <Lightformer form="rect" intensity={3} color="#e9fff6" position={[-8, 2, 2]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
      <Lightformer form="rect" intensity={3} color="#fff4d6" position={[8, 1, 2]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} />
      <Lightformer form="ring" intensity={2} color="#ffffff" position={[0, 9, 0]} rotation-x={Math.PI / 2} scale={6} />
      <Lightformer form="rect" intensity={1.5} color="#bff5dd" position={[0, -4, 6]} scale={[12, 1.5, 1]} />
    </group>
  );
}

function Scene({ still }: { still: boolean }) {
  const belt = useBeltGeometry();
  const { radius: R, height: H } = RING;
  return (
    <>
      <OrthographicCamera
        makeDefault
        manual
        {...FRUSTUM}
        near={-4000}
        far={4000}
        position={[0, Math.sin(TILT) * 1000, Math.cos(TILT) * 1000]}
        rotation={[-TILT, 0, 0]}
      />
      <ambientLight intensity={0.55} />
      <directionalLight position={[-300, 800, 600]} intensity={1.1} />
      <directionalLight position={[400, 200, 800]} intensity={0.5} color="#fff2cf" />

      <Environment resolution={160} frames={still ? 1 : Infinity} background={false}>
        {/* bright mint studio, so the glass reflects light instead of black */}
        <color attach="background" args={["#e6f7ef"]} />
        <MovingLights still={still} />
      </Environment>

      <group position={[0, -SHIFT * Math.cos(TILT), SHIFT * Math.sin(TILT)]}>
      {/* glass belt: inside surfaces first, then the outside, so the far wall shows through */}
      <mesh geometry={belt} renderOrder={1}>
        <meshPhysicalMaterial
          color="#8edfba"
          emissive="#a3ebcb"
          emissiveIntensity={0.45}
          side={THREE.BackSide}
          transparent
          opacity={0.6}
          roughness={0.06}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={1.4}
          depthWrite={false}
        />
      </mesh>
      <mesh geometry={belt} renderOrder={2}>
        <meshPhysicalMaterial
          color="#b2efd3"
          emissive="#bff3dc"
          emissiveIntensity={0.4}
          side={THREE.FrontSide}
          transparent
          opacity={0.5}
          roughness={0.04}
          metalness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.03}
          specularIntensity={1}
          specularColor="#ffffff"
          ior={1.5}
          envMapIntensity={2.2}
          depthWrite={false}
        />
      </mesh>

      {/* bright polished edges */}
      {[H + 1.5, -1.5].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation-x={Math.PI / 2} renderOrder={3}>
          <torusGeometry args={[R - 3, 3.2, 20, 900]} />
          <meshPhysicalMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.35} roughness={0.05} clearcoat={1} envMapIntensity={2} transparent opacity={0.95} />
        </mesh>
      ))}

      {/* white pedestal with a warm glowing edge */}
      <group position={[0, -(LAYOUT.pedestalY - (LAYOUT.rimY + LAYOUT.band)) / Math.cos(TILT), 0]}>
        <mesh position={[0, -8, 0]}>
          <cylinderGeometry args={[318, 318, 16, 180]} />
          <meshPhysicalMaterial color="#ffffff" emissive="#fff8e6" emissiveIntensity={0.55} roughness={0.12} clearcoat={1} clearcoatRoughness={0.06} envMapIntensity={1.3} />
        </mesh>
        <mesh position={[0, -25, 0]}>
          <cylinderGeometry args={[344, 344, 18, 180]} />
          <meshPhysicalMaterial color="#fbfdfc" emissive="#ffffff" emissiveIntensity={0.35} roughness={0.18} clearcoat={1} clearcoatRoughness={0.08} envMapIntensity={1.2} />
        </mesh>
        <mesh position={[0, -16, 0]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[330, 2.2, 8, 220]} />
          <meshBasicMaterial color="#ffd98a" toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.5, 0]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[316, 1.6, 8, 220]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </mesh>
      </group>
      </group>
    </>
  );
}

export default function GlassRing3D({ still, onReady }: { still: boolean; onReady: () => void }) {
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, 2]}
      // the stage is CSS-scaled: measure the unscaled layout size, not the on-screen one
      resize={{ offsetSize: true }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        onReady();
      }}
      frameloop={still ? "demand" : "always"}
      aria-hidden
    >
      <Scene still={still} />
    </Canvas>
  );
}
