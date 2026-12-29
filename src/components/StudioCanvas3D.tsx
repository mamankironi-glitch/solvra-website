"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

const FilmicGradingShader = {
  uniforms: {
    tDiffuse: { value: null },
    uContrast: { value: 1.045 },
    uVignette: { value: 0.10 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uContrast;
    uniform float uVignette;
    varying vec2 vUv;
    void main() {
      vec4 col = texture2D(tDiffuse, vUv);
      // Subtle filmic S-curve contrast & clean architectural split-tone
      col.rgb = (col.rgb - 0.5) * uContrast + 0.5;
      float luma = dot(col.rgb, vec3(0.2126, 0.7152, 0.0722));
      float shadowMask = 1.0 - smoothstep(0.0, 0.45, luma);
      col.rgb += vec3(-0.004, 0.0, 0.007) * shadowMask;
      // Subtle radial vignette
      float dist = distance(vUv, vec2(0.5));
      float vig = 1.0 - smoothstep(0.45, 0.95, dist) * uVignette;
      col.rgb *= vig;
      gl_FragColor = vec4(max(col.rgb, 0.0), col.a);
    }
  `,
};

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
  new THREE.Vector3(-2.78, 1.54, 2.86),
  new THREE.Vector3(-1.35, 1.34, 0.38),
  new THREE.Vector3(-1.82, 1.24, 0.12),
  new THREE.Vector3(-2.45, 1.26, -0.02),
  new THREE.Vector3(-1.25, 1.42, 1.35),
  new THREE.Vector3(-0.42, 1.38, 1.68),
  new THREE.Vector3(0.28, 1.50, 2.32),
  new THREE.Vector3(-1.95, 1.46, 2.74),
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

// Dedicated Portrait / Smartphone Camera Spline
const PORTRAIT_POS_POINTS = [
  new THREE.Vector3(-1.85, 1.62, 2.92),
  new THREE.Vector3(-1.45, 1.38, 0.85),
  new THREE.Vector3(-2.05, 1.28, 0.45),
  new THREE.Vector3(-2.45, 1.28, 0.35),
  new THREE.Vector3(-0.65, 1.48, 1.85),
  new THREE.Vector3(0.35, 1.45, 2.25),
  new THREE.Vector3(0.75, 1.52, 2.48),
  new THREE.Vector3(-1.20, 1.54, 2.85),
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

/**
 * Generate a physically grounded architectural equirectangular IBL environment map:
 * - Soft neutral-warm ceiling bounce
 * - Cool daylight window glow on -X
 * - Dark slate floor absorption so dark navy walls & concrete floors keep rich contrast
 */
function createArchitecturalIBL(pmrem: THREE.PMREMGenerator): THREE.Texture {
  const w = 128;
  const h = 64;
  const data = new Uint8Array(w * h * 4);

  for (let y = 0; y < h; y++) {
    const v = y / (h - 1); // 0 = bottom (-Y), 1 = top (+Y)
    const theta = (1 - v) * Math.PI;
    const ny = Math.cos(theta);

    for (let x = 0; x < w; x++) {
      const u = x / (w - 1);
      const phi = (u - 0.5) * Math.PI * 2;
      const nx = Math.sin(theta) * Math.cos(phi);

      // Base architectural gradient: grounded dark floor -> neutral walls -> soft warm ceiling
      let r = 0.24;
      let g = 0.26;
      let b = 0.30;

      if (ny > 0.15) {
        // Upper hemisphere / ceiling
        const t = Math.min(1, (ny - 0.15) / 0.85);
        r = 0.28 + 0.36 * t;
        g = 0.30 + 0.35 * t;
        b = 0.34 + 0.32 * t;
      } else if (ny < -0.1) {
        // Lower hemisphere / grounded concrete floor bounce
        const t = Math.min(1, (-ny - 0.1) / 0.9);
        r = 0.22 * (1 - t * 0.72);
        g = 0.24 * (1 - t * 0.72);
        b = 0.27 * (1 - t * 0.70);
      }

      // Cool natural daylight window highlight on -X side
      if (nx < -0.35 && ny > -0.25 && ny < 0.75) {
        const win = Math.pow(Math.min(1, (-nx - 0.35) / 0.65), 1.6);
        r += win * 0.32;
        g += win * 0.38;
        b += win * 0.48;
      }

      const idx = (y * w + x) * 4;
      data[idx] = Math.min(255, Math.round(r * 255));
      data[idx + 1] = Math.min(255, Math.round(g * 255));
      data[idx + 2] = Math.min(255, Math.round(b * 255));
      data[idx + 3] = 255;
    }
  }

  const eqTex = new THREE.DataTexture(data, w, h, THREE.RGBAFormat);
  eqTex.mapping = THREE.EquirectangularReflectionMapping;
  eqTex.colorSpace = THREE.SRGBColorSpace;
  eqTex.needsUpdate = true;

  const envRT = pmrem.fromEquirectangular(eqTex);
  eqTex.dispose();
  return envRT.texture;
}

/**
 * Inject subtle Fresnel-based rim lighting on hero & furniture contours (never flat or neon).
 */
function applyFresnelRimShader(mat: THREE.MeshStandardMaterial, strength = 0.10) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uRimStrength = { value: strength };
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying vec3 vWorldNormalRim;"
      )
      .replace(
        "#include <worldpos_vertex>",
        "#include <worldpos_vertex>\nvWorldNormalRim = normalize(mat3(modelMatrix) * objectNormal);"
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\nuniform float uRimStrength;\nvarying vec3 vWorldNormalRim;"
      )
      .replace(
        "#include <dithering_fragment>",
        `
        float rimNdotV = clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0.0, 1.0);
        float rimTerm = pow(1.0 - rimNdotV, 4.0) * clamp(vWorldNormalRim.y * 0.5 + 0.55, 0.15, 1.0);
        gl_FragColor.rgb += vec3(0.76, 0.87, 1.0) * rimTerm * uRimStrength;
        #include <dithering_fragment>
        `
      );
  };
  mat.customProgramCacheKey = () => `fresnel_rim_${strength.toFixed(2)}`;
}

/**
 * Inject organic Subsurface Scattering (SSS) wrap-lighting & backlit translucency on botanical leaves.
 */
function applyPlantSSSShader(mat: THREE.MeshStandardMaterial) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uSunDir = { value: new THREE.Vector3(-7.8, 4.9, 1.9).normalize() };
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\nuniform vec3 uSunDir;"
      )
      .replace(
        "#include <dithering_fragment>",
        `
        vec3 sssViewDir = normalize(vViewPosition);
        vec3 sssSunView = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
        float backScatter = pow(clamp(dot(sssViewDir, -sssSunView), 0.0, 1.0), 2.8);
        float wrapDiff = clamp(dot(normalize(vNormal), sssSunView) * 0.5 + 0.5, 0.0, 1.0);
        vec3 sssColor = vec3(0.16, 0.42, 0.08);
        gl_FragColor.rgb += sssColor * (backScatter * 0.28 + wrapDiff * 0.08);
        #include <dithering_fragment>
        `
      );
  };
  mat.customProgramCacheKey = () => "plant_sss_v1";
}

/**
 * Inject animated dual-layer Water Caustics onto the dark basalt water basin bed.
 */
function applyWaterCausticsShader(mat: THREE.MeshStandardMaterial, timeUniform: { value: number }) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = timeUniform;
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vCausticUv;")
      .replace("#include <uv_vertex>", "#include <uv_vertex>\nvCausticUv = uv;");
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uTime;
        varying vec2 vCausticUv;
        float causticPattern(vec2 p, float t) {
          vec2 i = p;
          float c = 1.0;
          float inten = 0.0055;
          for (int n = 0; n < 3; n++) {
            float fn = float(n + 1);
            float time = t * (0.65 - 0.18 * fn);
            i = p + vec2(cos(time - i.x) + sin(time + i.y), sin(time - i.y) + cos(time + i.x));
            c += 1.0 / length(vec2(p.x / (sin(i.x + time) / inten), p.y / (cos(i.y + time) / inten)));
          }
          c /= 3.0;
          c = 1.17 - pow(c, 1.4);
          return pow(abs(c), 7.0);
        }`
      )
      .replace(
        "#include <dithering_fragment>",
        `
        vec2 cUv = vCausticUv * vec2(4.0, 12.0);
        float caust = causticPattern(cUv, uTime);
        gl_FragColor.rgb += vec3(0.45, 0.78, 1.0) * clamp(caust, 0.0, 1.2) * 0.42;
        #include <dithering_fragment>
        `
      );
  };
  mat.customProgramCacheKey = () => "water_caustics_v1";
}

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

      const dprCap = tier === "high" ? 2.0 : tier === "balanced" ? 1.5 : 1.15;
      renderer = new THREE.WebGLRenderer({
        antialias: tier !== "performance",
        alpha: false,
        powerPreference: tier === "performance" ? "default" : "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
      renderer.setSize(container.clientWidth, container.clientHeight);
      // ACES Filmic Tone Mapping for cinematic highlight roll-off, rich midtones & contrast
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.96;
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
    scene.background = new THREE.Color("#071224");
    // Subtle volumetric depth fog (preserves foreground clarity while adding architectural depth)
    scene.fog = new THREE.FogExp2("#0d1829", 0.018);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = createArchitecturalIBL(pmrem);
    scene.environment = envTex;
    scene.environmentIntensity = 0.40;

    const aspect = container.clientWidth / Math.max(1, container.clientHeight);
    const isPortraitInitial = aspect < 1.0;
    const camera = new THREE.PerspectiveCamera(
      isPortraitInitial ? 56 : 46,
      aspect,
      0.08,
      60
    );

    // Controlled Post-Processing (ACES + HalfFloat HDR Emissive Bloom only for intensities > 1.08)
    let composer: EffectComposer | null = null;
    let bloomPass: UnrealBloomPass | null = null;
    let composerRT: THREE.WebGLRenderTarget | null = null;
    if (tier !== "performance") {
      const rtW = Math.max(1, Math.floor(container.clientWidth * renderer.getPixelRatio()));
      const rtH = Math.max(1, Math.floor(container.clientHeight * renderer.getPixelRatio()));
      composerRT = new THREE.WebGLRenderTarget(rtW, rtH, {
        type: THREE.HalfFloatType,
        samples: tier === "high" && renderer.capabilities.isWebGL2 ? 4 : 0,
      });
      composer = new EffectComposer(renderer, composerRT);
      composer.addPass(new RenderPass(scene, camera));
      bloomPass = new UnrealBloomPass(
        new THREE.Vector2(container.clientWidth, container.clientHeight),
        0.18, // subtle controlled bloom strength
        0.30, // tight radius
        1.08  // threshold > 1.0: ONLY HDR emissives bloom, zero white wall haze
      );
      composer.addPass(bloomPass);
      composer.addPass(new ShaderPass(FilmicGradingShader));
      composer.addPass(new OutputPass());
    }

    // Subtle Planar Reflection on Polished Concrete Floor (high & balanced tiers)
    let floorReflector: Reflector | null = null;
    if (tier !== "performance") {
      const reflGeo = new THREE.PlaneGeometry(8.8, 6.2);
      const reflRes = tier === "high" ? 1024 : 512;
      floorReflector = new Reflector(reflGeo, {
        clipBias: 0.003,
        textureWidth: reflRes,
        textureHeight: reflRes,
        color: 0x9fb2c9,
      });
      floorReflector.rotation.x = -Math.PI / 2;
      floorReflector.position.set(0, 0.0025, 0);
      const reflMat = floorReflector.material as THREE.ShaderMaterial;
      reflMat.transparent = true;
      reflMat.depthWrite = false;
      reflMat.fragmentShader = reflMat.fragmentShader.replace(
        "gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );",
        "gl_FragColor = vec4( blendOverlay( base.rgb, color ) * 0.78, 0.11 );"
      );
      scene.add(floorReflector);
    }

    // Subtle Volumetric Sunlight Shafts from West Curtain Window (high & balanced tiers)
    const shaftMeshes: THREE.Mesh[] = [];
    if (tier !== "performance") {
      const shaftGeo = new THREE.PlaneGeometry(2.6, 3.6);
      for (let i = 0; i < 2; i++) {
        const shaftMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          uniforms: {
            uColor: { value: new THREE.Color("#dbeafe") },
            uOpacity: { value: i === 0 ? 0.038 : 0.028 },
          },
          vertexShader: `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            uniform vec3 uColor;
            uniform float uOpacity;
            varying vec2 vUv;
            void main() {
              float edgeX = smoothstep(0.0, 0.35, vUv.x) * smoothstep(1.0, 0.65, vUv.x);
              float fadeY = smoothstep(0.0, 0.45, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
              gl_FragColor = vec4(uColor, edgeX * fadeY * uOpacity);
            }
          `,
        });
        const shaft = new THREE.Mesh(shaftGeo, shaftMat);
        shaft.position.set(-3.1 + i * 0.9, 1.55, -0.65 + i * 1.15);
        shaft.rotation.set(0.22, Math.PI / 2 - 0.32, -0.45);
        shaftMeshes.push(shaft);
        scene.add(shaft);
      }
    }

    // Physically Calibrated Architectural Lighting Rig (Zero Overexposure, Zero Bloom Haze)
    // 1. Soft sky-to-floor ambient bounce
    const hemi = new THREE.HemisphereLight("#dce8f8", "#1d2534", 0.52);
    scene.add(hemi);

    // 2. Primary Natural Daylight Sunbeam through West Curtain Window (X = -4.5)
    const sun = new THREE.DirectionalLight("#fff5e8", 1.55);
    sun.position.set(-7.8, 4.9, 1.9);
    sun.target.position.set(1.2, 0.5, -1.2);
    if (renderer.shadowMap.enabled) {
      const shadowRes = tier === "high" ? 4096 : 2048;
      sun.castShadow = true;
      sun.shadow.mapSize.set(shadowRes, shadowRes);
      sun.shadow.camera.near = 1;
      sun.shadow.camera.far = 22;
      sun.shadow.camera.left = -6;
      sun.shadow.camera.right = 6;
      sun.shadow.camera.top = 5;
      sun.shadow.camera.bottom = -5;
      sun.shadow.bias = -0.00025;
      sun.shadow.normalBias = 0.015;
      sun.shadow.radius = 2.6;
    }
    scene.add(sun);
    scene.add(sun.target);

    // 3. Soft Cool Sky Fill from West Window (gentle directional fill, no blowout)
    const skyFill = new THREE.DirectionalLight("#cfe2ff", 0.34);
    skyFill.position.set(-5.5, 2.2, 0.0);
    scene.add(skyFill);

    // 4. Warm-White Interior Linear Pendant Lights (3400K, physically accurate decay = 2)
    const wsLight = new THREE.PointLight("#ffe5c4", 1.15, 7.5, 2.0);
    wsLight.position.set(-2.15, 2.25, -1.55);
    scene.add(wsLight);

    const meetLight = new THREE.PointLight("#ffe5c4", 1.35, 8.5, 2.0);
    meetLight.position.set(2.05, 2.22, -0.55);
    scene.add(meetLight);

    // 5. Subtle Electric-Blue Edge Wash on North Navy Feature Wall
    const blueWash = new THREE.PointLight("#2563eb", 0.55, 5.5, 2.0);
    blueWash.position.set(2.2, 2.35, -2.75);
    scene.add(blueWash);

    const desktopPosCurve = new THREE.CatmullRomCurve3(DESKTOP_POS_POINTS, false, "catmullrom", 0.5);
    const desktopLookCurve = new THREE.CatmullRomCurve3(DESKTOP_LOOK_POINTS, false, "catmullrom", 0.5);
    const portraitPosCurve = new THREE.CatmullRomCurve3(PORTRAIT_POS_POINTS, false, "catmullrom", 0.5);
    const portraitLookCurve = new THREE.CatmullRomCurve3(PORTRAIT_LOOK_POINTS, false, "catmullrom", 0.5);

    const interactiveMeshes: THREE.Mesh[] = [];
    const pulseMaterials: THREE.MeshStandardMaterial[] = [];
    const timeUniform = { value: 0 };
    let waterSurfaceMat: THREE.MeshStandardMaterial | null = null;
    let disposed = false;
    let readyTimestamp = 0;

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
              } else if (mat.name === "Mat_Blind_SolarScreen") {
                mat.transparent = true;
                mat.opacity = 0.72;
              } else if (mat.name === "Mat_LED_ElectricBlue") {
                mat.emissiveIntensity = 1.65;
                pulseMaterials.push(mat);
              } else if (mat.name === "Mat_LED_WarmWhite") {
                mat.emissiveIntensity = 1.50;
              } else if (
                mat.name === "Mat_Screen_HeroUI" ||
                mat.name === "Mat_Screen_MeetingUI" ||
                mat.name === "Mat_Screen_TabletUI"
              ) {
                mat.emissiveIntensity = 0.62;
                mat.roughness = 0.28;
              } else if (mat.name === "Mat_Plant_Leaf") {
                mat.roughness = 0.54;
                mat.metalness = 0.0;
                if (tier !== "performance") applyPlantSSSShader(mat);
              } else if (mat.name === "Mat_Wall_White" || mat.name === "Mat_Wall_LightGrey") {
                mat.roughness = 0.78;
              } else if (mat.name === "Mat_Water_Surface") {
                mat.transparent = true;
                mat.opacity = 0.72;
                mat.roughness = 0.04;
                mat.metalness = 0.15;
                waterSurfaceMat = mat;
              } else if (mat.name === "Mat_Water_Caustics") {
                mat.roughness = 0.24;
                if (tier !== "performance") applyWaterCausticsShader(mat, timeUniform);
              } else if (
                tier !== "performance" &&
                (mat.name === "Mat_Ceramic_White" ||
                  mat.name === "Mat_Fabric_Navy" ||
                  mat.name === "Mat_Fabric_Grey" ||
                  mat.name === "Mat_Metal_Aluminum" ||
                  mat.name === "Mat_Metal_Charcoal" ||
                  mat.name === "Mat_Wood_Oak" ||
                  mat.name === "Mat_Wood_Oak_Rot90")
              ) {
                const rimAmt = mat.name === "Mat_Ceramic_White" ? 0.14 : 0.09;
                applyFresnelRimShader(mat, rimAmt);
              }
              if (mat.aoMap) {
                mat.aoMapIntensity = 0.65;
              }
              const aniso = tier === "high" ? 16 : tier === "balanced" ? 8 : 4;
              const maxAniso = Math.min(aniso, renderer.capabilities.getMaxAnisotropy());
              for (const tex of [mat.map, mat.normalMap, mat.roughnessMap, mat.aoMap]) {
                if (tex) tex.anisotropy = maxAniso;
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
    const currentPos = targetPos.clone().add(new THREE.Vector3(-0.28, 0.08, 0.32));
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
      if (composer && bloomPass) {
        composer.setSize(w, h);
        bloomPass.setSize(w, h);
      }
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
      timeUniform.value = tSec;
      if (waterSurfaceMat) {
        waterSurfaceMat.roughness = 0.035 + Math.sin(tSec * 1.8) * 0.012;
      }
      const scrollLerp = isReducedMotion ? 0.18 : 0.042;
      smoothScroll += (targetScroll - smoothScroll) * scrollLerp;
      smoothMouseX += (mouseX - smoothMouseX) * 0.035;
      smoothMouseY += (mouseY - smoothMouseY) * 0.035;

      const clamped = Math.max(0, Math.min(1, smoothScroll));
      activePosCurve().getPoint(clamped, targetPos);
      activeLookCurve().getPoint(clamped, targetLook);

      if (readyTimestamp > 0 && !isReducedMotion) {
        const entryT = Math.min(1, (now - readyTimestamp) / 3000);
        const easeOut = 1 - Math.pow(1 - entryT, 3);
        targetPos.x += (1 - easeOut) * -0.20;
        targetPos.z += (1 - easeOut) * 0.24;
        const baseFov = container.clientWidth < container.clientHeight ? 56 : 42;
        camera.fov = THREE.MathUtils.lerp(baseFov + 4, baseFov, easeOut);
        camera.updateProjectionMatrix();
      }

      if (!isReducedMotion) {
        targetPos.y += Math.sin(tSec * 0.42) * 0.012;
        targetPos.x += Math.cos(tSec * 0.30) * 0.009;
        if (window.innerWidth >= 1024) {
          targetPos.x += smoothMouseX * 0.12;
          targetPos.y -= smoothMouseY * 0.05;
          targetLook.x += smoothMouseX * 0.06;
        }
      }

      const camLerp = isReducedMotion ? 0.2 : 0.07;
      currentPos.lerp(targetPos, camLerp);
      currentLook.lerp(targetLook, camLerp);
      camera.position.copy(currentPos);
      camera.lookAt(currentLook);

      const pulse = 1.0 + Math.sin(tSec * 1.4) * 0.12;
      for (let i = 0; i < pulseMaterials.length; i++) {
        pulseMaterials[i].emissiveIntensity = 1.55 * pulse;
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
      composer?.dispose();
      composerRT?.dispose();
      floorReflector?.dispose();
      for (const s of shaftMeshes) {
        s.geometry.dispose();
        (s.material as THREE.Material).dispose();
      }
      dracoLoader.dispose();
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
        className={`h-full w-full object-cover transition-opacity duration-[1400ms] ease-out ${
          isReady && !webglFailed ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Live Interactive Blender 3D WebGL Canvas */}
      {!webglFailed && (
        <div
          ref={mountRef}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Top-edge gradient solely for navbar legibility */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,15,30,0.42) 0%, rgba(6,15,30,0.0) 100%)",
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
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
            {qualityTier}
          </span>
          <span className="h-2.5 w-[1px] bg-white/20" />
          <span className="font-mono text-[10px] tracking-[0.22em] text-white/65">
            {webglFailed ? "STUDIO 4K" : chapterLabel}
          </span>
          <div className="h-[1px] w-16 bg-white/20">
            <div
              className="h-full bg-[#3B82F6] transition-all duration-300"
              style={{ width: `${Math.max(4, scrollPct)}%` }}
            />
          </div>
          <span className="w-7 text-right font-mono text-[10px] tracking-[0.14em] text-white/55">
            {String(scrollPct).padStart(2, "0")}%
          </span>
        </div>
      </div>
    </div>
  );
}
