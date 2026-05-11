"use client";

import { useRef, useEffect, useCallback } from "react";
import type { LightningBolt } from "@/types";

interface UseLightningOptions {
  boltCount?: number;
  minBranches?: number;
  maxBranches?: number;
  flashInterval?: number;
  hue?: number;
}

function generateBolt(
  id: number,
  width: number,
  height: number,
  minBranches: number,
  maxBranches: number,
  hue: number
): LightningBolt {
  const points: { x: number; y: number }[] = [];
  const startX = Math.random() * width;
  points.push({ x: startX, y: 0 });

  const segments = 8 + Math.floor(Math.random() * 8);
  const branchCount =
    minBranches + Math.floor(Math.random() * (maxBranches - minBranches + 1));

  let prevX = startX;
  let prevY = 0;

  for (let i = 1; i <= segments; i++) {
    const y = (height / segments) * i + (Math.random() - 0.5) * (height / segments) * 0.5;
    const x = prevX + (Math.random() - 0.5) * 120;

    if (x > 0 && x < width) {
      points.push({ x, y });
      prevX = x;
      prevY = y;
    } else {
      points.push({
        x: prevX + (Math.random() - 0.5) * 60,
        y,
      });
    }

    // Add branches
    if (i > 2 && i < segments - 1 && Math.random() > 0.5 && branchCount > 0) {
      const branchLength = 30 + Math.random() * 80;
      const angle = (Math.random() - 0.5) * Math.PI * 0.6;
      const endX = points[points.length - 1].x + Math.cos(angle) * branchLength;
      const endY = points[points.length - 1].y + Math.sin(angle) * branchLength * 0.5;
      if (endX > 0 && endX < width) {
        points.push({ x: endX, y: endY });
        points.push({ x: points[points.length - 2].x, y: points[points.length - 2].y }); // return to main path
      }
    }
  }

  return {
    id,
    points,
    opacity: 0.6 + Math.random() * 0.4,
    width: 1 + Math.random() * 2,
    hue: hue + (Math.random() - 0.5) * 40,
    life: 0,
    maxLife: 30 + Math.floor(Math.random() * 40),
  };
}

export function useLightning({
  boltCount = 3,
  minBranches = 1,
  maxBranches = 3,
  flashInterval = 2000,
  hue = 190,
}: UseLightningOptions = {}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boltsRef = useRef<LightningBolt[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const nextIdRef = useRef(0);
  const lastFlashRef = useRef(0);

  const addBolt = useCallback(
    (width: number, height: number) => {
      const bolt = generateBolt(
        nextIdRef.current++,
        width,
        height,
        minBranches,
        maxBranches,
        hue
      );
      boltsRef.current.push(bolt);
    },
    [minBranches, maxBranches, hue]
  );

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

    // Initial bolts
    for (let i = 0; i < boltCount; i++) {
      setTimeout(() => addBolt(canvas.width, canvas.height), i * 300);
    }

    const animate = (timestamp: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Random flash
      if (timestamp - lastFlashRef.current > flashInterval + Math.random() * 2000) {
        addBolt(canvas.width, canvas.height);
        lastFlashRef.current = timestamp;

        // Add extra flash sometimes
        if (Math.random() > 0.6) {
          setTimeout(() => addBolt(canvas.width, canvas.height), 100 + Math.random() * 200);
        }
      }

      // Update and draw bolts
      boltsRef.current = boltsRef.current.filter((bolt) => {
        bolt.life++;
        const progress = bolt.life / bolt.maxLife;
        const alpha = bolt.opacity * (1 - progress);

        if (alpha <= 0) return false;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(bolt.points[0].x, bolt.points[0].y);

        for (let i = 1; i < bolt.points.length; i++) {
          ctx.lineTo(bolt.points[i].x, bolt.points[i].y);
        }

        // Glow effect
        ctx.shadowColor = `hsla(${bolt.hue}, 100%, 70%, ${alpha * 0.6})`;
        ctx.shadowBlur = 20;

        // Main bolt
        ctx.strokeStyle = `hsla(${bolt.hue}, 100%, 80%, ${alpha})`;
        ctx.lineWidth = bolt.width * (1 + progress * 0.5);
        ctx.stroke();

        // Inner bright core
        ctx.shadowBlur = 40;
        ctx.strokeStyle = `hsla(${bolt.hue}, 100%, 95%, ${alpha * 0.8})`;
        ctx.lineWidth = bolt.width * 0.3;
        ctx.stroke();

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
  }, [boltCount, addBolt, flashInterval, hue]);

  return canvasRef;
}
