"use client";

import { useRef, useCallback } from "react";
import type { ParallaxValues } from "@/types";

interface UseParallaxOptions {
  tiltDegree?: number;
  perspective?: number;
  scale?: number;
  speed?: number;
}

export function useParallax<T extends HTMLElement>({
  tiltDegree = 10,
  perspective = 1000,
  scale = 1.02,
  speed = 0.5,
}: UseParallaxOptions = {}) {
  const ref = useRef<T>(null);
  const valuesRef = useRef<ParallaxValues>({
    rotateX: 0,
    rotateY: 0,
    translateX: 0,
    translateY: 0,
  });
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<T>) => {
      const el = ref.current;
      if (!el) return;

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;

        valuesRef.current = {
          rotateX: (-mouseY / (rect.height / 2)) * tiltDegree * speed,
          rotateY: (mouseX / (rect.width / 2)) * tiltDegree * speed,
          translateX: (mouseX / (rect.width / 2)) * 5 * speed,
          translateY: (mouseY / (rect.height / 2)) * 5 * speed,
        };

        el.style.transform = `
          perspective(${perspective}px)
          rotateX(${valuesRef.current.rotateX}deg)
          rotateY(${valuesRef.current.rotateY}deg)
          scale3d(${scale}, ${scale}, ${scale})
          translate3d(${valuesRef.current.translateX}px, ${valuesRef.current.translateY}px, 0)
        `;
      });
    },
    [tiltDegree, perspective, scale, speed]
  );

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    valuesRef.current = { rotateX: 0, rotateY: 0, translateX: 0, translateY: 0 };
    el.style.transform = `
      perspective(${perspective}px)
      rotateX(0deg) rotateY(0deg)
      scale3d(1, 1, 1)
      translate3d(0px, 0px, 0)
    `;
    el.style.transition = "transform 0.5s ease-out";
    setTimeout(() => {
      if (el) el.style.transition = "";
    }, 500);
  }, [perspective]);

  return { ref, handleMouseMove, handleMouseLeave };
}
