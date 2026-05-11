"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import GlitchText from "./GlitchText";

/* ─── Shared easing ─── */
const easeOutExpo = [0.16, 1, 0.3, 1] as const;

/* ─── Reusable stagger variants ─── */
const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const fadeSlideUp = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOutExpo },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.3 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, type: "spring", stiffness: 200, damping: 10 },
  },
};

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const springProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 18,
  });

  const heroY = useTransform(springProgress, [0, 1], [0, 250]);
  const heroOpacity = useTransform(springProgress, [0, 0.6], [1, 0]);
  const avatarScale = useTransform(springProgress, [0, 1], [1, 0.6]);
  const glowScale = useTransform(springProgress, [0, 1], [1, 2]);
  const glowOpacity = useTransform(springProgress, [0, 0.4], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden"
    >
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, var(--color-glow-cyan) 0%, transparent 70%)",
          scale: glowScale,
          opacity: glowOpacity,
        }}
      />

      <motion.div
        className="relative z-10 flex flex-col items-center max-w-3xl mx-auto text-center"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        <motion.div
          className="flex flex-col items-center"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          <motion.div
            variants={fadeSlideUp}
            className="flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full glass"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <motion.span
                className="absolute inline-flex h-full w-full rounded-full"
                style={{ background: "var(--color-accent)" }}
                animate={{ scale: [1, 2.5, 1], opacity: [0.7, 0, 0.7] }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              />
              <span
                className="relative inline-flex h-2.5 w-2.5 rounded-full"
                style={{ background: "var(--color-accent)" }}
              />
            </span>
            <span className="text-xs font-mono tracking-wider uppercase" style={{ color: "var(--color-text-secondary)" }}>
              Active — Open for opportunities
            </span>
          </motion.div>

          <motion.div
            variants={scaleIn}
            className="relative mb-8"
            style={{ scale: avatarScale }}
          >
            <div
              className="w-28 h-28 rounded-full overflow-hidden relative"
              style={{
                border: "2px solid",
                borderColor: "var(--color-border)",
                boxShadow: "0 0 40px var(--color-glow-cyan), inset 0 0 40px var(--color-glow-cyan)",
              }}
            >
              <motion.div
                className="w-full h-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, var(--color-accent), var(--color-accent-secondary))",
                  opacity: 0.15,
                }}
                animate={{ opacity: [0.15, 0.3, 0.15] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-4xl font-mono" style={{ color: "var(--color-text-muted)" }}>
                ●
              </span>

              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ border: "2px solid", borderColor: "var(--color-accent)" }}
                animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            {/* Outer orbit ring 1 */}
            <motion.div
              className="absolute -inset-4 rounded-full pointer-events-none"
              style={{
                border: "2px solid",
                borderColor: "var(--color-accent)",
                opacity: 0.25,
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <motion.div
                className="absolute w-3 h-3 rounded-full"
                style={{ background: "var(--color-accent)", top: -1.5, left: "50%", translateX: "-50%", boxShadow: "0 0 10px var(--color-accent)" }}
                animate={{ scale: [1, 2, 1], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

            {/* Outer orbit ring 2 */}
            <motion.div
              className="absolute -inset-7 rounded-full border border-dashed pointer-events-none"
              style={{
                borderColor: "var(--color-accent-secondary)",
                opacity: 0.2,
                borderWidth: "1.5px",
              }}
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            >
              <motion.div
                className="absolute w-2 h-2 rounded-full"
                style={{ background: "var(--color-accent-secondary)", bottom: -1, left: "50%", translateX: "-50%", boxShadow: "0 0 8px var(--color-accent-secondary)" }}
                animate={{ scale: [1, 2.5, 1], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

            {/* Outer orbit ring 3 */}
            <motion.div
              className="absolute -inset-10 rounded-full pointer-events-none"
              style={{
                border: "1px dotted",
                borderColor: "var(--color-accent-tertiary)",
                opacity: 0.12,
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <motion.div
                className="absolute w-1.5 h-1.5 rounded-full"
                style={{ background: "var(--color-accent-tertiary)", top: -0.75, left: "50%", translateX: "-50%" }}
                animate={{ scale: [1, 3, 1], opacity: [0.2, 0.8, 0.2] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </motion.div>

          <motion.div variants={fadeSlideUp}>
            <GlitchText
              text="jinxie"
              as="h1"
              className="font-bold font-mono tracking-tighter mb-4"
              style={{
                fontSize: "clamp(2.5rem, 10vw, 5.5rem)",
                color: "var(--color-text)",
              }}
              glitchOnHover
            />
          </motion.div>

          <motion.p
            variants={fadeSlideUp}
            className="font-mono tracking-wide"
            style={{
              fontSize: "clamp(0.95rem, 2.5vw, 1.25rem)",
              color: "var(--color-text-secondary)",
              maxWidth: "28rem",
            }}
          >
            <span style={{ color: "var(--color-accent)", opacity: 0.6 }}>&gt;</span>{" "}
            full-stack developer &amp; creative technologist
          </motion.p>

          <motion.div
            variants={fadeSlideUp}
            className="w-32 h-[1px] mt-8"
            style={{
              background: "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
            }}
          />

          <motion.div
            variants={fadeSlideUp}
            className="flex flex-wrap justify-center gap-2 mt-8"
          >
            {["TypeScript", "React", "Next.js", "Motion"].map((tag, i) => (
              <motion.span
                key={tag}
                className="px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase"
                style={{
                  background: "var(--color-glass-bg)",
                  border: "1px solid var(--color-glass-border)",
                  color: "var(--color-text-secondary)",
                }}
                whileHover={{
                  scale: 1.2,
                  color: "var(--color-accent)",
                  borderColor: "var(--color-accent)",
                  boxShadow: "0 0 30px var(--color-glow-cyan), 0 0 60px var(--color-glow-cyan)",
                }}
                whileTap={{ scale: 0.9 }}
                animate={{
                  y: [0, -6, 0],
                }}
                transition={{
                  duration: 2 + i * 0.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.2,
                }}
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ─── Scroll indicator ─── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span
          className="text-[10px] font-mono tracking-[0.25em] uppercase"
          style={{ color: "var(--color-text-muted)", opacity: 0.4 }}
        >
          Scroll
        </span>
        <motion.div
          className="w-[1px] h-8"
          style={{
            background: "linear-gradient(180deg, var(--color-accent), transparent)",
          }}
          animate={{ scaleY: [1, 0.6, 1], opacity: [0.6, 0.2, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
