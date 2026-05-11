"use client";

import { motion } from "framer-motion";
import TiltCard from "./TiltCard";
import type { Skill } from "@/types";

interface SkillBadgeProps {
  skill: Skill;
  index: number;
}

const categoryColors: Record<string, string> = {
  frontend: "#00f0ff",
  backend: "#8b5cf6",
  tools: "#6366f1",
  design: "#f472b6",
};

export default function SkillBadge({ skill, index }: SkillBadgeProps) {
  const color = categoryColors[skill.category] || "#6366f1";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.04,
        duration: 0.35,
        type: "spring",
        stiffness: 150,
        damping: 12,
      }}
      whileHover={{ scale: 1.12, zIndex: 10 }}
      whileTap={{ scale: 0.95 }}
      className="relative"
    >
      <TiltCard tiltDegree={12}>
        <div
          className="relative px-4 py-2.5 rounded-xl cursor-default glass"
          style={{
            border: `1px solid ${color}33`,
            transformStyle: "preserve-3d",
          }}
        >
          {/* Glow dot */}
          <motion.span
            className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full"
            style={{
              background: color,
              boxShadow: `0 0 10px ${color}`,
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <span
            className="text-sm font-mono font-medium tracking-wide"
            style={{
              color,
              textShadow: `0 0 15px ${color}44`,
              transform: "translateZ(15px)",
              display: "block",
            }}
          >
            {skill.icon && <span className="mr-1.5">{skill.icon}</span>}
            {skill.name}
          </span>
        </div>
      </TiltCard>
    </motion.div>
  );
}
