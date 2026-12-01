"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const R = 2;
// first entry is home; arcs fly from it to the rest
type Side = "right" | "left" | "top";
// label sides are chosen so close pairs (London/Berlin, Toronto/NY, India/Dubai) never overlap
const CITIES: { name: string; lat: number; lon: number; side?: Side }[] = [
  { name: "India · Home base", lat: 28.6, lon: 77.2, side: "top" },
  { name: "New York", lat: 40.7, lon: -74 },
  { name: "San Francisco", lat: 37.8, lon: -122.4, side: "left" },
  { name: "London", lat: 51.5, lon: -0.1, side: "left" },
  { name: "Toronto", lat: 43.6, lon: -79.4, side: "top" },
  { name: "Berlin", lat: 52.5, lon: 13.4 },
  { name: "Dubai", lat: 25.2, lon: 55.3, side: "left" },
  { name: "Singapore", lat: 1.35, lon: 103.8 },
  { name: "Sydney", lat: -33.9, lon: 151.2 },
];

function toVec(lat: number, lon: number, r = R) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const th = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
}

/** Fibonacci-sphere points kept only where the equirectangular mask is land (black). */
async function landPoints(count: number) {
  const img = new Image();
  img.src = "/earth-mask.png";
  await img.decode();
  const c = document.createElement("canvas");
  c.width = img.width;
  c.height = img.height;
  const g = c.getContext("2d")!;
  g.drawImage(img, 0, 0);
  const { data, width, height } = g.getImageData(0, 0, c.width, c.height);
  const out: number[] = [];
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = i * Math.PI * (3 - Math.sqrt(5));
    const x = Math.cos(t) * r;
    const z = Math.sin(t) * r;
    const lat = 90 - (Math.acos(y) * 180) / Math.PI;
    if (lat < -60) continue; // skip Antarctica, it reads as noise
    let lon = (Math.atan2(z, -x) * 180) / Math.PI - 180;
    if (lon < -180) lon += 360;
    const px = Math.min(width - 1, Math.floor(((lon + 180) / 360) * width));
    const py = Math.min(height - 1, Math.floor(((90 - lat) / 180) * height));
    if (data[(py * width + px) * 4] < 128) out.push(x * R, y * R, z * R);
  }
  return new Float32Array(out);
}

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff";
  g.beginPath();
  g.arc(32, 32, 28, 0, Math.PI * 2);
  g.fill();
  return new THREE.CanvasTexture(c);
}

export default function Globe() {
  const ref = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const labelEls = [...labelsRef.current!.children] as HTMLElement[];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let disposed = false;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    el.prepend(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 6.4;
    const globe = new THREE.Group();
    // start with India facing the viewer
    globe.rotation.set(0.35, -((77.2 + 90) * Math.PI) / 180, 0);
    scene.add(globe);

    const disposables: { dispose(): void }[] = [];
    const track = <T extends { dispose(): void }>(o: T) => (disposables.push(o), o);

    // solid core hides back-facing dots so continents read clearly
    globe.add(new THREE.Mesh(track(new THREE.SphereGeometry(R * 0.99, 64, 64)), track(new THREE.MeshBasicMaterial({ color: 0x0f1320 }))));

    // land dots
    const dotsGeo = track(new THREE.BufferGeometry());
    const dotsMat = track(
      new THREE.PointsMaterial({ color: 0x5b8cff, size: 0.045, map: track(dotTexture()), transparent: true, alphaTest: 0.4 }),
    );
    globe.add(new THREE.Points(dotsGeo, dotsMat));
    landPoints(16000).then((pos) => {
      if (!disposed) dotsGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    });

    // markers: dot + pulsing ring, oriented to the surface normal
    const markerGeo = track(new THREE.CircleGeometry(0.035, 24));
    const ringGeo = track(new THREE.RingGeometry(0.05, 0.065, 32));
    const accent = new THREE.Color(0xb49bff); // brand violet, brightened for the dark globe
    const rings: THREE.Mesh[] = [];
    const anchors: THREE.Vector3[] = [];
    CITIES.forEach(({ lat, lon }, i) => {
      const p = toVec(lat, lon, R * 1.005);
      const holder = new THREE.Group();
      holder.position.copy(p);
      holder.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), p.clone().normalize());
      const dot = new THREE.Mesh(markerGeo, track(new THREE.MeshBasicMaterial({ color: accent })));
      if (i === 0) dot.scale.setScalar(1.6);
      const ring = new THREE.Mesh(ringGeo, track(new THREE.MeshBasicMaterial({ color: accent, transparent: true, side: THREE.DoubleSide })));
      holder.add(dot, ring);
      globe.add(holder);
      rings.push(ring);
      anchors.push(p);
    });

    // arcs: faint full path + a bright travelling comet
    const SEG = 100;
    const TRAIL = 22;
    const arcMat = track(new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.18 }));
    const cometMat = track(new THREE.LineBasicMaterial({ color: accent }));
    const comets: THREE.BufferGeometry[] = [];
    anchors.slice(1).forEach((p) => {
      const h = anchors[0];
      const mid = h.clone().add(p).multiplyScalar(0.5).normalize().multiplyScalar(R + h.distanceTo(p) * 0.32);
      const pts = new THREE.QuadraticBezierCurve3(h, mid, p).getPoints(SEG);
      globe.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(pts)), arcMat));
      const g = track(new THREE.BufferGeometry().setFromPoints(pts));
      comets.push(g);
      globe.add(new THREE.Line(g, cometMat));
    });

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    // drag to rotate with inertia; auto-rotate resumes after release
    const AUTO = reduce ? 0 : 0.0016;
    const vel = { x: 0, y: AUTO };
    let drag: { x: number; y: number } | null = null;
    const canvas = renderer.domElement;
    const onDown = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      vel.y = (e.clientX - drag.x) * 0.005;
      vel.x = (e.clientY - drag.y) * 0.003;
      drag = { x: e.clientX, y: e.clientY };
    };
    const onUp = () => (drag = null);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    const v = new THREE.Vector3();
    const start = performance.now();
    let raf = 0;
    let visible = true;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = (performance.now() - start) / 1000;

      globe.rotation.y += vel.y;
      globe.rotation.x = THREE.MathUtils.clamp(globe.rotation.x + vel.x, -0.6, 1);
      if (!drag) {
        vel.y += (AUTO - vel.y) * 0.04;
        vel.x *= 0.92;
      }

      if (!reduce) {
        rings.forEach((r, i) => {
          const k = (t * 0.6 + i * 0.17) % 1;
          r.scale.setScalar(1 + k * 2.2);
          (r.material as THREE.MeshBasicMaterial).opacity = 1 - k;
        });
        comets.forEach((g, i) => {
          const k = ((t * 0.28 + i * 0.12) % 1.3) / 1.3;
          const head = Math.floor(k * (SEG + TRAIL));
          g.setDrawRange(Math.max(0, head - TRAIL), Math.min(TRAIL, head));
        });
      }

      // HTML labels follow their markers; hidden when on the far side
      const { clientWidth: w, clientHeight: h } = el;
      anchors.forEach((a, i) => {
        v.copy(a).applyMatrix4(globe.matrixWorld);
        const front = v.z > 0.6;
        v.project(camera);
        const x = ((v.x + 1) / 2) * w;
        const lw = labelEls[i].offsetWidth;
        let side = CITIES[i].side ?? "right";
        // flip sideways labels that would run past the container edge
        if (side === "right" && x + 14 + lw > w) side = "left";
        else if (side === "left" && x - 14 - lw < 0) side = "right";
        const s = labelEls[i].style;
        s.opacity = front ? "1" : "0";
        s.transform = `translate(${x}px, ${((1 - v.y) / 2) * h}px)`;
        s.translate = side === "top" ? "-50% calc(-100% - 14px)" : side === "left" ? "calc(-100% - 14px) -50%" : "14px -50%";
      });

      renderer.render(scene, camera);
    };
    tick();

    // pause rendering when the hero is scrolled out of view
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return (
    <div ref={ref} className="relative isolate h-full w-full cursor-grab touch-pan-y select-none active:cursor-grabbing">
      {/* soft halo behind the globe; a CSS blur reads gentler than a WebGL rim glow */}
      <div className="pointer-events-none absolute inset-[18%] -z-10 rounded-full bg-violet/15 blur-[80px]" />
      <div ref={labelsRef} aria-hidden className="pointer-events-none absolute inset-0">
        {CITIES.map((c, i) => (
          <span
            key={c.name}
            className={`absolute top-0 left-0 rounded-full border px-2.5 py-1 text-[11px] whitespace-nowrap backdrop-blur transition-opacity duration-300 ${
              i === 0 ? "border-brand bg-brand-gradient text-white font-medium" : "border-white/15 bg-ink/60 text-white/90"
            }`}
            style={{ opacity: 0 }}
          >
            {c.name}
          </span>
        ))}
      </div>
    </div>
  );
}
