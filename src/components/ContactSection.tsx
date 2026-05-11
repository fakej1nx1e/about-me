"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import TiltCard from "./TiltCard";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const springProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
  });

  const sectionOpacity = useTransform(springProgress, [0, 0.3], [0, 1]);
  const sectionY = useTransform(springProgress, [0, 0.3], [60, 0]);

  return (
    <section ref={sectionRef} className="relative py-24 px-4">
      {/* Animated background blob */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, var(--color-glow-cyan) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="relative z-10 max-w-lg mx-auto"
        style={{ opacity: sectionOpacity, y: sectionY }}
      >
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2
            className="text-xs font-mono tracking-[0.2em] uppercase mb-3"
            style={{ color: "var(--color-text-muted)" }}
          >
            Status
          </h2>
          <div
            className="w-8 h-[1px] mx-auto"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
            }}
          />
        </motion.div>

        {/* Status card with tilt + glass */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <TiltCard tiltDegree={6} glare>
            <div
              className="rounded-xl p-6 space-y-5 glass"
            >
              {/* Availability */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono" style={{ color: "var(--color-text-muted)" }}>
                  Availability
                </span>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <motion.span
                      className="absolute inline-flex h-full w-full rounded-full"
                      style={{ background: "var(--color-accent)" }}
                      animate={{ scale: [1, 1.8, 1], opacity: [0.7, 0, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <span
                      className="relative inline-flex h-2 w-2 rounded-full"
                      style={{ background: "var(--color-accent)" }}
                    />
                  </span>
                  <span className="text-sm font-mono" style={{ color: "var(--color-accent)", opacity: 0.8 }}>
                    Open to work
                  </span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono" style={{ color: "var(--color-text-muted)" }}>
                  Location
                </span>
                <span className="text-sm font-mono" style={{ color: "var(--color-text-secondary)" }}>
                  Berlin, Germany
                </span>
              </div>

              {/* Timezone */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono" style={{ color: "var(--color-text-muted)" }}>
                  Timezone
                </span>
                <span className="text-sm font-mono" style={{ color: "var(--color-text-secondary)" }}>
                  CET (UTC+1)
                </span>
              </div>

              {/* Divider */}
              <div
                className="h-[1px]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, var(--color-border), transparent)",
                }}
              />

              {/* Contact CTA */}
              <div className="text-center pt-1">
                <motion.a
                  href="mailto:hello@jinxie.dev"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-mono tracking-wider uppercase"
                  style={{
                    background: "linear-gradient(135deg, var(--color-accent), var(--color-accent-secondary))",
                    color: "#fff",
                    opacity: 0.9,
                  }}
                  whileHover={{
                    scale: 1.05,
                    opacity: 1,
                    boxShadow: "0 0 30px var(--color-glow-cyan)",
                  }}
                  whileTap={{ scale: 0.97 }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M2 4l6 4 6-4M2 4v8a1 1 0 001 1h10a1 1 0 001-1V4M2 4a1 1 0 011-1h10a1 1 0 011 1"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Send Message
                </motion.a>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12 text-xs font-mono tracking-wider"
          style={{ color: "var(--color-text-muted)", opacity: 0.5 }}
        >
          jinxie © {new Date().getFullYear()} — built with Next.js & Framer Motion
        </motion.p>
      </motion.div>
    </section>
  );
}
