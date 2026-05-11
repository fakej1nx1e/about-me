"use client";

import { useEffect, useMemo, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  duration: number;
  delay: number;
}

const EASE = [0.16, 1, 0.3, 1] as const;
const PARTICLE_COUNT = 50;

function createParticles(count: number): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 5,
      speedX: (Math.random() - 0.5) * 0.8,
      speedY: (Math.random() - 0.5) * 0.8,
      opacity: 0.15 + Math.random() * 0.4,
      duration: 4 + Math.random() * 6,
      delay: Math.random() * 3,
    });
  }
  return particles;
}

export default function AmbientBackground() {
  const particles = useMemo(() => createParticles(PARTICLE_COUNT), []);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const mouseX2 = useMotionValue(50);
  const mouseY2 = useMotionValue(50);

  const springX = useSpring(mouseX, { stiffness: 80, damping: 12 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 12 });
  const springX2 = useSpring(mouseX2, { stiffness: 60, damping: 15 });
  const springY2 = useSpring(mouseY2, { stiffness: 60, damping: 15 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      mouseX.set(x);
      mouseY.set(y);
      mouseX2.set(100 - x);
      mouseY2.set(100 - y);
    },
    [mouseX, mouseY, mouseX2, mouseY2]
  );

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      onMouseMove={handleMouseMove}
      aria-hidden="true"
    >
      {/* Gradient orb 1 — cyan, spring mouse-follow */}
      <motion.div
        className="absolute w-[1000px] h-[1000px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--color-glow-cyan) 0%, transparent 70%)",
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          left: 0,
          top: 0,
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Gradient orb 2 — purple, follows opposite mouse with lag */}
      <motion.div
        className="absolute w-[900px] h-[900px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--color-glow-purple) 0%, transparent 70%)",
          x: springX2,
          y: springY2,
          translateX: "-50%",
          translateY: "-50%",
          right: 0,
          bottom: 0,
        }}
        animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            background: "var(--color-accent)",
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            x: [0, p.speedX * 180, 0],
            y: [0, p.speedY * 180, 0],
            opacity: [p.opacity, p.opacity * 2, p.opacity],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: EASE,
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
