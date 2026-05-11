"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import SocialSection from "@/components/SocialSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import HackAccess from "@/components/HackAccess";
import AmbientBackground from "@/components/AmbientBackground";

/* ─── Dynamically loaded heavy effect components ─── */
const LightningBackground = dynamic(
  () => import("@/components/LightningBackground"),
  { ssr: false }
);

const Scanlines = dynamic(() => import("@/components/Scanlines"), {
  ssr: false,
});

const NoiseOverlay = dynamic(() => import("@/components/NoiseOverlay"), {
  ssr: false,
});

export default function HomePage() {
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll();
  const scrollSpring = useSpring(scrollYProgress, { stiffness: 200, damping: 20 });
  const scrollScale = useTransform(scrollSpring, [0, 1], [0, 1]);

  const handleEnter = () => {
    setTimeout(() => setReady(true), 100);
  };

  return (
    <>
      <HackAccess onFinish={handleEnter} />

      <motion.main
        className="relative min-h-screen"
        style={{ background: "var(--color-bg)" }}
        initial={{ opacity: 0, y: 80, scale: 0.85, filter: "blur(12px)" }}
        animate={
          ready
            ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
            : { opacity: 0, y: 80, scale: 0.85, filter: "blur(12px)" }
        }
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* ─── Background Layers ─── */}
        <AmbientBackground />
        <LightningBackground boltCount={5} flashInterval={800} hue={190} />
        <Scanlines />
        <NoiseOverlay />

        {/* ─── Foreground Content ─── */}
        <div className="relative z-10">
          <HeroSection />
          <SocialSection />
          <SkillsSection />
          <ContactSection />
        </div>

        {/* ─── Gradient footer bar ─── */}
        <motion.div
          className="fixed bottom-0 left-0 right-0 h-[3px] z-50 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--color-accent), var(--color-accent-secondary), var(--color-accent), transparent)",
            backgroundSize: "200% 100%",
          }}
          initial={{ opacity: 0 }}
          animate={
            ready
              ? { opacity: 0.6, backgroundPosition: ["0% 0%", "200% 0%"] }
              : { opacity: 0 }
          }
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />

        {/* ─── Scroll progress indicator ─── */}
        <motion.div
          className="fixed top-0 left-0 h-[4px] z-[150] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, var(--color-accent), var(--color-accent-secondary), var(--color-accent), var(--color-accent-secondary))",
            backgroundSize: "200% 100%",
            scaleX: scrollScale,
            transformOrigin: "left",
          }}
          animate={
            ready
              ? { backgroundPosition: ["0% 0%", "200% 0%"] }
              : { backgroundPosition: "0% 0%" }
          }
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      </motion.main>
    </>
  );
}
