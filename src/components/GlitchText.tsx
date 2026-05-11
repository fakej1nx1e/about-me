"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import type { GlitchTextProps } from "@/types";

export default function GlitchText({
  text,
  className = "",
  style,
  as: Tag = "h1",
  glitchOnHover = false,
  glitchInterval = 3000,
}: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [rgbShift, setRgbShift] = useState(0);

  const triggerGlitch = useCallback(() => {
    if (isGlitching) return;
    setIsGlitching(true);
    setOffsetX((Math.random() - 0.5) * 8);
    setOffsetY((Math.random() - 0.5) * 4);
    setRgbShift(2 + Math.random() * 4);

    setTimeout(() => {
      setIsGlitching(false);
      setOffsetX(0);
      setOffsetY(0);
      setRgbShift(0);
    }, 150 + Math.random() * 200);
  }, [isGlitching]);

  // Auto glitch on interval
  useEffect(() => {
    if (glitchOnHover) return;

    const interval = setInterval(() => {
      triggerGlitch();
    }, glitchInterval + Math.random() * 2000);

    return () => clearInterval(interval);
  }, [glitchInterval, triggerGlitch, glitchOnHover]);

  const TagMotion = motion[Tag as keyof typeof motion] as typeof motion.h1;

  return (
    <TagMotion
      className={`relative inline-block ${className}`}
      style={{ ...style, position: "relative" }}
      onHoverStart={glitchOnHover ? () => triggerGlitch() : undefined}
      animate={
        isGlitching
          ? {
              x: [0, offsetX, -offsetX * 0.5, offsetX * 0.3, 0],
              y: [0, offsetY, -offsetY * 0.3, 0],
            }
          : { x: 0, y: 0 }
      }
      transition={{ duration: 0.15 }}
    >
      {/* Main text */}
      <span className="relative">{text}</span>

      {/* Glitch layers */}
      {isGlitching && (
        <>
          {/* Red shift */}
          <span
            className="absolute inset-0 pointer-events-none"
            style={{
              color: "rgba(255, 0, 0, 0.8)",
              clipPath: `inset(${Math.random() * 40}% 0 ${Math.random() * 40}% 0)`,
              transform: `translate(${rgbShift}px, ${(Math.random() - 0.5) * 2}px)`,
              left: 0,
              top: 0,
            }}
            aria-hidden="true"
          >
            {text}
          </span>

          {/* Cyan shift */}
          <span
            className="absolute inset-0 pointer-events-none"
            style={{
              color: "rgba(0, 240, 255, 0.8)",
              clipPath: `inset(${Math.random() * 40}% 0 ${Math.random() * 40}% 0)`,
              transform: `translate(-${rgbShift}px, ${(Math.random() - 0.5) * 2}px)`,
              left: 0,
              top: 0,
            }}
            aria-hidden="true"
          >
            {text}
          </span>

          {/* White flash */}
          <span
            className="absolute inset-0 pointer-events-none"
            style={{
              color: "rgba(255, 255, 255, 0.9)",
              clipPath: `inset(${20 + Math.random() * 30}% 0 ${20 + Math.random() * 30}% 0)`,
              left: 0,
              top: 0,
            }}
            aria-hidden="true"
          >
            {text}
          </span>
        </>
      )}
    </TagMotion>
  );
}
