"use client";

import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";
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

const SparkleCursor = dynamic(() => import("@/components/SparkleCursor"), {
  ssr: false,
});

export default function HomePage() {
  return (
    <>
      {/* ─── Terminal-style hack access animation ─── */}
      <HackAccess onFinish={() => console.log("terminal intro finished")} />

      <main className="relative min-h-screen" style={{ background: "var(--color-bg)" }}>
        {/* ─── Background Layers ─── */}
        <AmbientBackground />
        <LightningBackground
          boltCount={3}
          flashInterval={2500}
          hue={190}
        />
        <Scanlines />
        <NoiseOverlay />
        <SparkleCursor />

        {/* ─── Foreground Content ─── */}
        <div className="relative z-10">
          <AnimatePresence mode="wait">
            <HeroSection />
          </AnimatePresence>
          <SocialSection />
          <SkillsSection />
          <ContactSection />
        </div>

        {/* ─── Subtle gradient footer bar ─── */}
        <div
          className="fixed bottom-0 left-0 right-0 h-px z-50 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--color-accent), var(--color-accent-secondary), transparent)",
            opacity: 0.3,
          }}
        />
      </main>
    </>
  );
}
