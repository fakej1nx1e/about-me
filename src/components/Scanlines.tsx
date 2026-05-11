"use client";

import { motion } from "framer-motion";

/**
 * Scanlines — Subtle CRT scanline overlay animated via Framer Motion.
 * Replaces the previous CSS @keyframes approach for smoother performance.
 */
export default function Scanlines() {
  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-40"
      aria-hidden="true"
      style={{
        backgroundImage: `
          repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 240, 255, 0.015) 2px,
            rgba(0, 240, 255, 0.015) 4px
          )
        `,
        backgroundSize: "100% 4px",
      }}
      animate={{
        backgroundPosition: ["0 0", "0 100%"],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}
