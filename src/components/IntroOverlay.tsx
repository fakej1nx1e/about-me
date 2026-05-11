"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * IntroOverlay — Fullscreen welcome animation that plays once per session.
 *
 * Shows a staggered logo reveal (4 seconds total), then exits with a radial wipe.
 * Uses sessionStorage to skip on repeat visits within the same browser tab.
 */
export default function IntroOverlay() {
  const [show, setShow] = useState(false);
  const [phase, setPhase] = useState<"enter" | "exit" | "done">("enter");

  useEffect(() => {
    try {
      const played = sessionStorage.getItem("intro-played");
      if (!played) {
        setShow(true);
        sessionStorage.setItem("intro-played", "true");
      }
    } catch {
      // sessionStorage unavailable (private browsing, SSR, etc.) — always show
      setShow(true);
    }
  }, []);

  useEffect(() => {
    if (!show) return;

    // After the full sequence, begin exit
    const exitTimer = setTimeout(() => setPhase("exit"), 3200);
    // After exit animation, remove from DOM
    const doneTimer = setTimeout(() => setPhase("done"), 4200);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [show]);

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse at center, oklch(0.05 0.02 260), oklch(0 0 260))",
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          {/* Radial wipe overlay */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "var(--color-bg)",
              borderRadius: "50%",
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={
              phase === "exit"
                ? { scale: 3, opacity: 1 }
                : { scale: 0, opacity: 0 }
            }
            transition={{
              duration: 1.2,
              ease: [0.76, 0, 0.24, 1],
            }}
          />

          {/* Logo mark — orbiting rings */}
          <motion.div
            className="absolute"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={
              phase === "enter"
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.8 }
            }
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Outer orbit */}
            <motion.div
              className="w-32 h-32 rounded-full border"
              style={{
                border: "1px solid var(--color-accent)",
                opacity: 0.3,
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            {/* Middle orbit */}
            <motion.div
              className="absolute inset-4 rounded-full border border-dashed"
              style={{
                border: "1px solid var(--color-accent-secondary)",
                opacity: 0.2,
              }}
              animate={{ rotate: -360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            />
            {/* Center dot */}
            <motion.div
              className="absolute inset-[38px] rounded-full"
              style={{
                background: "var(--color-accent)",
                boxShadow: "0 0 40px var(--color-glow-cyan), 0 0 80px var(--color-glow-cyan)",
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Text reveal — staggered */}
          <div className="absolute flex flex-col items-center gap-2">
            {["jinxie", "creative technologist"].map((line, i) => (
              <motion.p
                key={line}
                className="font-mono font-bold tracking-tight"
                style={{
                  fontSize: i === 0 ? "clamp(2.5rem, 8vw, 5rem)" : "clamp(0.8rem, 2vw, 1.2rem)",
                  color: i === 0 ? "var(--color-text)" : "var(--color-text-secondary)",
                  letterSpacing: i === 0 ? "-0.03em" : "0.15em",
                }}
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={
                  phase === "enter"
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0, y: -20, filter: "blur(4px)" }
                }
                transition={{
                  delay: 0.6 + i * 0.4,
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {i === 0 ? (
                  <>
                    <span style={{ color: "var(--color-accent)" }}>&gt;</span>{" "}
                    {line}
                  </>
                ) : (
                  line.toUpperCase()
                )}
              </motion.p>
            ))}

            {/* Progress bar */}
            <motion.div
              className="h-[2px] mt-6 rounded-full"
              style={{
                background: "linear-gradient(90deg, var(--color-accent), var(--color-accent-secondary))",
                width: "120px",
                transformOrigin: "left",
              }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{
                scaleX: 1,
                opacity: 1,
              }}
              transition={{
                delay: 1.8,
                duration: 1.2,
                ease: "easeInOut",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
