"use client";

import { useRef, useCallback, useEffect } from "react";
import { useMousePosition } from "@/hooks/useMousePosition";
import type { Sparkle } from "@/types";

export default function SparkleCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sparklesRef = useRef<Sparkle[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const nextIdRef = useRef(0);
  const mousePos = useMousePosition();
  const lastPosRef = useRef({ x: 0, y: 0 });
  const throttleRef = useRef(0);

  const addSparkle = useCallback((x: number, y: number) => {
    const count = 1 + Math.floor(Math.random() * 2);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 3;
      sparklesRef.current.push({
        id: nextIdRef.current++,
        x: x + (Math.random() - 0.5) * 4,
        y: y + (Math.random() - 0.5) * 4,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 20 + Math.floor(Math.random() * 30),
        size: 1.5 + Math.random() * 2.5,
        hue: 190 + Math.random() * 60,
      });
    }

    // Limit total sparkles
    if (sparklesRef.current.length > 200) {
      sparklesRef.current = sparklesRef.current.slice(-150);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Check mouse movement
      const dx = mousePos.x - lastPosRef.current.x;
      const dy = mousePos.y - lastPosRef.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      throttleRef.current++;
      if (dist > 0.5 && throttleRef.current % 1 === 0) {
        addSparkle(mousePos.x, mousePos.y);
        lastPosRef.current = { x: mousePos.x, y: mousePos.y };
      }

      // Update and draw sparkles
      sparklesRef.current = sparklesRef.current.filter((sparkle) => {
        sparkle.life++;
        const progress = sparkle.life / sparkle.maxLife;
        const alpha = 1 - progress;

        if (alpha <= 0) return false;

        sparkle.x += sparkle.vx;
        sparkle.y += sparkle.vy;
        sparkle.vx *= 0.96;
        sparkle.vy *= 0.96;

        ctx.save();

        // Glow
        ctx.shadowColor = `hsla(${sparkle.hue}, 100%, 70%, ${alpha * 0.8})`;
        ctx.shadowBlur = 25;

        ctx.beginPath();
        ctx.arc(sparkle.x, sparkle.y, sparkle.size * (1 - progress * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${sparkle.hue}, 100%, 85%, ${alpha})`;
        ctx.fill();

        // Bright core
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(sparkle.x, sparkle.y, sparkle.size * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${sparkle.hue}, 100%, 100%, ${alpha})`;
        ctx.fill();

        // Outer glow ring
        ctx.beginPath();
        ctx.arc(sparkle.x, sparkle.y, sparkle.size * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${sparkle.hue}, 100%, 70%, ${alpha * 0.2})`;
        ctx.fill();

        ctx.restore();
        return true;
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [mousePos, addSparkle]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-30"
      aria-hidden="true"
    />
  );
}
