"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { MoveRight, TrendingUp, Users, ShieldCheck, BarChart3, ArrowDown, Sparkles } from "lucide-react";
import ComingSoonModal from "@/components/shared/ComingSoonModal";

const heroTitles = [
  { line1: "Get Our PitchDeck,", line2: "Financial Model & Achievements" },
  { line1: "Align Your Vision with", line2: "Our Global Growth Journey" },
  { line1: "Real-Time Investor Dashboard", line2: "for Tracking Growth" },
];

const stats = [
  { icon: TrendingUp,  value: "₹2.5T+", label: "Market Opportunity" },
  { icon: Users,       value: "10M+",   label: "Target Users" },
  { icon: BarChart3,   value: "7+",     label: "Revenue Streams" },
  { icon: ShieldCheck, value: "SEBI",   label: "Compliant Process" },
];

const floatingBadges = [
  { text: "Series A Raising", top: "12%",  left: "62%",  delay: 0    },
  { text: "IPO Exit Strategy", top: "55%", left: "55%",  delay: 0.3  },
  { text: "Make in India 🇮🇳",  top: "78%", left: "68%",  delay: 0.6  },
];

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false);
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText1, setDisplayText1] = useState("");
  const [displayText2, setDisplayText2] = useState("");
  const [phase, setPhase] = useState<"typing1" | "typing2" | "waiting" | "deleting">("typing1");
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const bgY   = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  /* typewriter */
  useEffect(() => {
    const current = heroTitles[titleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "typing1") {
      if (displayText1.length < current.line1.length) {
        timeout = setTimeout(() => setDisplayText1(current.line1.slice(0, displayText1.length + 1)), 42);
      } else {
        timeout = setTimeout(() => setPhase("typing2"), 120);
      }
    } else if (phase === "typing2") {
      if (displayText2.length < current.line2.length) {
        timeout = setTimeout(() => setDisplayText2(current.line2.slice(0, displayText2.length + 1)), 42);
      } else {
        timeout = setTimeout(() => setPhase("waiting"), 2800);
      }
    } else if (phase === "waiting") {
      timeout = setTimeout(() => setPhase("deleting"), 300);
    } else if (phase === "deleting") {
      if (displayText2.length > 0) {
        timeout = setTimeout(() => setDisplayText2(displayText2.slice(0, -1)), 22);
      } else if (displayText1.length > 0) {
        timeout = setTimeout(() => setDisplayText1(displayText1.slice(0, -1)), 22);
      } else {
        setTitleIndex((i) => (i + 1) % heroTitles.length);
        setPhase("typing1");
      }
    }
    return () => clearTimeout(timeout);
  }, [phase, displayText1, displayText2, titleIndex]);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative w-full min-h-screen overflow-hidden flex flex-col"
        style={{ background: "linear-gradient(135deg, #1a1140 0%, #2d1b69 35%, #604cc3 70%, #4a3ba0 100%)" }}
      >
        {/* ── Animated mesh background ── */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
          {/* large orbs */}
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full opacity-20"
            style={{ background: "radial-gradient(circle, #a78bfa 0%, transparent 65%)" }} />
          <div className="absolute bottom-[-5%] left-[-8%] w-[500px] h-[500px] rounded-full opacity-15"
            style={{ background: "radial-gradient(circle, #818cf8 0%, transparent 60%)" }} />
          <div className="absolute top-[30%] left-[40%] w-[300px] h-[300px] rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, #c4b5fd 0%, transparent 60%)" }} />

          {/* grid overlay */}
          <div className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }} />

          {/* diagonal accent line */}
          <div className="absolute top-0 right-0 w-[2px] h-full opacity-10"
            style={{ background: "linear-gradient(180deg, transparent, #a78bfa, transparent)" }} />
        </motion.div>

        {/* ── Floating badges ── */}
        {floatingBadges.map((b, i) => (
          <motion.div
            key={i}
            className="absolute hidden lg:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-white/90 border border-white/15 backdrop-blur-md z-10"
            style={{
              top: b.top, left: b.left,
              background: "rgba(255,255,255,0.08)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.2)",
            }}
            initial={{ opacity: 0, y: 20, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 1 + b.delay, ease: "easeOut" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {b.text}
          </motion.div>
        ))}

        {/* ── Main content ── */}
        <motion.div style={{ opacity }} className="relative z-10 flex-1 flex flex-col">
          <div className="layout-px flex-1 flex items-center">
            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center py-24 lg:py-32">

              {/* LEFT — text */}
              <motion.div
                className="flex flex-col gap-8"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                {/* eyebrow */}
                <motion.div
                  className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full border border-white/15 backdrop-blur-sm text-xs font-semibold text-white/80 uppercase tracking-widest"
                  style={{ background: "rgba(255,255,255,0.07)" }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  <Sparkles className="size-3.5 text-amber-300" />
                  Exclusive Investor Platform
                </motion.div>

                {/* typewriter headline — fixed 3-line block, never expands or shrinks */}
                <div
                  className="overflow-hidden"
                  style={{ height: "calc(3 * 1.12 * clamp(1.875rem, 4vw + 0.5rem, 3.75rem))" }}
                >
                  <h1 className="text-3xl sm:text-4xl lg:text-3xl xl:text-[50px] font-bold text-white leading-[1.12] tracking-tight">
                    {displayText1}
                    {phase === "typing1" && (
                      <span className="inline-block w-0.5 h-[0.9em] ml-0.5 bg-violet-300 align-middle animate-pulse" />
                    )}
                    {displayText1 && <br />}
                    <span className="text-transparent bg-clip-text"
                      style={{ backgroundImage: "linear-gradient(90deg, #c4b5fd, #93c5fd)" }}>
                      {displayText2}
                    </span>
                    {(phase === "typing2" || phase === "waiting") && (
                      <span className="inline-block w-0.5 h-[0.85em] ml-0.5 bg-violet-300 align-middle animate-pulse" />
                    )}
                  </h1>
                </div>

                <p className="text-white/65 text-base lg:text-lg leading-relaxed max-w-lg">
                  Talkfever streamlines the investment journey, providing a transparent, systematic roadmap from initial interest to successful exit.
                </p>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-4">
                  <motion.button
                    onClick={() => setModalOpen(true)}
                    className="group relative flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-primary-blue overflow-hidden cursor-pointer"
                    style={{ background: "white" }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <span className="relative z-10">Get Investment Details</span>
                    <MoveRight className="relative z-10 size-4 group-hover:translate-x-1 transition-transform duration-200" />
                    <div className="absolute inset-0 bg-slate-100 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </motion.button>

                  <motion.a
                    href="#approach"
                    className="flex items-center gap-2 text-white/70 text-sm font-medium hover:text-white transition-colors duration-200"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    <ArrowDown className="size-4 animate-bounce" />
                    Learn How It Works
                  </motion.a>
                </div>

                {/* Stats row */}
                <motion.div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.7 }}
                >
                  {stats.map((s, i) => (
                    <div key={i} className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5">
                        <s.icon className="size-3.5 text-violet-300 shrink-0" />
                        <span className="text-xl sm:text-2xl font-bold text-white">{s.value}</span>
                      </div>
                      <span className="text-[11px] text-white/50 leading-tight">{s.label}</span>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              {/* RIGHT — visual panel */}
              <motion.div
                className="relative hidden lg:flex justify-center items-center"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
              >
                {/* Glow ring behind card */}
                <div className="absolute w-[380px] h-[380px] rounded-full opacity-25 blur-3xl"
                  style={{ background: "radial-gradient(circle, #a78bfa, transparent 70%)" }} />

                {/* Central card */}
                <div className="relative w-full max-w-md rounded-3xl p-1 z-10"
                  style={{
                    background: "linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.04))",
                    boxShadow: "0 32px 80px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.2)",
                  }}>
                  <div className="rounded-[22px] p-7 backdrop-blur-xl"
                    style={{ background: "rgba(255,255,255,0.06)" }}>

                    {/* Card header */}
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <p className="text-white/50 text-xs font-medium uppercase tracking-widest mb-1">Investment Portal</p>
                        <p className="text-white font-bold text-lg">Investor Dashboard</p>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-300"
                        style={{ background: "rgba(52,211,153,0.12)", border: "1px solid rgba(52,211,153,0.25)" }}>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Live
                      </div>
                    </div>

                    {/* Fake chart bars */}
                    <div className="flex items-end gap-2 h-24 mb-5">
                      {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85].map((h, i) => (
                        <motion.div
                          key={i}
                          className="flex-1 rounded-t-sm"
                          style={{
                            background: i === 9
                              ? "linear-gradient(180deg, #c4b5fd, #818cf8)"
                              : "rgba(255,255,255,0.12)",
                            height: `${h}%`,
                          }}
                          initial={{ scaleY: 0, originY: "bottom" }}
                          animate={{ scaleY: 1 }}
                          transition={{ delay: 0.5 + i * 0.05, duration: 0.5, ease: "easeOut" }}
                        />
                      ))}
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "Portfolio Value", val: "+24.8%", color: "text-emerald-300" },
                        { label: "Active Investors", val: "1,240+", color: "text-white" },
                        { label: "Valuation", val: "↑ Q4", color: "text-violet-300" },
                      ].map((m, i) => (
                        <div key={i} className="rounded-xl p-3 text-center"
                          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>
                          <p className={`font-bold text-sm ${m.color}`}>{m.val}</p>
                          <p className="text-white/40 text-[10px] mt-0.5 leading-tight">{m.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Progress bar */}
                    <div className="mt-5">
                      <div className="flex justify-between mb-1.5">
                        <span className="text-white/50 text-xs">Fundraising Progress</span>
                        <span className="text-white/80 text-xs font-semibold">68%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: "linear-gradient(90deg, #818cf8, #c4b5fd)" }}
                          initial={{ width: 0 }}
                          animate={{ width: "68%" }}
                          transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating mini cards */}
                <motion.div
                  className="absolute -left-10 top-12 rounded-2xl px-4 py-3 text-white z-20"
                  style={{
                    background: "rgba(255,255,255,0.10)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    backdropFilter: "blur(12px)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.3 }}
                >
                  <p className="text-[10px] text-white/50 uppercase tracking-wider mb-1">Round Size</p>
                  <p className="font-bold text-base">₹5 Cr</p>
                </motion.div>

                <motion.div
                  className="absolute -right-8 bottom-16 rounded-2xl px-4 py-3 text-white z-20"
                  style={{
                    background: "rgba(255,255,255,0.10)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    backdropFilter: "blur(12px)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
                  }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.5 }}
                >
                  <p className="text-[10px] text-white/50 uppercase tracking-wider mb-1">Min Investment</p>
                  <p className="font-bold text-base">₹25K</p>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* ── Bottom wave / scroll indicator ── */}
          <div className="relative h-20 flex items-end justify-center pb-6">
            <motion.div
              className="flex flex-col items-center gap-2 text-white/30 text-xs"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="uppercase tracking-widest text-[10px]">Scroll to explore</span>
              <div className="w-px h-8" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.3), transparent)" }} />
            </motion.div>
          </div>
        </motion.div>
      </section>

      <ComingSoonModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
