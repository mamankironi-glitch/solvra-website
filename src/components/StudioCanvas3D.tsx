"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

export type QualityTier = "high" | "balanced" | "performance";

interface StudioCanvas3DProps {
  onLoadProgress?: (pct: number) => void;
  onStudioReady?: () => void;
}

const CHAPTER_LABELS = [
  { t: 0.0, label: "01  STUDIO OVERVIEW" },
  { t: 0.16, label: "02  WORKSTATION DESIGN" },
  { t: 0.31, label: "03  DEVELOPMENT SUITE" },
  { t: 0.45, label: "04  AI & DIGITAL EXPERIENCE" },
  { t: 0.58, label: "05  ARCHITECTURAL SPACE" },
  { t: 0.72, label: "06  STRATEGY & MEETING ROOM" },
  { t: 0.86, label: "07  EXECUTIVE SUITE" },
  { t: 1.0, label: "08  STUDIO ENTRANCE" },
];

// Desktop & Tablet Landscape Camera Spline (9.0m x 6.4m x 3.15m interior)
const DESKTOP_POS_POINTS = [
  new THREE.Vector3(-2.78, 1.54, 2.86), // Hero: wide balanced architectural shot
  new THREE.Vector3(-1.35, 1.34, 0.38), // Interlude 1: Workstation & 3D SOLVRA signage
  new THREE.Vector3(-1.82, 1.24, 0.12), // Interlude 2: Monitor & Laptop close-up
  new THREE.Vector3(-2.45, 1.26, -0.02), // About: Industrial AI Robot & window daylight
  new THREE.Vector3(-1.25, 1.42, 1.35), // Process: Open studio glide
  new THREE.Vector3(-0.42, 1.38, 1.68), // Pricing: Meeting Room & 75" Analytics TV
  new THREE.Vector3(0.28, 1.50, 2.32), // Executive Conference Suite
  new THREE.Vector3(-1.95, 1.46, 2.74), // Contact / Footer: Full studio pull-back
];

const DESKTOP_LOOK_POINTS = [
  new THREE.Vector3(-0.32, 1.18, -1.65),
  new THREE.Vector3(-2.12, 1.22, -2.18),
  new THREE.Vector3(-2.18, 1.08, -1.68),
  new THREE.Vector3(-3.28, 1.06, -1.85),
  new THREE.Vector3(0.15, 1.26, -2.10),
  new THREE.Vector3(2.24, 1.24, -1.65),
  new THREE.Vector3(1.98, 1.22, -1.72),
  new THREE.Vector3(0.36, 1.26, -1.62),
];

// Dedicated Portrait / Smartphone Camera Spline (prevents horizontal cropping on 390x844 & 360x800)
const PORTRAIT_POS_POINTS = [
  new THREE.Vector3(-1.85, 1.62, 2.92), // Hero: centered studio depth
  new THREE.Vector3(-1.45, 1.38, 0.85), // Workstation & 3D SOLVRA sign
  new THREE.Vector3(-2.05, 1.28, 0.45), // Monitor & Laptop
  new THREE.Vector3(-2.45, 1.28, 0.35), // AI Assistant & Window
  new THREE.Vector3(-0.65, 1.48, 1.85), // Studio Center
  new THREE.Vector3(0.35, 1.45, 2.25), // Meeting Room
  new THREE.Vector3(0.75, 1.52, 2.48), // Conference Table
  new THREE.Vector3(-1.20, 1.54, 2.85), // Pull-back
];

const PORTRAIT_LOOK_POINTS = [
  new THREE.Vector3(-0.45, 1.12, -1.65),
  new THREE.Vector3(-2.15, 1.20, -2.10),
  new THREE.Vector3(-2.15, 1.05, -1.65),
  new THREE.Vector3(-3.25, 1.06, -1.85),
  new THREE.Vector3(0.35, 1.22, -1.95),
  new THREE.Vector3(2.05, 1.22, -1.65),
  new THREE.Vector3(1.95, 1.18, -1.65),
  new THREE.Vector3(0.15, 1.20, -1.65),
];

function detectQualityTier(gl: WebGLRenderingContext | WebGL2RenderingContext): QualityTier {
  const w = window.innerWidth;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (w < 768 || reduced || nav.connection?.saveData) {
    return "performance";
  }

  let rendererStr = "";
  try {
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    if (dbg) {
      rendererStr = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "").toLowerCase();
    }
  } catch {
    // ignore
  }

  const isSoftware = /swiftshader|llvmpipe|software|microsoft basic/.test(rendererStr);
  if (isSoftware) return "performance";

  const isDiscreteGpu = /nvidia|rtx|gtx|radeon rx|apple m[1-9]|arc /.test(rendererStr);
  const cores = navigator.hardwareConcurrency || 4;
  const mem = nav.deviceMemory || 4;

  if (w >= 1200 && (isDiscreteGpu || (cores >= 8 && mem >= 8))) {
    return "high";
  }
  return "balanced";
}

function getChapterLabel(progress: number): string {
  let label = CHAPTER_LABELS[0].label;
  for (let i = 0; i < CHAPTER_LABELS.length; i++) {
    if (progress >= CHAPTER_LABELS[i].t - 0.05) {
      label = CHAPTER_LABELS[i].label;
    }
  }
  return label;
}

function classifyInteractiveMesh(name: string): string | null {
  if (name.startsWith("Interactive_Robot")) return "SOLVRA AI ASSISTANT";
  if (name.startsWith("Interactive_Workstation")) return "WORKSTATION DISPLAY";
  if (name.startsWith("Interactive_Meeting")) return "STRATEGY ANALYTICS SUITE";
  if (name.startsWith("Interactive_Signage")) return "SOLVRA BRAND IDENTITY";
  return null;
}

export function StudioCanvas3D({ onLoadProgress, onStudioReady }: StudioCanvas3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [chapterLabel, setChapterLabel] = useState(CHAPTER_LABELS[0].label);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [qualityTier, setQualityTier] = useState<QualityTier>("balanced");

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    let tier: QualityTier = "balanced";

    try {
      const testCanvas = document.createElement("canvas");
      const gl = (testCanvas.getContext("webgl2") ||
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl")) as
        | WebGLRenderingContext
        | WebGL2RenderingContext
        | null;
      if (!gl) {
        setWebglFailed(true);
        onLoadProgress?.(100);
        onStudioReady?.();
        return;
      }

      tier = detectQualityTier(gl);
      setQualityTier(tier);

      const dprCap = tier === "high" ? 1.75 : tier === "balanced" ? 1.35 : 1.15;
      renderer = new THREE.WebGLRenderer({
        antialias: tier !== "performance",
        alpha: false,
        powerPreference: tier === "performance" ? "default" : "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.04;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.shadowMap.enabled = tier !== "performance";
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      container.appendChild(renderer.domElement);
    } catch {
      setWebglFailed(true);
      onLoadProgress?.(100);
      onStudioReady?.();
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#050c18");
    scene.fog = new THREE.FogExp2("#071224", 0.015);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.035).texture;
    scene.environment = envTex;
    scene.environmentIntensity = tier === "high" ? 0.68 : 0.56;

    const aspect = container.clientWidth / Math.max(1, container.clientHeight);
    const isPortraitInitial = aspect < 1.0;
    const camera = new THREE.PerspectiveCamera(
      isPortraitInitial ? 56 : 46,
      aspect,
      0.08,
      60
    );

    // AAA-Inspired Architectural Lighting Rig
    const hemi = new THREE.HemisphereLight("#eef5ff", "#1a2333", 0.88);
    scene.add(hemi);

    // Primary Crisp Sunbeam through West Curtain Window (X = -4.5)
    const sun = new THREE.DirectionalLight("#fff6eb", 2.15);
    sun.position.set(-7.8, 4.9, 1.9);
    sun.target.position.set(1.2, 0.5, -1.2);
    if (renderer.shadowMap.enabled) {
      const shadowRes = tier === "high" ? 2048 : 1024;
      sun.castShadow = true;
      sun.shadow.mapSize.set(shadowRes, shadowRes);
      sun.shadow.camera.near = 1;
      sun.shadow.camera.far = 22;
      sun.shadow.camera.left = -6;
      sun.shadow.camera.right = 6;
      sun.shadow.camera.top = 5;
      sun.shadow.camera.bottom = -5;
      sun.shadow.bias = -0.0004;
      sun.shadow.normalBias = 0.018;
    }
    scene.add(sun);
    scene.add(sun.target);

    // Cool Sky Fill from West Window
    const skyFill = new THREE.DirectionalLight("#cfe4ff", 0.55);
    skyFill.position.set(-5.5, 2.2, 0.0);
    scene.add(skyFill);

    // Warm-White Interior Linear Pendant Lights (3400K)
    const wsLight = new THREE.PointLight("#ffe6c7", 3.1, 7.8, 1.6);
    wsLight.position.set(-2.15, 2.25, -1.55);
    scene.add(wsLight);

    const meetLight = new THREE.PointLight("#ffe6c7", 3.6, 8.8, 1.6);
    meetLight.position.set(2.05, 2.22, -0.55);
    scene.add(meetLight);

    // Subtle Electric-Blue Edge Wash on North Navy Feature Wall
    const blueWash = new THREE.PointLight("#2563eb", 1.35, 6.0, 1.7);
    blueWash.position.set(2.2, 2.35, -2.75);
    scene.add(blueWash);

    // Subtle Daylight Motes (disabled in performance tier)
    const moteCount = tier === "high" ? 55 : tier === "balanced" ? 28 : 0;
    let motes: THREE.Points | null = null;
    let moteGeo: THREE.BufferGeometry | null = null;
    let moteMat: THREE.PointsMaterial | null = null;
    if (moteCount > 0) {
      const motePos = new Float32Array(moteCount * 3);
      for (let i = 0; i < moteCount; i++) {
        motePos[i * 3] = -4.0 + Math.random() * 6.5;
        motePos[i * 3 + 1] = 0.4 + Math.random() * 2.3;
        motePos[i * 3 + 2] = -2.6 + Math.random() * 4.8;
      }
      moteGeo = new THREE.BufferGeometry();
      moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
      moteMat = new THREE.PointsMaterial({
        color: "#d4e6ff",
        size: 0.016,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
      });
      motes = new THREE.Points(moteGeo, moteMat);
      scene.add(motes);
    }

    // Optional Post-Processing Composer for High Tier (subtle restrained bloom on LEDs only)
    let composer: EffectComposer | null = null;
    if (tier === "high") {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(
        new THREE.Vector2(container.clientWidth, container.clientHeight),
        0.16, // very restrained strength
        0.42,
        0.92 // high threshold so walls/white surfaces never glow
      );
      composer.addPass(bloom);
      composer.addPass(new OutputPass());
    }

    // Dual Catmull-Rom Splines (Landscape vs Portrait)
    const desktopPosCurve = new THREE.CatmullRomCurve3(DESKTOP_POS_POINTS, false, "catmullrom", 0.5);
    const desktopLookCurve = new THREE.CatmullRomCurve3(DESKTOP_LOOK_POINTS, false, "catmullrom", 0.5);
    const portraitPosCurve = new THREE.CatmullRomCurve3(PORTRAIT_POS_POINTS, false, "catmullrom", 0.5);
    const portraitLookCurve = new THREE.CatmullRomCurve3(PORTRAIT_LOOK_POINTS, false, "catmullrom", 0.5);

    const interactiveMeshes: THREE.Mesh[] = [];
    const pulseMaterials: THREE.MeshStandardMaterial[] = [];
    let disposed = false;
    let readyTimestamp = 0;

    // Local Draco + GLTFLoader
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/");
    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    loader.load(
      "/models/solvra_workspace.glb",
      (gltf) => {
        if (disposed) return;
        const root = gltf.scene;
        root.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            if (renderer.shadowMap.enabled) {
              obj.castShadow = !obj.name.includes("Floor") && !obj.name.includes("Ceiling");
              obj.receiveShadow = true;
            }
            const mat = obj.material as THREE.MeshStandardMaterial;
            if (mat && mat.isMeshStandardMaterial) {
              if (mat.name === "Mat_Glass_Arch") {
                mat.transparent = true;
                mat.opacity = 0.22;
                mat.roughness = 0.05;
                mat.metalness = 0.1;
              }
              if (mat.name === "Mat_Blind_SolarScreen") {
                mat.transparent = true;
                mat.opacity = 0.72;
              }
              if (mat.name === "Mat_LED_ElectricBlue") {
                pulseMaterials.push(mat);
              }
              // Ensure crisp anisotropic texture filtering on wood & concrete
              if (mat.map) {
                mat.map.anisotropy = tier === "high" ? 8 : 4;
              }
            }
            if (classifyInteractiveMesh(obj.name)) {
              interactiveMeshes.push(obj);
            }
          }
        });
        scene.add(root);
        readyTimestamp = performance.now();
        setIsReady(true);
        onLoadProgress?.(100);
        onStudioReady?.();
      },
      (progress) => {
        if (progress.total > 0) {
          const pct = Math.min(98, Math.round((progress.loaded / progress.total) * 100));
          onLoadProgress?.(pct);
        }
      },
      (err) => {
        console.error("SOLVRA 3D GLB load error:", err);
        if (!disposed) {
          setWebglFailed(true);
          onLoadProgress?.(100);
          onStudioReady?.();
        }
      }
    );

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    const activePosCurve = () =>
      container.clientWidth < container.clientHeight ? portraitPosCurve : desktopPosCurve;
    const activeLookCurve = () =>
      container.clientWidth < container.clientHeight ? portraitLookCurve : desktopLookCurve;

    const targetPos = activePosCurve().getPoint(0);
    const targetLook = activeLookCurve().getPoint(0);
    const currentPos = targetPos.clone().add(new THREE.Vector3(-0.30, 0.10, 0.36));
    const currentLook = targetLook.clone();

    let targetScroll = 0;
    let smoothScroll = 0;
    let mouseX = 0;
    let mouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let lastLabel = CHAPTER_LABELS[0].label;
    let lastHoverZone: string | null = null;
    let lastPctInt = -1;
    let lastRaycastTime = 0;

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    const onPointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      pointerNdc.x = mouseX;
      pointerNdc.y = -mouseY;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.fov = w < h ? 56 : 42;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer?.setSize(w, h);
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const tSec = now * 0.001;
      const scrollLerp = isReducedMotion ? 0.18 : 0.042;
      smoothScroll += (targetScroll - smoothScroll) * scrollLerp;
      smoothMouseX += (mouseX - smoothMouseX) * 0.035;
      smoothMouseY += (mouseY - smoothMouseY) * 0.035;

      const clamped = Math.max(0, Math.min(1, smoothScroll));
      const pCurve = activePosCurve();
      const lCurve = activeLookCurve();
      pCurve.getPoint(clamped, targetPos);
      lCurve.getPoint(clamped, targetLook);

      if (readyTimestamp > 0 && !isReducedMotion) {
        const entryT = Math.min(1, (now - readyTimestamp) / 3000);
        const easeOut = 1 - Math.pow(1 - entryT, 3);
        targetPos.x += (1 - easeOut) * -0.22;
        targetPos.z += (1 - easeOut) * 0.28;
        const baseFov = container.clientWidth < container.clientHeight ? 56 : 42;
        camera.fov = THREE.MathUtils.lerp(baseFov + 4, baseFov, easeOut);
        camera.updateProjectionMatrix();
      }

      if (!isReducedMotion) {
        targetPos.y += Math.sin(tSec * 0.42) * 0.014;
        targetPos.x += Math.cos(tSec * 0.30) * 0.010;
        if (window.innerWidth >= 1024) {
          targetPos.x += smoothMouseX * 0.14;
          targetPos.y -= smoothMouseY * 0.06;
          targetLook.x += smoothMouseX * 0.07;
        }
      }

      const camLerp = isReducedMotion ? 0.2 : 0.07;
      currentPos.lerp(targetPos, camLerp);
      currentLook.lerp(targetLook, camLerp);
      camera.position.copy(currentPos);
      camera.lookAt(currentLook);

      if (motes) {
        motes.rotation.y = tSec * 0.01;
      }
      const pulse = 1.0 + Math.sin(tSec * 1.4) * 0.15;
      for (let i = 0; i < pulseMaterials.length; i++) {
        pulseMaterials[i].emissiveIntensity = 1.2 * pulse;
      }

      if (
        !isReducedMotion &&
        window.innerWidth >= 1024 &&
        interactiveMeshes.length > 0 &&
        now - lastRaycastTime > 140
      ) {
        lastRaycastTime = now;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes, false);
        const zone = hits.length > 0 ? classifyInteractiveMesh(hits[0].object.name) : null;
        if (zone !== lastHoverZone) {
          lastHoverZone = zone;
          setHoveredZone(zone);
        }
      }

      const nextLabel = getChapterLabel(clamped);
      if (nextLabel !== lastLabel) {
        lastLabel = nextLabel;
        setChapterLabel(nextLabel);
      }
      const pctInt = Math.round(clamped * 100);
      if (pctInt !== lastPctInt) {
        lastPctInt = pctInt;
        setScrollPct(pctInt);
      }

      if (composer) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      dracoLoader.dispose();
      moteGeo?.dispose();
      moteMat?.dispose();
      composer?.dispose();
      pmrem.dispose();
      envTex.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) {
            if (!m) continue;
            for (const key of Object.keys(m)) {
              const val = (m as unknown as Record<string, unknown>)[key];
              if (val && typeof val === "object" && "isTexture" in val) {
                (val as THREE.Texture).dispose();
              }
            }
            m.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onLoadProgress, onStudioReady]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#050c18]" aria-hidden="true">
      {/* Instant photorealistic 4K-derived fallback poster */}
      <img
        src="/studio-fallback.jpg"
        alt=""
        className={`h-full w-full object-cover transition-opacity duration-[1600ms] ease-out ${
          isReady && !webglFailed ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Live Interactive Blender 3D WebGL Canvas */}
      {!webglFailed && (
        <div
          ref={mountRef}
          className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Top-edge gradient solely for navbar legibility */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,15,30,0.48) 0%, rgba(6,15,30,0.0) 100%)",
        }}
      />

      {/* Minimalist Spatial Camera & Adaptive Quality HUD (bottom-right, desktop) */}
      <div className="pointer-events-none fixed bottom-7 right-8 z-20 hidden flex-col items-end gap-2 md:flex">
        {hoveredZone && (
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#60A5FA] transition-opacity duration-500">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
            <span>FOCUS {hoveredZone}</span>
          </div>
        )}
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            {qualityTier}
          </span>
          <span className="h-2.5 w-[1px] bg-white/20" />
          <span className="font-mono text-[10px] tracking-[0.22em] text-white/60">
            {webglFailed ? "STUDIO 4K" : chapterLabel}
          </span>
          <div className="h-[1px] w-16 bg-white/20">
            <div
              className="h-full bg-[#3B82F6] transition-all duration-300"
              style={{ width: `${Math.max(4, scrollPct)}%` }}
            />
          </div>
          <span className="w-7 text-right font-mono text-[10px] tracking-[0.14em] text-white/50">
            {String(scrollPct).padStart(2, "0")}%
          </span>
        </div>
      </div>
    </div>
  );
}
