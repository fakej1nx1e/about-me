"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, useSpring } from "framer-motion";
import type { TiltCardProps } from "@/types";

export default function TiltCard({
  children,
  className = "",
  tiltDegree = 10,
  glare = true,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // ─── Smooth spring-powered tilt values ───
  const rotateX = useSpring(0, { stiffness: 400, damping: 15, mass: 0.3 });
  const rotateY = useSpring(0, { stiffness: 400, damping: 15, mass: 0.3 });
  const glareX = useSpring(50, { stiffness: 400, damping: 15 });
  const glareY = useSpring(50, { stiffness: 200, damping: 25 });

  // Sync spring values to CSS custom properties so the glare overlay follows the cursor
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const setGlareX = (v: number) => el.style.setProperty("--glare-x", `${v}%`);
    const setGlareY = (v: number) => el.style.setProperty("--glare-y", `${v}%`);

    const unsubX = glareX.on("change", setGlareX);
    const unsubY = glareY.on("change", setGlareY);

    return () => {
      unsubX();
      unsubY();
    };
  }, [glareX, glareY]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      rotateX.set((-mouseY / (rect.height / 2)) * tiltDegree);
      rotateY.set((mouseX / (rect.width / 2)) * tiltDegree);

      glareX.set(((e.clientX - rect.left) / rect.width) * 100);
      glareY.set(((e.clientY - rect.top) / rect.height) * 100);
    },
    [tiltDegree, rotateX, rotateY, glareX, glareY]
  );

  const handleMouseEnter = useCallback(() => setIsHovered(true), []);
  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    glareX.set(50);
    glareY.set(50);
  }, [rotateX, rotateY, glareX, glareY]);

  return (
    <motion.div
      ref={cardRef}
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1000px",
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
      }}
    >
      {children}

      {/* Glare effect — smooth spring transition */}
      {glare && (
        <motion.div
          className="absolute inset-0 rounded-[inherit] pointer-events-none overflow-hidden"
          style={{ borderRadius: "inherit" }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(255,255,255,0.08) 0%, transparent 60%)",
              // Use CSS custom properties tied to springs
            }}
          />
        </motion.div>
      )}
    </motion.div>
  );
}
