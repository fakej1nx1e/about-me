"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import TiltCard from "./TiltCard";

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const staggerRows = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const rowFade = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: easeOutExpo } },
};

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const springProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 15,
  });

  const sectionOpacity = useTransform(springProgress, [0, 0.15], [0, 1]);
  const sectionY = useTransform(springProgress, [0, 0.15], [100, 0]);

  return (
    <section ref={sectionRef} className="relative py-24 px-4">
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, var(--color-glow-cyan) 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="relative z-10 max-w-lg mx-auto"
        style={{ opacity: sectionOpacity, y: sectionY }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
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

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
        >
          <TiltCard tiltDegree={6} glare>
            <div className="rounded-xl p-6 glass">
              <motion.div
                className="space-y-5"
                variants={staggerRows}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                <motion.div variants={rowFade} className="flex items-center justify-between">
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
                </motion.div>

                <motion.div variants={rowFade} className="flex items-center justify-between">
                  <span className="text-sm font-mono" style={{ color: "var(--color-text-muted)" }}>
                    Location
                  </span>
                  <span className="text-sm font-mono" style={{ color: "var(--color-text-secondary)" }}>
                    Berlin, Germany
                  </span>
                </motion.div>

                <motion.div variants={rowFade} className="flex items-center justify-between">
                  <span className="text-sm font-mono" style={{ color: "var(--color-text-muted)" }}>
                    Timezone
                  </span>
                  <span className="text-sm font-mono" style={{ color: "var(--color-text-secondary)" }}>
                    CET (UTC+1)
                  </span>
                </motion.div>

                <motion.div variants={rowFade} className="h-[1px]" style={{
                  background: "linear-gradient(90deg, transparent, var(--color-border), transparent)",
                }} />
              </motion.div>
            </div>
          </TiltCard>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easeOutExpo }}
          className="text-center mt-12 text-xs font-mono tracking-wider"
          style={{ color: "var(--color-text-muted)", opacity: 0.5 }}
        >
          jinxie © {new Date().getFullYear()} — built with Next.js &amp; Framer Motion
        </motion.p>
      </motion.div>

      {/* ─── Section divider ─── */}
      <div className="section-divider" />
    </section>
  );
}
