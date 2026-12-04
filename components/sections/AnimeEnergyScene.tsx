"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Zap } from "lucide-react";
import AccessibleIcon from "@/components/ui/AccessibleIcon";
import useReducedMotionPreference from "@/hooks/useReducedMotionPreference";

const SYSTEM_LAYERS = ["Retrieve", "Reason", "Build", "Ship"];

interface AnimeEnergySceneProps {
  onAuraSurge?: () => void;
}

export default function AnimeEnergyScene({ onAuraSurge }: AnimeEnergySceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const pausedRef = useRef(false);
  const surgeRef = useRef(false);
  const syncAnimationRef = useRef<(() => void) | null>(null);
  const prefersReducedMotion = useReducedMotionPreference();
  const [isPaused, setIsPaused] = useState(false);
  const [isSurging, setIsSurging] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    pausedRef.current = isPaused;
    syncAnimationRef.current?.();
  }, [isPaused]);

  useEffect(() => {
    surgeRef.current = isSurging;
  }, [isSurging]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const targetCanvas = canvas;
    const targetContainer = container;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    async function initialiseScene() {
      const THREE = await import("three");
      if (cancelled) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas: targetCanvas,
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
      } catch {
        if (!cancelled) setWebglFailed(true);
        return;
      }

      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0, 6.4);

      const energyGroup = new THREE.Group();
      energyGroup.position.y = 0.54;
      energyGroup.scale.setScalar(0.88);
      scene.add(energyGroup);

      // 3-step anime cel-shading ramp
      const gradientMap = new THREE.DataTexture(
        new Uint8Array([42, 148, 255]),
        3,
        1,
        THREE.RedFormat
      );
      gradientMap.minFilter = THREE.NearestFilter;
      gradientMap.magFilter = THREE.NearestFilter;
      gradientMap.needsUpdate = true;

      // Outer Rasengan Chakra sphere (cel-shaded)
      const coreGeometry = new THREE.IcosahedronGeometry(1.14, 3);
      const calmColor = new THREE.Color(0x11d2f7);
      const surgeColor = new THREE.Color(0xfacc15);
      const coreMaterial = new THREE.MeshToonMaterial({
        color: calmColor.clone(),
        gradientMap,
      });
      const core = new THREE.Mesh(coreGeometry, coreMaterial);
      core.rotation.set(-0.2, 0.35, 0.08);
      energyGroup.add(core);

      // Crisp manga ink edge outline
      const outlineGeometry = new THREE.EdgesGeometry(coreGeometry, 24);
      const outlineMaterial = new THREE.LineBasicMaterial({
        color: 0x070a12,
        transparent: true,
        opacity: 0.78,
      });
      const outline = new THREE.LineSegments(outlineGeometry, outlineMaterial);
      core.add(outline);

      // Inner Ki / Nine-Tails flame plasma lattice
      const innerGeometry = new THREE.IcosahedronGeometry(0.72, 1);
      const innerMaterial = new THREE.MeshBasicMaterial({
        color: 0xfc7a2b,
        wireframe: true,
        transparent: true,
        opacity: 0.68,
      });
      const innerCore = new THREE.Mesh(innerGeometry, innerMaterial);
      energyGroup.add(innerCore);

      // Interlocking Rasengan wind-chakra & Ki orbit rings
      const ringMaterials = [
        new THREE.MeshBasicMaterial({ color: 0x11d2f7, transparent: true, opacity: 0.88 }),
        new THREE.MeshBasicMaterial({ color: 0xfc7a2b, transparent: true, opacity: 0.82 }),
        new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.52 }),
        new THREE.MeshBasicMaterial({ color: 0xf3efe6, transparent: true, opacity: 0.28 }),
      ];
      const rings = [
        new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.022, 8, 96), ringMaterials[0]),
        new THREE.Mesh(new THREE.TorusGeometry(1.96, 0.018, 8, 96), ringMaterials[1]),
        new THREE.Mesh(new THREE.TorusGeometry(2.26, 0.015, 8, 96), ringMaterials[2]),
        new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.01, 8, 96), ringMaterials[3]),
      ];
      rings[0].rotation.set(1.18, 0.22, 0.25);
      rings[1].rotation.set(0.45, 1.08, -0.32);
      rings[2].rotation.set(-0.82, 0.54, 0.42);
      rings[3].rotation.set(1.38, -0.62, 0.16);
      rings.forEach((ring) => energyGroup.add(ring));

      // 7 glowing golden orbs (subtle nod to the 7 Dragon Balls)
      const orbGeometry = new THREE.SphereGeometry(0.075, 14, 14);
      const orbMaterial = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
      const orbitOrbs: import("three").Mesh[] = [];
      for (let index = 0; index < 7; index += 1) {
        const orb = new THREE.Mesh(orbGeometry, orbMaterial);
        const angle = (index / 7) * Math.PI * 2;
        orb.position.set(
          Math.cos(angle) * 2.1,
          Math.sin(angle * 2) * 0.65,
          Math.sin(angle) * 1.25
        );
        orbitOrbs.push(orb);
        energyGroup.add(orb);
      }

      // Rising Ki / Chakra energy sparks
      const sparkPositions: number[] = [];
      for (let index = 0; index < 110; index += 1) {
        const seed = Math.sin(index * 48.291) * 43758.5453;
        const seedTwo = Math.sin((index + 17) * 12.9898) * 24634.6345;
        const seedThree = Math.sin((index + 41) * 78.233) * 12414.123;
        sparkPositions.push(
          (seed - Math.floor(seed) - 0.5) * 8,
          (seedTwo - Math.floor(seedTwo) - 0.5) * 6,
          (seedThree - Math.floor(seedThree) - 0.5) * 4 - 1
        );
      }
      const sparkGeometry = new THREE.BufferGeometry();
      sparkGeometry.setAttribute("position", new THREE.Float32BufferAttribute(sparkPositions, 3));
      const sparkMaterial = new THREE.PointsMaterial({
        color: 0xfacc15,
        size: 0.042,
        transparent: true,
        opacity: 0.62,
        sizeAttenuation: true,
      });
      const sparks = new THREE.Points(sparkGeometry, sparkMaterial);
      scene.add(sparks);

      const ambient = new THREE.AmbientLight(0xffffff, 1.45);
      const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
      keyLight.position.set(3, 4, 5);
      const rimLight = new THREE.DirectionalLight(0xfc7a2b, 2.6);
      rimLight.position.set(-4, -1, 2);
      scene.add(ambient, keyLight, rimLight);

      let pointerX = 0;
      let pointerY = 0;
      let currentX = 0;
      let currentY = 0;
      let visible = true;
      let running = false;
      let animationFrame = 0;
      let previousTime = performance.now();

      const resize = () => {
        const width = Math.max(targetContainer.clientWidth, 1);
        const height = Math.max(targetContainer.clientHeight, 1);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
      };

      const renderFrame = (time: number) => {
        const delta = Math.min((time - previousTime) / 1000, 0.05);
        previousTime = time;
        currentX += (pointerX - currentX) * Math.min(delta * 4, 1);
        currentY += (pointerY - currentY) * Math.min(delta * 4, 1);

        const speedMult = surgeRef.current ? 3.2 : 1;
        const targetColor = surgeRef.current ? surgeColor : calmColor;
        coreMaterial.color.lerp(targetColor, Math.min(delta * 5, 1));
        ringMaterials[0].color.lerp(targetColor, Math.min(delta * 5, 1));

        if (!prefersReducedMotion && !pausedRef.current) {
          energyGroup.rotation.y += delta * 0.28 * speedMult;
          energyGroup.rotation.x = currentY * 0.16;
          energyGroup.rotation.z = currentX * 0.1;
          core.rotation.y += delta * 0.55 * speedMult;
          core.rotation.x += delta * 0.18 * speedMult;
          innerCore.rotation.x -= delta * 0.65 * speedMult;
          innerCore.rotation.y += delta * 0.78 * speedMult;
          rings[0].rotation.z += delta * 0.42 * speedMult;
          rings[1].rotation.z -= delta * 0.34 * speedMult;
          rings[2].rotation.x += delta * 0.28 * speedMult;
          rings[3].rotation.y += delta * 0.16 * speedMult;
          sparks.rotation.y -= delta * 0.04 * speedMult;

          // Subtle breathing pulse during Aura Surge
          const pulse = surgeRef.current ? 1 + Math.sin(time * 0.012) * 0.045 : 1;
          core.scale.setScalar(pulse);
        }

        renderer.render(scene, camera);
      };

      const loop = (time: number) => {
        if (!running) return;
        renderFrame(time);
        animationFrame = window.requestAnimationFrame(loop);
      };

      const stop = () => {
        running = false;
        window.cancelAnimationFrame(animationFrame);
      };

      const syncAnimation = () => {
        const shouldRun = visible && !document.hidden && !pausedRef.current && !prefersReducedMotion;
        if (shouldRun && !running) {
          running = true;
          previousTime = performance.now();
          animationFrame = window.requestAnimationFrame(loop);
        } else if (!shouldRun && running) {
          stop();
          renderFrame(performance.now());
        }
      };
      syncAnimationRef.current = syncAnimation;

      const onPointerMove = (event: PointerEvent) => {
        const bounds = targetContainer.getBoundingClientRect();
        pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
        pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      };
      const onPointerLeave = () => {
        pointerX = 0;
        pointerY = 0;
      };
      const onVisibilityChange = () => syncAnimation();

      targetContainer.addEventListener("pointermove", onPointerMove, { passive: true });
      targetContainer.addEventListener("pointerleave", onPointerLeave, { passive: true });
      document.addEventListener("visibilitychange", onVisibilityChange);

      const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
      resizeObserver?.observe(targetContainer);
      if (!resizeObserver) window.addEventListener("resize", resize, { passive: true });

      const intersectionObserver = typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              visible = entry.isIntersecting;
              syncAnimation();
            },
            { threshold: 0.08 }
          )
        : null;
      intersectionObserver?.observe(targetContainer);

      resize();
      renderFrame(performance.now());
      syncAnimation();

      cleanup = () => {
        stop();
        syncAnimationRef.current = null;
        resizeObserver?.disconnect();
        intersectionObserver?.disconnect();
        if (!resizeObserver) window.removeEventListener("resize", resize);
        targetContainer.removeEventListener("pointermove", onPointerMove);
        targetContainer.removeEventListener("pointerleave", onPointerLeave);
        document.removeEventListener("visibilitychange", onVisibilityChange);

        const geometries = new Set<import("three").BufferGeometry>();
        const materials = new Set<import("three").Material>();
        scene.traverse((object) => {
          if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments || object instanceof THREE.Points) {
            geometries.add(object.geometry);
            const objectMaterials = Array.isArray(object.material) ? object.material : [object.material];
            objectMaterials.forEach((material) => materials.add(material));
          }
        });
        geometries.forEach((geometry) => geometry.dispose());
        materials.forEach((material) => material.dispose());
        gradientMap.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
      };
    }

    void initialiseScene();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [prefersReducedMotion]);

  const handleToggleSurge = () => {
    setIsSurging((prev) => {
      const next = !prev;
      if (next) {
        onAuraSurge?.();
      }
      return next;
    });
  };

  return (
    <figure
      ref={containerRef}
      className={`anime-scene manga-panel transition-shadow duration-300 ${
        isSurging ? "anime-scene--surge" : ""
      }`}
      aria-labelledby="energy-scene-title"
    >
      <canvas ref={canvasRef} className="anime-scene__canvas" aria-hidden="true" />
      <div className="anime-scene__halftone" aria-hidden="true" />
      {webglFailed && <div className="anime-scene__fallback" aria-hidden="true" />}

      <div className="anime-scene__topline">
        <span>{isSurging ? "OVERDRIVE // FOCUSED" : "SYSTEM CORE // 04 LAYERS"}</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className={`focus-ring touch-target anime-scene__control relative gap-1.5 px-2.5 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.08em] ${
              isSurging ? "is-surging" : ""
            }`}
            onClick={handleToggleSurge}
            aria-label={isSurging ? "Calm energy core aura" : "Trigger energy core overdrive"}
            aria-pressed={isSurging}
          >
            <AccessibleIcon icon={Zap} className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{isSurging ? "Focused" : "Overdrive"}</span>
          </button>
          <button
            type="button"
            className="focus-ring touch-target anime-scene__control"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? "Play energy core animation" : "Pause energy core animation"}
            aria-pressed={isPaused}
          >
            <AccessibleIcon icon={isPaused ? Play : Pause} className="h-4 w-4" />
          </button>
        </div>
      </div>

      <figcaption className="anime-scene__caption">
        <p className="section-kicker">
          {isSurging ? "High-throughput state" : "Production loop"}
        </p>
        <h2
          id="energy-scene-title"
          className="font-display text-balance text-2xl font-semibold leading-[0.96] tracking-[-0.03em] text-foreground sm:text-3xl"
        >
          Retrieve. Reason.
          <span className="block text-primary">Build. Ship.</span>
        </h2>
      </figcaption>

      <div className="anime-scene__layers" aria-label="System layers">
        {SYSTEM_LAYERS.map((layer, index) => (
          <span key={layer}>
            <b>{String(index + 1).padStart(2, "0")}</b>
            {layer}
          </span>
        ))}
      </div>
    </figure>
  );
}
