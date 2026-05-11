"use client";

import { useRef, useEffect, useState } from "react";
import type { AnimatedBorderCardProps } from "@/types";

export default function AnimatedBorderCard({
  children,
  className = "",
  colors = ["#00f0ff", "#8b5cf6", "#6366f1", "#00f0ff"],
  animationDuration = 4,
}: AnimatedBorderCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePos({ x, y });
    };

    card.addEventListener("mousemove", handleMouseMove);
    return () => card.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const gradAngle = mousePos.x * 3.6;

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden ${className}`}
      style={{
        background: "#0a0a0a",
        borderRadius: "12px",
      }}
    >
      {/* Animated border gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          padding: "1px",
          borderRadius: "12px",
          background: `conic-gradient(
            from ${gradAngle}deg at ${mousePos.x}% ${mousePos.y}%,
            ${colors.join(", ")}
          )`,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          transition: `background ${animationDuration}s cubic-bezier(0.16, 1, 0.3, 1)`,
        }}
      />

      {/* Inner content */}
      <div className="relative z-10 p-6">{children}</div>
    </div>
  );
}
