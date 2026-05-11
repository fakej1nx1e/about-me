"use client";

import { useMemo } from "react";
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

const pulseDurations = [2, 2.5, 3, 3.5, 4];
const springConfig = { type: "spring" as const, stiffness: 150, damping: 12 };

function getPulseDuration(index: number) {
  return pulseDurations[index % pulseDurations.length];
}

export default function SkillBadge({ skill, index }: SkillBadgeProps) {
  const color = categoryColors[skill.category] || "#6366f1";
  const pulseDuration = useMemo(() => getPulseDuration(index), [index]);
  const shadowStyle = useMemo(
    () => ({ textShadow: `0 0 15px ${color}44` }),
    [color]
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.3, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.02, ...springConfig }}
      whileHover={{ scale: 1.18, zIndex: 10 }}
      whileTap={{ scale: 0.92 }}
      className="relative"
    >
      <TiltCard tiltDegree={15}>
        <div
          className="relative px-4 py-2.5 rounded-xl cursor-default glass"
          style={{
            border: `1px solid ${color}44`,
            transformStyle: "preserve-3d",
          }}
        >
          <motion.span
            className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
            style={{
              background: color,
              boxShadow: `0 0 15px ${color}`,
            }}
            animate={{ scale: [1, 1.6, 1], opacity: [0.7, 1, 0.7] }}
            transition={{
              duration: pulseDuration * 0.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <span
            className="text-sm font-mono font-medium tracking-wide"
            style={{
              color,
              ...shadowStyle,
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
