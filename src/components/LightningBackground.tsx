"use client";

import { useLightning } from "@/hooks/useLightning";

interface LightningBackgroundProps {
  boltCount?: number;
  flashInterval?: number;
  hue?: number;
  className?: string;
}

export default function LightningBackground({
  boltCount = 3,
  flashInterval = 2000,
  hue = 190,
  className = "",
}: LightningBackgroundProps) {
  const canvasRef = useLightning({ boltCount, flashInterval, hue });

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none z-0 ${className}`}
      style={{ opacity: 0.9, mixBlendMode: "screen" as const }}
      aria-hidden="true"
    />
  );
}
