import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { craft, method, nextFrame, person, proof, scenes, thesis, works } from "@/content/portfolio";
import CountUp from "@/components/portfolio/CountUp";
import Cursor from "@/components/portfolio/Cursor";
import ProjectShowcase from "@/components/portfolio/ProjectShowcase";
import { AiworksVisual, EvidentVisual, TrailVisual } from "@/components/portfolio/ProjectVisuals";
import { Lines, Reveal } from "@/components/portfolio/Reveal";
import SceneNav from "@/components/portfolio/SceneNav";
import VisualFrame from "@/components/portfolio/VisualFrame";

export const metadata: Metadata = {
  title: "Prasoon Pathak — Product & AI",
};

const scene = (id: string) => scenes.find((s) => s.id === id)!;

/** "SCENE 02 ── THE PROOF": the slate that opens every chapter. */
function Slate({ id }: { id: string }) {
  const s = scene(id);
  return (
    <Reveal className="flex items-center gap-4 font-mono text-[10px] tracking-[0.35em] text-white/40 uppercase sm:text-[11px]">
      <span>Scene {s.number}</span>
      <span aria-hidden className="h-px w-10 bg-white/25" />
      <span className="text-white/75">{s.title}</span>
    </Reveal>
  );
}

function Scene({ id, className = "", children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={scene(id).title} className={`scene relative px-5 sm:px-10 lg:px-20 xl:pr-32 ${className}`}>
      <div className="mx-auto w-full max-w-[1320px]">{children}</div>
    </section>
  );
}

const visuals = {
  evident: <EvidentVisual />,
  trail: <TrailVisual />,
  aiworks: <AiworksVisual />,
};

export default function Portfolio() {
  const total = String(works.projects.length).padStart(2, "0");

  return (
    <>
      {/* The world: one key light, grain, and the seam that opens the frame. */}
      <div aria-hidden className="world-light pointer-events-none fixed inset-0 -z-0" />
      <div aria-hidden className="world-grain pointer-events-none fixed inset-0 z-[55]" />
      <div aria-hidden className="aperture pointer-events-none fixed inset-0 z-[60]">
        <span className="aperture-top" />
        <span className="aperture-bottom" />
        <span className="aperture-seam" />
      </div>

      <header className="header-fade fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-5 font-mono text-[10px] tracking-[0.3em] text-white/55 uppercase sm:px-10 sm:text-[11px]">
        <a href="#thesis" className="transition-colors hover:text-white">
          Prasoon Pathak
        </a>
        <nav aria-label="Site" className="flex items-center gap-5 sm:gap-8">
          <Link href="/" className="transition-colors hover:text-white">
            Replay<span className="hidden sm:inline"> intro</span>
          </Link>
          <a href="#next" className="transition-colors hover:text-white">
            Contact
          </a>
        </nav>
        <span aria-hidden className="reel-progress absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-white/0 via-electric/70 to-white/60" />
      </header>

      <SceneNav scenes={scenes} />
      <Cursor />

      <main className="relative z-10">
        {/* ── 01 THE THESIS ─────────────────────────────────────────────── */}
        <Scene id="thesis" className="flex min-h-dvh flex-col justify-center pt-32 pb-28">
          <Slate id="thesis" />
          <h1 className="sr-only">Prasoon Pathak — {thesis.headline.join(" ")}</h1>
          <Lines
            as="p"
            lines={thesis.headline}
            delay={1.05}
            stagger={0.16}
            className="mt-10 font-serif text-[clamp(3.1rem,9.2vw,9.75rem)] leading-[0.93] tracking-[-0.025em]"
            lineClasses={["", "silver italic"]}
          />

          <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12">
            <Reveal delay={1.45} className="space-y-6 text-[1.075rem] leading-relaxed text-white/60 lg:col-span-6">
              {thesis.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>
            <Reveal delay={1.6} className="lg:col-span-5 lg:col-start-8 lg:self-end">
              <ol className="grid grid-cols-2 gap-x-6 gap-y-8">
                {thesis.path.map((step, n) => (
                  <li key={step} className="path-step relative pt-4" style={{ "--i": n } as CSSProperties}>
                    <span className="block font-mono text-[10px] tracking-[0.3em] text-white/35">
                      {String(n + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-2 block font-serif text-xl text-white/85">{step}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <Reveal delay={2} className="mt-20 flex items-center gap-4 font-mono text-[10px] tracking-[0.35em] text-white/35 uppercase">
            <span aria-hidden className="scroll-cue relative block h-10 w-px" />
            Scroll
          </Reveal>
        </Scene>

        {/* ── 02 THE PROOF ──────────────────────────────────────────────── */}
        <Scene id="proof" className="py-32 lg:py-44">
          <Slate id="proof" />
          <Lines
            lines={[proof.lede]}
            className="mt-10 max-w-4xl font-serif text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.05] tracking-[-0.015em] text-white/90"
          />
          <ul className="mt-20 lg:mt-28">
            {proof.metrics.map((m, n) => (
              <li key={m.label} className="border-t border-white/10 py-10 lg:py-14">
                <Reveal delay={n * 0.05} className="grid items-end gap-6 lg:grid-cols-12">
                  <p className="text-[clamp(5.5rem,17vw,15rem)] leading-[0.8] font-extralight tracking-[-0.05em] lg:col-span-6">
                    <span className="silver">
                      {m.sign}
                      <CountUp to={m.value} />%
                    </span>
                  </p>
                  <div className="lg:col-span-5 lg:col-start-8 lg:pb-3">
                    <p className="font-serif text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight text-white/90">{m.label}</p>
                    <p className="mt-3 text-white/55">{m.how}</p>
                    <p className="mt-4 font-mono text-[10px] tracking-[0.28em] text-white/35 uppercase">{m.where}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Scene>

        {/* ── 03 THE METHOD ─────────────────────────────────────────────── */}
        <Scene id="method" className="py-32 lg:py-44">
          <Slate id="method" />
          <Lines
            lines={["Six rules I work by."]}
            className="mt-10 font-serif text-[clamp(2.4rem,5.5vw,5rem)] leading-none tracking-[-0.02em]"
          />
          <ol className="mt-16 lg:mt-24">
            {method.map((r, n) => (
              <li key={r.principle} className="rule-row border-t border-white/10 last:border-b">
                <Reveal y={18} className="grid gap-3 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:py-10">
                  <span className="rule-num font-mono text-[11px] tracking-[0.3em] text-white/35 lg:col-span-1">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  <p className="rule-text font-serif text-[clamp(2rem,4.4vw,3.9rem)] leading-[1.02] tracking-[-0.015em] text-white/85 lg:col-span-6">
                    {r.principle}
                  </p>
                  <p className="max-w-md leading-relaxed text-white/50 lg:col-span-5">{r.gloss}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Scene>

        {/* ── 04 SELECTED WORKS ─────────────────────────────────────────── */}
        <Scene id="works" className="pt-32 pb-16 lg:pt-44">
          <Slate id="works" />
          <Lines
            lines={[works.lede]}
            className="mt-10 max-w-4xl font-serif text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.05] tracking-[-0.015em] text-white/90"
          />
          <Reveal delay={0.2}>
            <nav aria-label="Projects" className="mt-12 flex flex-wrap gap-x-10 gap-y-3">
              {works.projects.map((p, n) => (
                <a
                  key={p.id}
                  href={`#work-${p.id}`}
                  className="group flex items-baseline gap-3 font-mono text-[11px] tracking-[0.28em] text-white/45 uppercase transition-colors hover:text-white"
                >
                  <span className="text-white/25 transition-colors group-hover:text-electric">
                    {String(n + 1).padStart(2, "0")}
                  </span>
                  <span className="link-sweep pb-1">{p.name}</span>
                </a>
              ))}
            </nav>
          </Reveal>

          <div className="mt-16 lg:mt-24">
            {works.projects.map((p, n) => (
              <ProjectShowcase
                key={p.id}
                project={p}
                index={String(n + 1).padStart(2, "0")}
                total={total}
                visual={<VisualFrame cursorLabel="Look">{visuals[p.id]}</VisualFrame>}
              />
            ))}
          </div>
        </Scene>

        {/* ── 05 THE CRAFT ──────────────────────────────────────────────── */}
        <Scene id="craft" className="py-32 lg:py-44">
          <Slate id="craft" />
          <Lines
            lines={[craft.lede]}
            className="mt-10 max-w-4xl font-serif text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.05] tracking-[-0.015em] text-white/90"
          />

          <div className="mt-20 grid gap-x-20 gap-y-20 lg:mt-28 lg:grid-cols-2">
            {craft.disciplines.map((d) => (
              <Reveal key={d.name}>
                <div className="flex items-baseline gap-5 border-b border-white/10 pb-5">
                  <span className="w-10 font-serif text-3xl text-white/35 italic">{d.numeral}</span>
                  <div>
                    <h3 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] leading-none text-white/90">{d.name}</h3>
                    <p className="mt-3 text-white/50">{d.line}</p>
                  </div>
                </div>
                <ul className="mt-4">
                  {d.entries.map(([term, where]) => (
                    <li key={term} className="flex items-end py-2 text-[0.95rem]">
                      <span className="text-white/80">{term}</span>
                      <span aria-hidden className="leader" />
                      <span className="shrink-0 font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
                        {where}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="mt-28 lg:mt-36">
            <Reveal className="font-mono text-[10px] tracking-[0.35em] text-white/40 uppercase sm:text-[11px]">
              Experience
            </Reveal>
            <ol className="mt-8">
              {craft.experience.map((e) => (
                <li key={e.org} className="border-t border-white/10 last:border-b">
                  <Reveal y={16} className="grid gap-3 py-8 lg:grid-cols-12 lg:gap-8">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-white/40 uppercase lg:col-span-3 lg:pt-2">
                      {e.dates}
                    </span>
                    <p className="font-serif text-[clamp(1.6rem,2.4vw,2.2rem)] leading-tight lg:col-span-4">
                      {e.role}
                      <span className="text-white/45 italic"> — {e.org}</span>
                    </p>
                    <p className="leading-relaxed text-white/55 lg:col-span-5 lg:pt-1.5">{e.line}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-24 grid gap-16 lg:grid-cols-2">
            <Reveal>
              <p className="font-mono text-[10px] tracking-[0.35em] text-white/40 uppercase sm:text-[11px]">Education</p>
              <p className="mt-6 font-serif text-2xl leading-snug text-white/85">{craft.education.degree}</p>
              <p className="mt-2 text-white/50">
                {craft.education.school} · {craft.education.dates}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="font-mono text-[10px] tracking-[0.35em] text-white/40 uppercase sm:text-[11px]">
                Certifications
              </p>
              <ul className="mt-6 space-y-4">
                {craft.certifications.map((c) => (
                  <li key={c.name} className="flex items-end">
                    <span className="font-serif text-2xl leading-snug text-white/85">{c.name}</span>
                    <span aria-hidden className="leader" />
                    <span className="shrink-0 font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
                      {c.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Scene>

        {/* ── 06 THE NEXT FRAME ─────────────────────────────────────────── */}
        <Scene id="next" className="flex min-h-dvh flex-col justify-center pt-32 pb-12">
          <Slate id="next" />
          <Lines
            lines={nextFrame.headline}
            stagger={0.15}
            className="mt-10 font-serif text-[clamp(3rem,8.6vw,9rem)] leading-[0.95] tracking-[-0.025em]"
            lineClasses={["", "silver italic"]}
          />
          <Reveal delay={0.3} className="mt-12 max-w-xl text-lg leading-relaxed text-white/55">
            {nextFrame.invite}
          </Reveal>

          <Reveal delay={0.45} className="mt-14">
            <a
              href={`mailto:${person.email}`}
              data-cursor="Write"
              className="link-sweep pb-2 font-serif text-[clamp(1.5rem,4.2vw,3.4rem)] break-all text-white/90 transition-colors hover:text-white sm:break-normal"
            >
              {person.email}
            </a>
            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 font-mono text-[11px] tracking-[0.28em] uppercase">
              <a href={person.linkedin} target="_blank" rel="noreferrer" className="link-sweep pb-1 text-white/65 hover:text-white">
                LinkedIn ↗
              </a>
              <a href={person.github} target="_blank" rel="noreferrer" className="link-sweep pb-1 text-white/65 hover:text-white">
                GitHub ↗
              </a>
            </div>
          </Reveal>

          <footer className="mt-auto flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8 font-mono text-[10px] tracking-[0.3em] text-white/35 uppercase">
            <span>© 2026 {person.name}</span>
            <span className="hidden sm:inline">End of reel</span>
            <span className="flex gap-8">
              <Link href="/" className="transition-colors hover:text-white">
                Replay the opening ↺
              </Link>
              <a href="#thesis" className="transition-colors hover:text-white">
                Top ↑
              </a>
            </span>
          </footer>
        </Scene>
      </main>
    </>
  );
}
