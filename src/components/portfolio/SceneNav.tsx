"use client";

import { useEffect, useState } from "react";
import type { scenes as Scenes } from "@/content/portfolio";

/** The reel's chapter marks, pinned to the right edge on large screens. */
export default function SceneNav({ scenes }: { scenes: typeof Scenes }) {
  const [active, setActive] = useState<string>(scenes[0].id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    for (const s of scenes) {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [scenes]);

  return (
    <nav aria-label="Scenes" className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 xl:block">
      <ol className="flex flex-col items-end gap-3.5">
        {scenes.map((s) => {
          const on = s.id === active;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={on ? "true" : undefined}
                className="group flex items-center gap-3 font-mono text-[10px] tracking-[0.3em] uppercase"
              >
                <span
                  className="translate-x-2 text-white/60 opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                >
                  {s.title}
                </span>
                <span className={`transition-colors duration-500 ${on ? "text-white" : "text-white/35"}`}>
                  {s.number}
                </span>
                <span
                  className={`h-px transition-[width,background-color] duration-500 ${
                    on ? "w-8 bg-electric" : "w-4 bg-white/25 group-hover:w-6"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
