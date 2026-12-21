"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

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

// Smooth 3D Catmull-Rom camera path strictly inside the 9.0m x 6.4m x 3.15m Blender studio
// Mapped from Blender (X, Y, Z) -> Three.js Y-up (X, Z, -Y)
// Keyframe 0 frames the entire studio cleanly (SOLVRA 3D wall sign, workstation, and meeting room all unclipped)
const CAMERA_POS_POINTS = [
  new THREE.Vector3(-2.78, 1.54, 2.86), // Hero: wide balanced architectural shot (unclipped SOLVRA sign + workstation + meeting room)
  new THREE.Vector3(-1.35, 1.34, 0.38), // Interlude 1: Workstation & 3D SOLVRA signage
  new THREE.Vector3(-1.82, 1.24, 0.12), // Interlude 2: Monitor & Laptop close-up
  new THREE.Vector3(-2.45, 1.26, -0.02), // About (Right split): Industrial AI Robot & window daylight
  new THREE.Vector3(-1.25, 1.42, 1.35), // Process: Open studio glide
  new THREE.Vector3(-0.42, 1.38, 1.68), // Pricing: Meeting Room & 75" Analytics TV
  new THREE.Vector3(0.28, 1.50, 2.32), // Elevated Executive Conference Suite
  new THREE.Vector3(-1.95, 1.46, 2.74), // Contact / Footer: Full studio pull-back
];

const CAMERA_LOOK_POINTS = [
  new THREE.Vector3(-0.32, 1.18, -1.65),
  new THREE.Vector3(-2.12, 1.22, -2.18),
  new THREE.Vector3(-2.18, 1.08, -1.68),
  new THREE.Vector3(-3.28, 1.06, -1.85),
  new THREE.Vector3(0.15, 1.26, -2.10),
  new THREE.Vector3(2.24, 1.24, -1.65),
  new THREE.Vector3(1.98, 1.22, -1.72),
  new THREE.Vector3(0.36, 1.26, -1.62),
];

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
  const n = name.toLowerCase();
  if (n.includes("robot")) return "SOLVRA AI ASSISTANT";
  if (n.includes("ws_walldisplay") || n.includes("monitor") || n.includes("laptop")) {
    return "WORKSTATION DISPLAY";
  }
  if (n.includes("meeting_tv") || n.includes("conf_")) return "STRATEGY ANALYTICS SUITE";
  if (n.includes("desklamp") || n.includes("pendant")) return "ARCHITECTURAL LIGHTING";
  if (n.includes("mug_solvra") || n.includes("solvra_text") || n.includes("solvra_hex")) {
    return "SOLVRA BRAND IDENTITY";
  }
  return null;
}

export function StudioCanvas3D({ onLoadProgress, onStudioReady }: StudioCanvas3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [chapterLabel, setChapterLabel] = useState(CHAPTER_LABELS[0].label);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      const testCanvas = document.createElement("canvas");
      const gl =
        testCanvas.getContext("webgl2") ||
        testCanvas.getContext("webgl") ||
        testCanvas.getContext("experimental-webgl");
      if (!gl) {
        setWebglFailed(true);
        onLoadProgress?.(100);
        onStudioReady?.();
        return;
      }

      const isMobile = window.innerWidth < 768;
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: false,
        powerPreference: isMobile ? "default" : "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75));
      renderer.setSize(container.clientWidth, container.clientHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.shadowMap.enabled = !isMobile;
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
    scene.fog = new THREE.FogExp2("#071224", 0.018);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.56;

    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.08,
      60
    );

    // Cinematic ArchViz Lighting Rig
    const hemi = new THREE.HemisphereLight("#eef5ff", "#172030", 0.85);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight("#fff5e8", 2.0);
    sun.position.set(-7.8, 4.9, 1.9);
    sun.target.position.set(1.2, 0.5, -1.2);
    if (renderer.shadowMap.enabled) {
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      sun.shadow.camera.near = 1;
      sun.shadow.camera.far = 22;
      sun.shadow.camera.left = -6;
      sun.shadow.camera.right = 6;
      sun.shadow.camera.top = 5;
      sun.shadow.camera.bottom = -5;
      sun.shadow.bias = -0.0005;
    }
    scene.add(sun);
    scene.add(sun.target);

    const wsLight = new THREE.PointLight("#ffe6c7", 3.0, 7.5, 1.6);
    wsLight.position.set(-2.15, 2.25, -1.55);
    scene.add(wsLight);

    const meetLight = new THREE.PointLight("#ffe6c7", 3.5, 8.5, 1.6);
    meetLight.position.set(2.05, 2.22, -0.55);
    scene.add(meetLight);

    const blueWash = new THREE.PointLight("#2563eb", 1.5, 6.0, 1.7);
    blueWash.position.set(2.2, 2.35, -2.75);
    scene.add(blueWash);

    // Subtle atmospheric daylight motes near West curtain window
    const moteCount = window.innerWidth < 768 ? 24 : 55;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = -4.0 + Math.random() * 6.5;
      motePos[i * 3 + 1] = 0.4 + Math.random() * 2.3;
      motePos[i * 3 + 2] = -2.6 + Math.random() * 4.8;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: "#c8dfff",
      size: 0.018,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // Smooth Catmull-Rom 3D Camera & Target Splines
    const posCurve = new THREE.CatmullRomCurve3(CAMERA_POS_POINTS, false, "catmullrom", 0.5);
    const lookCurve = new THREE.CatmullRomCurve3(CAMERA_LOOK_POINTS, false, "catmullrom", 0.5);

    const interactiveMeshes: THREE.Mesh[] = [];
    const pulseMaterials: THREE.MeshStandardMaterial[] = [];
    let disposed = false;
    let readyTimestamp = 0;

    const loader = new GLTFLoader();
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

    // Motion & Raycast State
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(99, 99);
    const targetPos = posCurve.getPoint(0);
    const targetLook = lookCurve.getPoint(0);
    // Start slightly pulled back for a slow 3.2s cinematic entry dolly-in
    const currentPos = targetPos.clone().add(new THREE.Vector3(-0.35, 0.12, 0.42));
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
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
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

      // Weighty cinematic scroll inertia (2–3.5s silky settle)
      const scrollLerp = isReducedMotion ? 0.18 : 0.038;
      smoothScroll += (targetScroll - smoothScroll) * scrollLerp;
      smoothMouseX += (mouseX - smoothMouseX) * 0.035;
      smoothMouseY += (mouseY - smoothMouseY) * 0.035;

      const clamped = Math.max(0, Math.min(1, smoothScroll));
      posCurve.getPoint(clamped, targetPos);
      lookCurve.getPoint(clamped, targetLook);

      // Slow 3.2s cinematic entry dolly-in upon load
      if (readyTimestamp > 0 && !isReducedMotion) {
        const entryT = Math.min(1, (now - readyTimestamp) / 3200);
        const easeOut = 1 - Math.pow(1 - entryT, 3);
        targetPos.x += (1 - easeOut) * -0.28;
        targetPos.z += (1 - easeOut) * 0.34;
        camera.fov = THREE.MathUtils.lerp(48, 42, easeOut);
        camera.updateProjectionMatrix();
      }

      // Subtle continuous breathing motion + mouse depth parallax
      if (!isReducedMotion) {
        targetPos.y += Math.sin(tSec * 0.45) * 0.018;
        targetPos.x += Math.cos(tSec * 0.32) * 0.014;
        if (window.innerWidth >= 768) {
          targetPos.x += smoothMouseX * 0.16;
          targetPos.y -= smoothMouseY * 0.075;
          targetLook.x += smoothMouseX * 0.08;
        }
      }

      const camLerp = isReducedMotion ? 0.2 : 0.065;
      currentPos.lerp(targetPos, camLerp);
      currentLook.lerp(targetLook, camLerp);
      camera.position.copy(currentPos);
      camera.lookAt(currentLook);

      // Subtle ambient LED & daylight dust motion
      motes.rotation.y = tSec * 0.012;
      const pulse = 1.0 + Math.sin(tSec * 1.4) * 0.18;
      for (let i = 0; i < pulseMaterials.length; i++) {
        pulseMaterials[i].emissiveIntensity = 1.25 * pulse;
      }

      // Throttled 3D Raycast Hover Interaction (desktop only, every 120ms)
      if (
        !isReducedMotion &&
        window.innerWidth >= 1024 &&
        interactiveMeshes.length > 0 &&
        now - lastRaycastTime > 120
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

      // Update UI HUD state only on change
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

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      moteGeo.dispose();
      moteMat.dispose();
      pmrem.dispose();
      envTex.dispose();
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

      {/* Very subtle top-edge gradient solely for navbar contrast; keep the 3D room bright and natural */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,15,30,0.48) 0%, rgba(6,15,30,0.0) 100%)",
        }}
      />

      {/* Minimalist Spatial Camera & Scroll Progress HUD (bottom-right, desktop) */}
      <div className="pointer-events-none fixed bottom-7 right-8 z-20 hidden flex-col items-end gap-2 md:flex">
        {hoveredZone && (
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#60A5FA] transition-opacity duration-500">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
            <span>FOCUS {hoveredZone}</span>
          </div>
        )}
        <div className="flex items-center gap-3">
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
