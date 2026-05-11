"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import SocialCard from "./SocialCard";
import type { SocialLink } from "@/types";

const socials: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    username: "@fakej1nx1e",
    url: "https://github.com/fakej1nx1e",
    icon: "github",
    color: "#00f0ff",
  },
  {
    id: "discord",
    label: "Discord",
    username: "@real_j1nx1e",
    url: "https://discord.com/users/real_j1nx1e",
    icon: "discord",
    color: "#6366f1",
  },
];

const easeOutExpo = [0.16, 1, 0.3, 1] as const;

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const cardFadeUp = {
  hidden: { opacity: 0, y: 50, scale: 0.85 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: easeOutExpo, type: "spring", stiffness: 200, damping: 15 } },
};

export default function SocialSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, var(--color-glow-purple) 0%, transparent 70%)",
        }}
      />

      <motion.div
        className="relative z-10 max-w-md mx-auto"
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
            Connect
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
          className="space-y-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {socials.map((social) => (
            <motion.div key={social.id} variants={cardFadeUp}>
              <SocialCard social={social} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <div className="section-divider" />
    </section>
  );
}
