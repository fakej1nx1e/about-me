"use client";

import { motion } from "framer-motion";
import TiltCard from "./TiltCard";
import type { SocialLink } from "@/types";

interface SocialCardProps {
  social: SocialLink;
}

const iconMap: Record<string, string> = {
  github: "⌘",
  twitter: "𝕏",
  discord: "◆",
  youtube: "▶",
  instagram: "◈",
  linkedin: "⬡",
  website: "⊡",
  email: "✉",
  tiktok: "♬",
  twitch: "⚡",
  default: "◎",
};

const springHover = { type: "spring" as const, stiffness: 400, damping: 12 };

export default function SocialCard({ social }: SocialCardProps) {
  const Icon = iconMap[social.icon] || iconMap.default;

  return (
    <motion.a
      href={social.url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className="block group"
      aria-label={`${social.label}: ${social.username}`}
    >
      <TiltCard tiltDegree={8} glare>
        <div
          className="flex items-center gap-4 px-5 py-4 min-h-[72px] glass"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Icon with orbit ring on hover */}
          <motion.div
            className="relative flex items-center justify-center w-12 h-12 rounded-xl text-xl flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${social.color}22, transparent)`,
              border: `1px solid ${social.color}33`,
              color: social.color,
              textShadow: `0 0 20px ${social.color}66`,
              transform: "translateZ(20px)",
            }}
            whileHover={{ scale: 1.18 }}
            transition={springHover}
          >
            <span className="relative z-10">{Icon}</span>

            {/* Hover orbit ring */}
            <motion.span
              className="absolute inset-0 rounded-xl pointer-events-none"
              style={{ border: `1px solid ${social.color}44` }}
              initial={{ scale: 1, opacity: 0, rotate: 0 }}
              whileHover={{ scale: 1.3, opacity: 1, rotate: 180 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            />
          </motion.div>

          <div className="flex-1 min-w-0" style={{ transform: "translateZ(10px)" }}>
            <p
              className="text-xs font-mono tracking-widest uppercase"
              style={{ color: social.color, opacity: 0.7 }}
            >
              {social.label}
            </p>
            <p className="text-sm font-medium mt-0.5 truncate" style={{ color: "var(--color-text)" }}>
              {social.username}
            </p>
          </div>

          <motion.div
            className="flex-shrink-0"
            style={{ transform: "translateZ(15px)", color: "var(--color-text-muted)" }}
            initial={{ opacity: 0.4, x: -5 }}
            whileHover={{ opacity: 1, x: 3 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              whileHover={{ x: 2 }}
              transition={{ duration: 0.2 }}
            >
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
          </motion.div>
        </div>
      </TiltCard>
    </motion.a>
  );
}
