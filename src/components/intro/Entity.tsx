"use client";

import { useEffect, useRef, type RefObject } from "react";
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  Line,
  LineSegments,
  Mesh,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import {
  coreFragment,
  coreVertex,
  filamentFragment,
  filamentVertex,
  orbitFragment,
  orbitVertex,
  shellFragment,
  shellVertex,
} from "./entityShaders";

type Props = {
  /** Pointer position in [-1, 1], written by the parent without re-rendering. */
  pointer: RefObject<{ x: number; y: number }>;
  /** `performance.now()` at which the exit began, or null while idle. */
  leaveAt: RefObject<number | null>;
  reduced: boolean;
};

const ELECTRIC = new Color("#5f93ff");
const EXIT_MS = 1150;

/** Small deterministic PRNG so the lattice is the same on every visit. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shellPoints(count: number, rand: () => number) {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const v = new Vector3();
  for (let i = 0; i < count; i++) {
    const y = 1 - ((i + 0.5) / count) * 2;
    const r = Math.sqrt(1 - y * y);
    const phi = i * golden;
    v.set(Math.cos(phi) * r, y, Math.sin(phi) * r)
      .addScalar((rand() - 0.5) * 0.04)
      .normalize();
    positions.set([v.x, v.y, v.z], i * 3);
    seeds[i] = rand();
  }
  return { positions, seeds };
}

/** Threads between a sparse subset of shell points and their nearest neighbours. */
function filaments(positions: Float32Array, count: number, picks: number, rand: () => number) {
  const idx = Array.from({ length: picks }, () => Math.floor(rand() * count));
  const p = (i: number) => new Vector3().fromArray(positions, i * 3);
  const out: number[] = [];
  const seen = new Set<string>();
  for (const a of idx) {
    const pa = p(a);
    const nearest = idx
      .filter((b) => b !== a)
      .map((b) => ({ b, d: pa.distanceToSquared(p(b)) }))
      .sort((x, y) => x.d - y.d)
      .slice(0, 2);
    for (const { b, d } of nearest) {
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      if (d > 0.12 || seen.has(key)) continue;
      seen.add(key);
      out.push(...pa.toArray(), ...p(b).toArray());
    }
  }
  return new Float32Array(out);
}

function orbit(radius: number, segments = 320) {
  const pos = new Float32Array((segments + 1) * 3);
  const t = new Float32Array(segments + 1);
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pos.set([Math.cos(a) * radius, 0, Math.sin(a) * radius], i * 3);
    t[i] = i / segments;
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("aT", new Float32BufferAttribute(t, 1));
  return g;
}

/**
 * The floating intelligence: a dark polished core, a breathing lattice of points,
 * a few filaments and two orbits. Plain three.js (no R3F) to keep the bundle lean;
 * loaded lazily so the name never waits on it.
 */
export default function Entity({ pointer, leaveAt, reduced }: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // No WebGL: the static atmosphere behind the name still carries the scene.
    }

    const small = Math.min(window.innerWidth, window.innerHeight) < 640;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    el.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(35, 1, 0.1, 100);
    const rand = mulberry32(7);

    // Uniforms shared by reference across every layer.
    const uTime = { value: reduced ? 14 : 0 };
    const uFade = { value: 1 };
    const uBlue = { value: ELECTRIC };

    const group = new Group();
    group.scale.setScalar(0.86);
    scene.add(group);

    const core = new Mesh(
      new SphereGeometry(1, small ? 112 : 160, small ? 84 : 120),
      new ShaderMaterial({
        vertexShader: coreVertex,
        fragmentShader: coreFragment,
        uniforms: { uTime, uFade, uBlue, uAmp: { value: 0.1 }, uLight: { value: new Vector3(0.6, 0.75, 0.6) } },
      }),
    );
    group.add(core);

    const shellCount = small ? 1600 : 2400;
    const { positions, seeds } = shellPoints(shellCount, rand);
    const shellGeo = new BufferGeometry();
    shellGeo.setAttribute("position", new Float32BufferAttribute(positions, 3));
    shellGeo.setAttribute("aSeed", new Float32BufferAttribute(seeds, 1));
    const additive = { transparent: true, depthWrite: false, blending: AdditiveBlending } as const;
    const shell = new Points(
      shellGeo,
      new ShaderMaterial({
        vertexShader: shellVertex,
        fragmentShader: shellFragment,
        uniforms: { uTime, uFade, uBlue, uSize: { value: 12 }, uPixelRatio: { value: renderer.getPixelRatio() } },
        ...additive,
      }),
    );
    group.add(shell);

    const filamentGeo = new BufferGeometry();
    filamentGeo.setAttribute(
      "position",
      new Float32BufferAttribute(filaments(positions, shellCount, 340, rand), 3),
    );
    const threads = new LineSegments(
      filamentGeo,
      new ShaderMaterial({ vertexShader: filamentVertex, fragmentShader: filamentFragment, uniforms: { uTime, uFade }, ...additive }),
    );
    group.add(threads);

    const orbitMaterial = (speed: number) =>
      new ShaderMaterial({
        vertexShader: orbitVertex,
        fragmentShader: orbitFragment,
        uniforms: { uTime, uFade, uBlue, uSpeed: { value: speed } },
        ...additive,
      });
    const orbitA = new Line(orbit(1.72), orbitMaterial(0.032));
    orbitA.rotation.set(1.18, 0.2, 0.32);
    const orbitB = new Line(orbit(1.95), orbitMaterial(-0.021));
    orbitB.rotation.set(1.86, -0.5, -0.42);
    group.add(orbitA, orbitB);

    let baseZ = 6;
    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      const aspect = w / h;
      camera.aspect = aspect;
      // Portrait screens pull the camera back so the form keeps breathing room at the sides.
      baseZ = aspect < 1 ? 6 * Math.min(1.9, 0.68 / aspect) : 6;
      camera.position.z = baseZ;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (reduced) renderer.render(scene, camera);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    const coreU = core.material.uniforms;
    const smooth = { x: 0, y: 0 };
    let raf = 0;
    let last = performance.now();

    const pose = () => {
      group.rotation.set(0.22 - smooth.y * 0.2, uTime.value * 0.05 + smooth.x * 0.32, 0);
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = (uTime.value += dt);

      const p = pointer.current;
      const k = Math.min(1, dt * 2.2);
      smooth.x += (p.x - smooth.x) * k;
      smooth.y += (p.y - smooth.y) * k;

      pose();
      group.rotation.x += Math.sin(t * 0.13) * 0.07;
      group.position.y = Math.sin(t * 0.35) * 0.035;
      coreU.uAmp.value = 0.075 + Math.sin(t * 0.45) * 0.02;
      coreU.uLight.value.set(Math.cos(t * 0.12) * 0.9, 0.75, 0.55 + Math.sin(t * 0.12) * 0.35);

      // Exit: the camera pushes into the form as it dissolves into black.
      let e = 0;
      if (leaveAt.current !== null) e = Math.min(1, (now - leaveAt.current) / EXIT_MS);
      const push = e * e;
      uFade.value = 1 - push;
      camera.position.set(smooth.x * 0.25, -smooth.y * 0.18, baseZ * (1 - 0.55 * push));
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    if (reduced) {
      pose();
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      scene.traverse((o) => {
        if (o instanceof Mesh || o instanceof Points || o instanceof Line) {
          o.geometry.dispose();
          (o.material as ShaderMaterial).dispose();
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [pointer, leaveAt, reduced]);

  return <div ref={host} aria-hidden className="absolute inset-0" />;
}
