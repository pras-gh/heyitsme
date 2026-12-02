"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Project } from "@/content/portfolio";
import { Lines, Reveal } from "./Reveal";

const TABS = [
  ["problem", "Problem"],
  ["bet", "The bet"],
  ["built", "What I built"],
  ["stack", "Under the hood"],
] as const;
type TabId = (typeof TABS)[number][0];

/** One project as a short film: title card, identity visual, and a dossier you can flip through. */
export default function ProjectShowcase({
  project,
  index,
  total,
  visual,
}: {
  project: Project;
  index: string;
  total: string;
  visual: ReactNode;
}) {
  const [tab, setTab] = useState<TabId>("problem");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  const pid = `work-${project.id}`;

  const onKey = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const n = (i + step + TABS.length) % TABS.length;
    setTab(TABS[n][0]);
    tabRefs.current[n]?.focus();
  };

  return (
    <article id={pid} aria-labelledby={`${pid}-title`} className="border-t border-white/10 py-20 lg:py-28">
      <Reveal className="flex items-baseline justify-between gap-6 font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">
        <span>
          {index} <span className="text-white/20">/ {total}</span>
        </span>
        <span className="text-right">{project.role}</span>
      </Reveal>

      <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div id={`${pid}-title`}>
            <Lines
              as="h3"
              lines={[project.name]}
              className="font-serif text-[clamp(3.4rem,10vw,8.75rem)] leading-[0.92] tracking-[-0.02em]"
              lineClasses={["silver"]}
            />
          </div>
          <Reveal delay={0.15}>
            <p className="mt-6 font-serif text-[clamp(1.45rem,2.5vw,2.3rem)] leading-tight text-white/85 italic">
              {project.positioning}
            </p>
            <p className="mt-3 max-w-lg leading-relaxed text-white/50">{project.subline}</p>
          </Reveal>
          {project.outcome && (
            <Reveal delay={0.25} className="mt-8 flex items-baseline gap-4">
              <span className="silver text-5xl font-extralight tabular-nums">{project.outcome.value}</span>
              <span className="font-mono text-[10px] tracking-[0.3em] text-white/50 uppercase">
                {project.outcome.label}
              </span>
            </Reveal>
          )}
          <Reveal delay={0.2} className="mt-10">
            {visual}
          </Reveal>
        </div>

        <Reveal delay={0.3} className="lg:col-span-5 lg:pt-3">
          <div
            role="tablist"
            aria-label={`${project.name} dossier`}
            className="flex flex-wrap gap-x-6 gap-y-3 border-b border-white/10 pb-4"
          >
            {TABS.map(([id, label], i) => {
              const on = tab === id;
              return (
                <button
                  key={id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${pid}-tab-${id}`}
                  aria-selected={on}
                  aria-controls={`${pid}-panel`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setTab(id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`relative cursor-pointer py-1 font-mono text-[10px] tracking-[0.3em] uppercase transition-colors duration-300 outline-none focus-visible:text-white ${
                    on ? "text-white" : "text-white/40 hover:text-white/75"
                  }`}
                >
                  {label}
                  {on && (
                    <motion.span
                      layoutId={`${pid}-underline`}
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-electric sm:-bottom-[17px]"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            id={`${pid}-panel`}
            role="tabpanel"
            aria-labelledby={`${pid}-tab-${tab}`}
            className="min-h-[19rem] pt-9"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                {tab === "problem" && (
                  <p className="font-serif text-[clamp(1.35rem,2vw,1.85rem)] leading-snug text-white/85">
                    {project.problem}
                  </p>
                )}
                {tab === "bet" && (
                  <p className="font-serif text-[clamp(1.35rem,2vw,1.85rem)] leading-snug text-white/85">
                    {project.bet}
                  </p>
                )}
                {tab === "built" && (
                  <ul className="space-y-5">
                    {project.built.map((b) => (
                      <li key={b} className="flex gap-4 leading-relaxed text-white/70">
                        <span aria-hidden className="mt-[0.8em] h-px w-5 shrink-0 bg-electric/70" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {tab === "stack" && (
                  <ul className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
                    {project.stack.map((s, n) => (
                      <li key={s} className="flex items-baseline gap-5 py-2.5">
                        <span className="w-6 font-mono text-[10px] text-white/30 tabular-nums">
                          {String(n + 1).padStart(2, "0")}
                        </span>
                        <span className="font-mono text-[12px] tracking-[0.06em] text-white/75">{s}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {project.link && (
            <a
              href={project.link.href}
              target="_blank"
              rel="noreferrer"
              className="link-sweep mt-8 inline-block pb-1 font-mono text-[11px] tracking-[0.25em] text-white/70 uppercase transition-colors hover:text-white"
            >
              {project.link.label} ↗
            </a>
          )}
        </Reveal>
      </div>
    </article>
  );
}
