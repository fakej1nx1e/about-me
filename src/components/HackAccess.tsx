"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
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

const LINE_SPEEDS = [12, 10, 8, 12, 8, 20, 6, 30];
const LINE_PAUSES = [150, 120, 150, 120, 200, 800, 180, 1200];
const GLITCH_LINE = 5;
const SUCCESS_LINE = 7;

const SCRAMBLE_CHARS = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`";
const CHAR_SCRAMBLE_LINES = [6, 7];

type Phase = "typing" | "glitch" | "success" | "done";

/* ─── Matrix Rain Canvas ─── */
function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const chars = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789<>/{}[]|&^%$#@!";
    const fontSize = 12;
    const columns: number[] = [];
    let colCount = 0;
    let drops: number[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      colCount = Math.floor(canvas.width / fontSize);
      drops = Array(colCount).fill(1);
      for (let i = 0; i < colCount; i++) {
        drops[i] = Math.random() * -canvas.height;
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize;
        const y = drops[i];

        const brightness = Math.random();
        if (brightness > 0.98) {
          ctx.fillStyle = "rgba(200, 255, 255, 0.9)";
        } else if (brightness > 0.9) {
          ctx.fillStyle = "rgba(0, 240, 255, 0.6)";
        } else {
          ctx.fillStyle = "rgba(0, 240, 255, 0.15)";
        }

        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += fontSize * (0.5 + Math.random() * 0.5);
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.25 }}
      aria-hidden="true"
    />
  );
}

/* ─── Cursor ─── */
function Cursor() {
  return (
    <motion.span
      className="inline-block w-[8px] h-[1.1em] bg-[#00f0ff] align-middle ml-[2px]"
      animate={{ opacity: [1, 0] }}
      transition={{ duration: 0.4, repeat: Infinity, repeatType: "reverse" }}
    />
  );
}

/* ─── Scanlines with dynamic intensity ─── */
function Scanlines({ intensity = 1 }: { intensity?: number }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-10"
      style={{
        background: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(0, 240, 255, ${0.02 * intensity}) 2px,
          rgba(0, 240, 255, ${0.02 * intensity}) 4px
        )`,
        transition: "background 0.1s ease",
      }}
    />
  );
}

/* ─── Screen Tear Bars ─── */
function TearBars({ active }: { active: boolean }) {
  const bars = useMemo(() => {
    if (!active) return [];
    const count = 6 + Math.floor(Math.random() * 8);
    const result = [];
    for (let i = 0; i < count; i++) {
      result.push({
        top: Math.random() * 100,
        height: 3 + Math.random() * 12,
        offset: (Math.random() - 0.5) * 40,
        opacity: 0.15 + Math.random() * 0.4,
      });
    }
    return result;
  }, [active]);

  if (!active || bars.length === 0) return null;

  return (
    <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
      {bars.map((bar, i) => (
        <div
          key={i}
          className="absolute left-0 right-0"
          style={{
            top: `${bar.top}%`,
            height: `${bar.height}px`,
            transform: `translateX(${bar.offset}px)`,
            background: "rgba(0, 240, 255, 0.15)",
            opacity: bar.opacity,
          }}
        />
      ))}
    </div>
  );
}

/* ─── CRT Power-Off Overlay ─── */
function CrtPowerOff({ active, onComplete }: { active: boolean; onComplete: () => void }) {
  const [phase, setPhase] = useState<"idle" | "compress" | "flash" | "fade">("idle");

  useEffect(() => {
    if (!active) {
      setPhase("idle");
      return;
    }

    setPhase("compress");
    const t1 = setTimeout(() => setPhase("flash"), 200);
    const t2 = setTimeout(() => setPhase("fade"), 350);
    const t3 = setTimeout(() => {
      setPhase("idle");
      onComplete();
    }, 600);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [active, onComplete]);

  return (
    <AnimatePresence>
      {phase !== "idle" && (
        <motion.div
          className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center overflow-hidden"
          initial={false}
        >
          {/* Horizontal compress bars */}
          <motion.div
            className="absolute inset-0"
            style={{ background: "#000" }}
            animate={
              phase === "compress"
                ? { scaleY: 0.01, opacity: 1 }
                : phase === "flash"
                  ? { scaleY: 0.01, opacity: 1 }
                  : { scaleY: 0.01, opacity: 0 }
            }
            transition={{ duration: 0.2, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Bright flash */}
          {phase === "flash" && (
            <motion.div
              className="absolute inset-0"
              style={{ background: "#fff" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.8, 0] }}
              transition={{ duration: 0.15 }}
            />
          )}

          {/* Center horizontal line glow */}
          {phase === "compress" && (
            <motion.div
              className="absolute w-full h-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, transparent, #00f0ff, transparent)",
                boxShadow: "0 0 40px #00f0ff, 0 0 80px #00f0ff",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.5, 0] }}
              transition={{ duration: 0.3 }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Static Interference ─── */
function Interference({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let frame = 0;
    let animId: number;

    const draw = () => {
      frame++;
      if (frame % 3 !== 0) {
        animId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const bandCount = 15 + Math.floor(Math.random() * 20);
      for (let i = 0; i < bandCount; i++) {
        const y = Math.random() * canvas.height;
        const h = 1 + Math.random() * 6;
        const alpha = 0.08 + Math.random() * 0.25;
        ctx.fillStyle = `rgba(0, 240, 255, ${alpha})`;
        ctx.fillRect(0, y, canvas.width, h);
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-15 pointer-events-none"
      aria-hidden="true"
    />
  );
}

/* ─── Scramble text helper ─── */
function scrambleText(text: string, progress: number): string {
  if (progress >= 1) return text;
  const visible = Math.floor(text.length * progress);
  const result = text.split("").map((char, i) => {
    if (i < visible) return char;
    if (Math.random() > 0.3) return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
    return char;
  });
  return result.join("");
}

/* ─── Main Component ─── */
export default function HackAccess({ onFinish }: HackAccessProps) {
  const [charIndex, setCharIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [visible, setVisible] = useState(true);
  const [glitchShake, setGlitchShake] = useState(0);
  const [screenFlash, setScreenFlash] = useState(false);
  const [powerOff, setPowerOff] = useState(false);
  const [tearActive, setTearActive] = useState(false);
  const [interferenceActive, setInterferenceActive] = useState(false);
  const [scanlineIntensity, setScanlineIntensity] = useState(1);
  const [, setRgbShift] = useState(0);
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

  /* ─── Typing engine ─── */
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

  /* ─── Glitch phase ─── */
  useEffect(() => {
    if (phase !== "glitch") return;

      setTearActive(true);
    setInterferenceActive(true);
    setScanlineIntensity(10);

    const shakeInterval = setInterval(() => {
      const shake = (Math.random() - 0.5) * 30;
      setGlitchShake(shake);
      setRgbShift(4 + Math.random() * 14);
      setScreenFlash(Math.random() > 0.4);

      if (Math.random() > 0.5) {
        setTearActive(true);
        setTimeout(() => setTearActive(false), 50 + Math.random() * 300);
      }
    }, 25);

    const endTimer = setTimeout(() => {
      clearInterval(shakeInterval);
      setGlitchShake(0);
      setRgbShift(0);
      setScreenFlash(false);
      setTearActive(false);
      setInterferenceActive(false);
      setScanlineIntensity(1);
      setPhase("typing");
      setCharIndex((i) => i + 1);
    }, 3200);

    return () => {
      clearInterval(shakeInterval);
      clearTimeout(endTimer);
    };
  }, [phase]);

  /* ─── Success phase ─── */
  useEffect(() => {
    if (phase !== "success") return;
    const timer = setTimeout(() => setPhase("done"), 1500);
    return () => clearTimeout(timer);
  }, [phase]);

  /* ─── Done phase ─── */
  const handlePowerOffComplete = useCallback(() => {
    setVisible(false);
    onFinish?.();
  }, [onFinish]);

  useEffect(() => {
    if (phase !== "done") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        setPowerOff(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [phase]);

  /* ─── Render line ─── */
  const renderLine = (text: string, index: number) => {
    const lineStart = lineOffsets[index];
    if (charIndex < lineStart) return null;

    const charsVisible = Math.min(Math.max(charIndex - lineStart, 0), text.length);
    const isFullyTyped = charsVisible >= text.length;
    const isTyping = index === currentLineIndex && !isFullyTyped;
    const isGlitchHighlight = index === GLITCH_LINE && phase === "glitch";
    const isPastGlitch = index === GLITCH_LINE && currentLineIndex > GLITCH_LINE;
    const isSuccessHighlight = index === SUCCESS_LINE && phase === "success";
    const isScrambleLine = CHAR_SCRAMBLE_LINES.includes(index) && phase === "typing" && isTyping;

    let displayedText: string;
    if (isFullyTyped) {
      displayedText = text;
    } else if (isScrambleLine) {
      const subProgress = charsVisible / text.length;
      displayedText = scrambleText(text, Math.min(subProgress * 1.5, 1));
    } else {
      displayedText = text.slice(0, charsVisible);
    }

    const shakeX = glitchShake * (index === GLITCH_LINE ? 1 : 0.3);
    const offsetY = index === GLITCH_LINE ? (Math.random() - 0.5) * 3 : 0;

    return (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.12 }}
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
          phase === "glitch" && index === GLITCH_LINE
            ? {
                transform: `translate(${shakeX}px, ${offsetY}px)`,
                textShadow:
                  glitchShake !== 0
                    ? `${(glitchShake * 0.6).toFixed(1)}px 0 rgba(255,0,0,0.6), ${(-glitchShake * 0.6).toFixed(1)}px 0 rgba(0,240,255,0.6)`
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
        ) : isScrambleLine ? (
          <span style={{ color: "rgba(0, 240, 255, 0.6)" }}>{displayedText}</span>
        ) : (
          displayedText
        )}
        {isTyping && !isFullyTyped && <Cursor />}
      </motion.div>
    );
  };

  return (
    <AnimatePresence mode="wait">
      {visible && (
        <motion.div
          key="hack-access"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black"
          style={{ transformStyle: "preserve-3d" }}
          exit={{ opacity: 0, scale: 1.02, filter: "blur(4px)" }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Matrix rain background */}
          <MatrixRain />

          {/* Screen flash */}
          <AnimatePresence>
            {screenFlash && (
              <motion.div
                className="absolute inset-0 z-20 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.15 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.05 }}
                style={{ background: "#fff" }}
              />
            )}
          </AnimatePresence>

          {/* Screen flash during power-off */}
          <AnimatePresence>
            {powerOff && (
              <motion.div
                className="absolute inset-0 z-20 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.6, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                style={{ background: "#fff" }}
              />
            )}
          </AnimatePresence>

          <Interference active={interferenceActive} />
          <Scanlines intensity={scanlineIntensity} />
          <TearBars active={tearActive} />

          {/* CRT power-off */}
          <CrtPowerOff active={powerOff} onComplete={handlePowerOffComplete} />

          {/* CRT vignette */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.9) 100%)",
            }}
          />

          {/* CRT curvature subtle shadow */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              boxShadow:
                "inset 0 0 60px rgba(0,0,0,0.8), inset 0 0 120px rgba(0,0,0,0.3)",
              borderRadius: "0",
            }}
          />

          {/* Terminal window */}
          <div
            className="relative z-0 w-full max-w-[640px] mx-4"
            style={{
              boxShadow:
                powerOff
                  ? "0 0 60px rgba(0, 240, 255, 0.1), 0 0 120px rgba(0, 240, 255, 0.05)"
                  : "0 0 40px rgba(0, 240, 255, 0.05), 0 0 80px rgba(0, 240, 255, 0.02)",
              transition: "box-shadow 0.3s ease",
            }}
          >
            {/* Title bar */}
            <div
              className="flex items-center gap-2 px-4 py-2 border rounded-t-lg border-b-0"
              style={{
                background: "#0a0a0a",
                borderColor: "rgba(0, 240, 255, 0.2)",
              }}
            >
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
              className="p-4 sm:p-6 bg-black/90 border rounded-b-lg min-h-[300px] max-h-[70vh] overflow-y-auto"
              style={{
                borderColor: "rgba(0, 240, 255, 0.2)",
                scrollbarWidth: "thin",
                scrollbarColor: "#00f0ff #000",
              }}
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
                  <div className="flex gap-1 mb-1">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="h-[2px] rounded-full flex-1"
                        style={{
                          background: i / 20 < progress ? "#00f0ff" : "rgba(0, 240, 255, 0.08)",
                          transition: "background 0.2s ease",
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between">
                    <motion.span
                      className="text-[#00f0ff]/30 font-mono text-[10px]"
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      {phase === "glitch" ? "ERROR — RETRYING..." : "TRANSFERRING..."}
                    </motion.span>
                    <span className="text-[#00f0ff]/40 font-mono text-[10px] tabular-nums">
                      {Math.round(progress * 100)}%
                    </span>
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
