"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import GlitchText from "./GlitchText";

/* ─── Reusable stagger variants ─── */
const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const fadeSlideUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.6 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, type: "spring", stiffness: 120, damping: 14 },
  },
};

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // ─── Scroll-linked parallax ───
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const springProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 25,
  });

  const heroY = useTransform(springProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(springProgress, [0, 0.8], [1, 0]);
  const avatarScale = useTransform(springProgress, [0, 1], [1, 0.8]);
  const glowScale = useTransform(springProgress, [0, 1], [1, 1.5]);
  const glowOpacity = useTransform(springProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden"
    >
      {/* Parallax ambient glow */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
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
        {/* ─── Stagger container ─── */}
        <motion.div
          className="flex flex-col items-center"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          {/* Status indicator */}
          <motion.div
            variants={fadeSlideUp}
            className="flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full glass"
            whileHover={{ scale: 1.03 }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <motion.span
                className="absolute inline-flex h-full w-full rounded-full"
                style={{ background: "var(--color-accent)" }}
                animate={{ scale: [1, 1.8, 1], opacity: [0.7, 0, 0.7] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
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

          {/* Avatar */}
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
              />
              <span className="absolute inset-0 flex items-center justify-center text-4xl font-mono" style={{ color: "var(--color-text-muted)" }}>
                ●
              </span>

              {/* Pulsing ring */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ border: "1px solid", borderColor: "var(--color-accent)" }}
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            {/* Orbiting rings */}
            <motion.div
              className="absolute -inset-4 rounded-full border pointer-events-none"
              style={{
                border: "1px solid",
                borderColor: "var(--color-accent)",
                opacity: 0.15,
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute -inset-7 rounded-full border border-dashed pointer-events-none"
              style={{
                borderColor: "var(--color-accent-secondary)",
                opacity: 0.1,
              }}
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>

          {/* Glitch username */}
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

          {/* Tagline */}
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

          {/* Decorative gradient line */}
          <motion.div
            variants={fadeSlideUp}
            className="w-32 h-[1px] mt-8"
            style={{
              background: "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
            }}
          />

          {/* Skill tags */}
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
                  scale: 1.1,
                  color: "var(--color-accent)",
                  borderColor: "var(--color-accent)",
                }}
                whileTap={{ scale: 0.95 }}
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

      </motion.div>
    </section>
  );
}
