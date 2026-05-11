"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import SkillBadge from "./SkillBadge";
import type { Skill } from "@/types";

const skills: Skill[] = [
  { name: "TypeScript", level: 95, category: "frontend", icon: "TS" },
  { name: "React", level: 90, category: "frontend", icon: "⚛" },
  { name: "Next.js", level: 88, category: "frontend", icon: "N" },
  { name: "Tailwind CSS", level: 85, category: "frontend", icon: "TW" },
  { name: "Framer Motion", level: 80, category: "frontend", icon: "FM" },
  { name: "Node.js", level: 88, category: "backend", icon: "📦" },
  { name: "Python", level: 82, category: "backend", icon: "🐍" },
  { name: "PostgreSQL", level: 78, category: "backend", icon: "🐘" },
  { name: "GraphQL", level: 75, category: "backend", icon: "◈" },
  { name: "Docker", level: 72, category: "tools", icon: "🐳" },
  { name: "Git", level: 90, category: "tools", icon: "⎇" },
  { name: "Figma", level: 70, category: "design", icon: "◐" },
  { name: "Blender", level: 60, category: "design", icon: "◆" },
  { name: "Rust", level: 55, category: "backend", icon: "🦀" },
  { name: "Redis", level: 68, category: "backend", icon: "⚡" },
  { name: "AWS", level: 72, category: "tools", icon: "☁" },
];

const categories = [
  { key: "frontend", label: "Frontend", color: "#00f0ff" },
  { key: "backend", label: "Backend", color: "#8b5cf6" },
  { key: "tools", label: "Tools & Infra", color: "#6366f1" },
  { key: "design", label: "Design", color: "#f472b6" },
] as const;

/* ─── Stagger variants ─── */
const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const sectionFadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });

  const springProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
  });

  const sectionOpacity = useTransform(springProgress, [0, 0.25], [0, 1]);
  const sectionY = useTransform(springProgress, [0, 0.25], [50, 0]);

  return (
    <section ref={sectionRef} className="relative py-24 px-4">
      {/* Background glow */}
      <div
        className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, var(--color-glow-cyan) 0%, transparent 70%)",
        }}
      />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto"
        style={{ opacity: sectionOpacity, y: sectionY }}
      >
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2
            className="text-xs font-mono tracking-[0.2em] uppercase mb-3"
            style={{ color: "var(--color-text-muted)" }}
          >
            Tech Stack
          </h2>
          <h3
            className="font-mono font-bold"
            style={{
              fontSize: "clamp(1.5rem, 5vw, 2.5rem)",
              color: "var(--color-text)",
            }}
          >
            <span style={{ color: "var(--color-accent)", opacity: 0.6 }}>&lt;</span>{" "}
            skills &amp; tools{" "}
            <span style={{ color: "var(--color-accent)", opacity: 0.6 }}>/&gt;</span>
          </h3>
          <div
            className="w-16 h-[1px] mx-auto mt-4"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
            }}
          />
        </motion.div>

        {/* Skills by category — stagger */}
        <motion.div
          className="space-y-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {categories.map((cat) => {
            const catSkills = skills.filter((s) => s.category === cat.key);
            if (catSkills.length === 0) return null;

            return (
              <motion.div key={cat.key} variants={sectionFadeUp}>
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    className="w-2 h-2 rounded-full"
                    style={{
                      background: cat.color,
                      boxShadow: `0 0 8px ${cat.color}`,
                    }}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <span
                    className="text-xs font-mono tracking-[0.15em] uppercase"
                    style={{ color: cat.color, opacity: 0.7 }}
                  >
                    {cat.label}
                  </span>
                  <div
                    className="flex-1 h-[1px]"
                    style={{
                      background: `linear-gradient(90deg, ${cat.color}55, transparent)`,
                    }}
                  />
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {catSkills.map((skill, index) => (
                    <SkillBadge key={skill.name} skill={skill} index={index} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
