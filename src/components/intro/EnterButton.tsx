"use client";

import { motion } from "framer-motion";

type Props = {
  onEnter: () => void;
  reduced: boolean;
};

export default function EnterButton({ onEnter, reduced }: Props) {
  return (
    <motion.button
      type="button"
      onClick={onEnter}
      aria-label="Enter portfolio"
      className="enter group flex cursor-pointer flex-col items-center gap-5 rounded-full outline-none"
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0.4 : 1.3, ease: [0.16, 1, 0.3, 1] }}
      whileHover={reduced ? undefined : "hover"}
      whileTap={reduced ? undefined : "tap"}
    >
      <motion.span
        className="enter-ring relative grid size-14 place-items-center rounded-full group-focus-visible:outline group-focus-visible:outline-1 group-focus-visible:outline-offset-[6px] group-focus-visible:outline-white/50"
        variants={{ hover: { scale: 1.05 }, tap: { scale: 0.93 } }}
        transition={{ type: "spring", stiffness: 380, damping: 24 }}
      >
        <span aria-hidden className="enter-halo" />
        <svg
          aria-hidden
          className="enter-arrow size-[22px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 18.5V5.5M6.5 11 12 5.5 17.5 11" />
        </svg>
      </motion.span>
      <span className="enter-label pl-[0.5em] font-mono text-[10px] tracking-[0.5em] text-white/45">
        ENTER
      </span>
    </motion.button>
  );
}
