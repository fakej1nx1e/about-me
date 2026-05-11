"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import type { GlitchTextProps } from "@/types";

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export default function GlitchText({
  text,
  className = "",
  style,
  as: Tag = "h1",
  glitchOnHover = false,
  glitchInterval = 3000,
}: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false);
  const glitchRef = useRef({ offsetX: 0, offsetY: 0, rgbShift: 0 });

  const triggerGlitch = useCallback(() => {
    if (isGlitching) return;
    setIsGlitching(true);
    glitchRef.current = {
      offsetX: rand(-10, 10),
      offsetY: rand(-5, 5),
      rgbShift: 4 + Math.random() * 8,
    };

    setTimeout(() => {
      setIsGlitching(false);
      glitchRef.current = { offsetX: 0, offsetY: 0, rgbShift: 0 };
    }, 200 + Math.random() * 300);
  }, [isGlitching]);

  useEffect(() => {
    if (glitchOnHover) return;
    const interval = setInterval(() => {
      triggerGlitch();
    }, glitchInterval + Math.random() * 1000);
    return () => clearInterval(interval);
  }, [glitchInterval, triggerGlitch, glitchOnHover]);

  const TagMotion = motion[Tag as keyof typeof motion] as typeof motion.h1;
  const { offsetX, offsetY, rgbShift } = glitchRef.current;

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
      <span className="relative">{text}</span>

      {isGlitching && (
        <>
          <span
            className="absolute inset-0 pointer-events-none"
            style={{
              color: "rgba(255, 0, 0, 0.8)",
              clipPath: `inset(${rand(0, 40)}% 0 ${rand(0, 40)}% 0)`,
              transform: `translate(${rgbShift}px, ${rand(-1, 1)}px)`,
              left: 0, top: 0,
            }}
            aria-hidden="true"
          >
            {text}
          </span>
          <span
            className="absolute inset-0 pointer-events-none"
            style={{
              color: "rgba(0, 240, 255, 0.8)",
              clipPath: `inset(${rand(0, 40)}% 0 ${rand(0, 40)}% 0)`,
              transform: `translate(-${rgbShift}px, ${rand(-1, 1)}px)`,
              left: 0, top: 0,
            }}
            aria-hidden="true"
          >
            {text}
          </span>
          <span
            className="absolute inset-0 pointer-events-none"
            style={{
              color: "rgba(255, 255, 255, 0.9)",
              clipPath: `inset(${rand(20, 50)}% 0 ${rand(20, 50)}% 0)`,
              left: 0, top: 0,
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
