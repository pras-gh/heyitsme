import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home — Prasoon Pathak",
};

/**
 * Placeholder homepage — the real portfolio replaces the <section> below.
 * The intro (`/`) only ever navigates here, so the route is the contract.
 */
export default function Home() {
  return (
    <main className="scene-in flex min-h-dvh flex-col bg-ink text-paper">
      <header className="flex items-center justify-between px-6 py-6 font-mono text-[11px] tracking-[0.3em] text-white/50 uppercase sm:px-10">
        <h1 className="font-normal">Prasoon Pathak</h1>
        <Link href="/" className="transition-colors hover:text-white">
          Replay intro
        </Link>
      </header>

      <section className="flex max-w-4xl flex-1 flex-col justify-center px-6 pb-24 sm:px-10">
        <p className="font-mono text-[11px] tracking-[0.35em] text-white/40 uppercase">AI · Product</p>
        <h2 className="mt-6 text-4xl leading-[1.05] font-extralight tracking-tight sm:text-6xl">
          Portfolio in progress.
        </h2>
        <p className="mt-6 max-w-md leading-relaxed text-white/55">
          This is where the work will live. It&rsquo;s being built now.
        </p>
        <a
          href="https://github.com/pras-gh"
          target="_blank"
          rel="noreferrer"
          className="mt-10 w-fit font-mono text-xs tracking-[0.25em] text-white/60 uppercase underline-offset-8 transition-colors hover:text-white hover:underline"
        >
          GitHub ↗
        </a>
      </section>
    </main>
  );
}
