"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HackAccessProps {
  onFinish?: () => void;
}

const LINES = [
  "> INITIALIZING SECURE CONNECTION...",
  "> ESTABLISHING ENCRYPTED TUNNEL...",
  "> PROXY CHAIN ACTIVE (3 NODES)",
  "> TARGET: LOCALHOST:8080",
  "> BYPASSING FIREWALL...",
  "> [!] ACCESS DENIED",
  "> RETRYING WITH ELEVATED PRIVILEGES...",
  ">  ACCESS GRANTED",
];

const LINE_SPEEDS = [30, 25, 20, 30, 20, 50, 15, 80];
const LINE_PAUSES = [400, 300, 350, 300, 500, 2000, 400, 3000];
const GLITCH_LINE = 5;
const SUCCESS_LINE = 7;

type Phase = "typing" | "glitch" | "success" | "done";

function Cursor() {
  return (
    <motion.span
      className="inline-block w-[8px] h-[1.1em] bg-[#00f0ff] align-middle ml-[2px]"
      animate={{ opacity: [1, 0] }}
      transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
    />
  );
}

function Scanlines() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-10"
      style={{
        background:
          "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 240, 255, 0.03) 2px, rgba(0, 240, 255, 0.03) 4px)",
      }}
    />
  );
}

export default function HackAccess({
  onFinish,
}: HackAccessProps) {
  const [charIndex, setCharIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [visible, setVisible] = useState(true);
  const [glitchShake, setGlitchShake] = useState(0);
  const [screenFlash, setScreenFlash] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  const fullText = LINES.join("\n");
  const totalChars = fullText.length;

  const lineOffsets = useMemo(() => {
    const offsets: number[] = [];
    let acc = 0;
    for (const line of LINES) {
      offsets.push(acc);
      acc += line.length + 1;
    }
    return offsets;
  }, []);

  const currentLineIndex = useMemo(() => {
    for (let i = LINES.length - 1; i >= 0; i--) {
      if (charIndex >= lineOffsets[i]) return i;
    }
    return 0;
  }, [charIndex, lineOffsets]);

  const progress = Math.min(charIndex / totalChars, 1);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [charIndex]);

  useEffect(() => {
    if (phase !== "typing") return;
    if (charIndex >= totalChars) {
      setPhase("success");
      return;
    }

    const lineIndex = currentLineIndex;
    const charInLine = charIndex - lineOffsets[lineIndex];
    const isNewline = charInLine >= LINES[lineIndex].length;
    const delay = isNewline ? (LINE_PAUSES[lineIndex] ?? 300) : (LINE_SPEEDS[lineIndex] ?? 30);

    const timer = setTimeout(() => {
      const nextIndex = charIndex + 1;

      if (
        lineIndex === GLITCH_LINE &&
        nextIndex >= lineOffsets[GLITCH_LINE] + LINES[GLITCH_LINE].length
      ) {
        setCharIndex(nextIndex);
        setPhase("glitch");
        return;
      }

      setCharIndex(nextIndex);
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, phase, currentLineIndex, lineOffsets, totalChars]);

  useEffect(() => {
    if (phase !== "glitch") return;

    const shakeInterval = setInterval(() => {
      setGlitchShake((Math.random() - 0.5) * 10);
      setScreenFlash(Math.random() > 0.5);
    }, 50);

    const endTimer = setTimeout(() => {
      clearInterval(shakeInterval);
      setGlitchShake(0);
      setScreenFlash(false);
      setPhase("typing");
      setCharIndex((i) => i + 1);
    }, 2000);

    return () => {
      clearInterval(shakeInterval);
      clearTimeout(endTimer);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== "success") return;

    const timer = setTimeout(() => {
      setPhase("done");
    }, 3000);

    return () => clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "done") return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Enter") {
        setVisible(false);
        onFinish?.();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [phase, onFinish]);

  const renderLine = (text: string, index: number) => {
    const lineStart = lineOffsets[index];
    if (charIndex < lineStart) return null;

    const charsVisible = Math.min(Math.max(charIndex - lineStart, 0), text.length);
    const isFullyTyped = charsVisible >= text.length;
    const isTyping = index === currentLineIndex && !isFullyTyped;
    const isGlitchHighlight = index === GLITCH_LINE && (phase === "glitch");
    const isPastGlitch = index === GLITCH_LINE && currentLineIndex > GLITCH_LINE;
    const isSuccessHighlight = index === SUCCESS_LINE && phase === "success";

    const displayedText = isFullyTyped ? text : text.slice(0, charsVisible);

    return (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.15 }}
        className={`font-mono text-sm sm:text-base leading-relaxed whitespace-pre ${
          isSuccessHighlight
            ? "text-[#00f0ff] font-bold"
            : isGlitchHighlight
              ? "text-[#f472b6]"
              : isPastGlitch
                ? "text-[#f472b6]/60"
                : "text-[#00f0ff]"
        }`}
        style={
          isGlitchHighlight
            ? {
                transform: `translate(${glitchShake}px, ${((Math.random() - 0.5) * 2).toFixed(1)}px)`,
                textShadow:
                  glitchShake !== 0
                    ? `${(glitchShake * 0.5).toFixed(1)}px 0 rgba(255,0,0,0.5), ${(-glitchShake * 0.5).toFixed(1)}px 0 rgba(139,92,246,0.5)`
                    : "none",
              }
            : undefined
        }
      >
        {isSuccessHighlight ? (
          <motion.span
            animate={{
              textShadow: [
                "0 0 4px #00f0ff",
                "0 0 20px #00f0ff, 0 0 60px #00f0ff",
                "0 0 4px #00f0ff",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {displayedText}
          </motion.span>
        ) : (
          displayedText
        )}
        {isTyping && <Cursor />}
      </motion.div>
    );
  };

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          key="hack-access"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black"
          exit={{ opacity: 0, scale: 1.02, filter: "blur(4px)" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Screen flash during glitch */}
          <AnimatePresence>
            {screenFlash && (
              <motion.div
                className="absolute inset-0 z-20 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.12 }}
                exit={{ opacity: 0 }}
                style={{ background: "#fff" }}
              />
            )}
          </AnimatePresence>

          <Scanlines />

          {/* CRT vignette */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.85) 100%)",
            }}
          />

          {/* Terminal window */}
          <div
            className="relative z-0 w-full max-w-[640px] mx-4"
            style={{
              boxShadow:
                "0 0 40px rgba(0, 240, 255, 0.05), 0 0 80px rgba(0, 240, 255, 0.02)",
            }}
          >
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-2 bg-[#0a0a0a] border border-[#00f0ff]/20 rounded-t-lg border-b-0">
              <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
              <span className="ml-3 text-[#00f0ff]/50 font-mono text-[10px] sm:text-xs tracking-wide uppercase select-none">
                root@system:~ — access.sh
              </span>
            </div>

            {/* Terminal body */}
            <div
              ref={terminalRef}
              className="p-4 sm:p-6 bg-black/90 border border-[#00f0ff]/20 rounded-b-lg min-h-[300px] max-h-[70vh] overflow-y-auto"
              style={{ scrollbarWidth: "thin", scrollbarColor: "#00f0ff #000" }}
            >
              {LINES.map(renderLine)}

              {/* Progress bar */}
              {phase !== "done" && (
                <motion.div
                  className="mt-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="h-[2px] bg-[#00f0ff]/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-[#00f0ff] rounded-full"
                      animate={{ width: `${progress * 100}%` }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                  </div>
                  <div className="mt-1 text-[#00f0ff]/40 font-mono text-[10px] text-right tabular-nums">
                    {Math.round(progress * 100)}%
                  </div>
                </motion.div>
              )}

              {/* Enter prompt */}
              {phase === "done" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="mt-6 text-center"
                >
                  <motion.span
                    className="text-[#00f0ff]/40 font-mono text-[11px] tracking-[0.2em]"
                    animate={{ opacity: [0.3, 0.8] }}
                    transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse" }}
                  >
                    PRESS [ENTER] TO ACCESS
                  </motion.span>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
