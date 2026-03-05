"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles, ArrowRight, TrendingUp, Users, Zap, Shield,
  Globe, Award, ChevronRight, CheckCircle2, Target, BarChart3,
  MapPin, Phone, Mail,
} from "lucide-react";

/* ─── Reusable animation variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};
const stagger = { show: { transition: { staggerChildren: 0.12 } } };

/* ─── Data ─── */
const stats = [
  { value: "2020",  label: "Founded",           icon: Sparkles  },
  { value: "10M+",  label: "Target Users",       icon: Users     },
  { value: "₹2.5T", label: "Market Opportunity", icon: TrendingUp},
  { value: "90%",   label: "Creator Revenue",    icon: Award     },
];

const offerings = [
  {
    icon: Users,
    title: "Creator-Centric Platform",
    desc: "Share content, build communities, and monetize your influence. Creators are the heartbeat of everything we build.",
  },
  {
    icon: Zap,
    title: "Cutting-Edge Features",
    desc: "AI-driven content discovery, advanced analytics, and seamless collaboration tools that keep you ahead of the curve.",
  },
  {
    icon: BarChart3,
    title: "Fair Revenue Sharing",
    desc: "Transparent, equitable revenue distribution. Creators keep 90% - because your work deserves full recognition.",
  },
];

const achievements = [
  {
    icon: TrendingUp,
    title: "Rapid Growth",
    desc: "Millions of creators and users onboarded, with exponential month-over-month engagement.",
  },
  {
    icon: Award,
    title: "Industry Recognition",
    desc: "Featured in top publications and awarded for innovation in the social media space.",
  },
  {
    icon: Globe,
    title: "Strong Community",
    desc: "A vibrant, engaged user base driving meaningful connections across India and beyond.",
  },
];

const advantages = [
  {
    icon: Shield,
    title: "Decentralized Model",
    desc: "Users own their data, content, and earnings - full sovereignty in the digital age.",
    highlight: "Data Sovereignty",
  },
  {
    icon: Zap,
    title: "AI-Powered Discovery",
    desc: "Hyper-personalized content curation and recommendations that surface what matters most.",
    highlight: "Smart Algorithms",
  },
  {
    icon: Target,
    title: "Transparent Revenue",
    desc: "Creators keep 90% of revenue - the most creator-friendly share in the industry.",
    highlight: "90% Share",
  },
];

const timeline = [
  { year: "2020", event: "Talkfever founded in Gwalior, Madhya Pradesh with a mission to democratize social media." },
  { year: "2021", event: "Platform MVP launched; initial creator community formed and first users onboarded." },
  { year: "2022", event: "Series of product iterations; first major community milestones achieved." },
  { year: "2023", event: "Investor onboarding portal development begins; SEBI compliance framework initiated." },
  { year: "2024", event: "SEBI-compliant private placement structure finalised; SAG RTA partnership established." },
  { year: "2025", event: "Fundraising round opens publicly; IPO roadmap published for institutional investors." },
];

/* ─── Shared Section wrapper ─── */
const Section = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <section className={`relative w-full layout-py overflow-hidden ${className}`}>
    {children}
  </section>
);

export default function AboutPage() {
  return (
    <div className="w-full">

      {/* ══════════════════════════════════════
          HERO BANNER — matches main hero theme
      ══════════════════════════════════════ */}
      <section
        className="relative w-full overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1a1140 0%, #2d1b69 40%, #604cc3 75%, #4a3ba0 100%)",
          minHeight: "360px",
        }}
      >
        {/* mesh orbs */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none"
          style={{ background: "radial-gradient(circle, #a78bfa 0%, transparent 65%)" }} />
        <div className="absolute bottom-[-5%] left-[-5%] w-[350px] h-[350px] rounded-full opacity-12 pointer-events-none"
          style={{ background: "radial-gradient(circle, #818cf8 0%, transparent 60%)" }} />
        {/* grid */}
        <div className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }} />
        {/* top hairline glow */}
        <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
          style={{ background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.4), transparent)" }} />

        <div className="relative layout-px flex flex-col items-center justify-center text-center py-24 gap-5">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 text-xs font-semibold text-white/80 uppercase tracking-widest"
            style={{ background: "rgba(255,255,255,0.07)" }}
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          >
            <Sparkles className="size-3.5 text-amber-300" />
            Our Story
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          >
            About{" "}
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg, #c4b5fd, #93c5fd)" }}
            >
              Talkfever
            </span>
          </motion.h1>

          <motion.p
            className="text-white/60 text-base sm:text-lg max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
          >
            Democratizing social media - giving creators full control over their content, data, and earnings since 2020.
          </motion.p>

          <motion.nav
            aria-label="breadcrumb"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          >
            <ol className="inline-flex items-center gap-2 text-sm text-white/50">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><ChevronRight className="size-3.5" /></li>
              <li className="text-white/80 font-medium">About Us</li>
            </ol>
          </motion.nav>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STATS BAR
      ══════════════════════════════════════ */}
      <section className="relative w-full bg-white border-b border-slate-100">
        <motion.div
          className="layout-px grid grid-cols-2 lg:grid-cols-4 divide-x divide-slate-100"
          variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="flex flex-col items-center gap-1.5 py-8 px-4 text-center">
              <div className="w-9 h-9 rounded-xl bg-primary-blue/7 border border-primary-blue/12 flex items-center justify-center mb-1">
                <s.icon className="size-4 text-primary-blue" />
              </div>
              <span className="text-2xl sm:text-3xl font-bold text-slate-900">{s.value}</span>
              <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ══════════════════════════════════════
          WHO WE ARE
      ══════════════════════════════════════ */}
      <Section className="bg-[#f8f9fb]">
        <div className="layout-px">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">
            {/* Text */}
            <motion.div
              className="space-y-6"
              variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
            >
              <motion.span variants={fadeUp} className="inline-block text-xs font-bold uppercase tracking-widest text-primary-blue">
                Who We Are
              </motion.span>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl xl:text-5xl font-bold text-slate-900 leading-tight">
                A revolution in{" "}
                <span className="text-primary-blue">social media</span>{" "}
                for creators
              </motion.h2>
              <motion.p variants={fadeUp} className="text-slate-600 text-base lg:text-lg leading-relaxed">
                Talkfever is a revolutionary social media platform empowering creators, influencers, and communities to connect, collaborate, and monetize their passions. Our mission is to democratize social media, giving users complete control over their content, data, and earnings.
              </motion.p>
              <motion.p variants={fadeUp} className="text-slate-600 text-base lg:text-lg leading-relaxed">
                Since 2020 we have been building a platform that combines social media, e-commerce, and creator tools - unlocking new revenue streams and opportunities for everyone, not just the privileged few.
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-blue text-white text-sm font-semibold hover:bg-primary-blue/90 transition-all duration-200 hover:shadow-lg hover:shadow-primary-blue/25"
                >
                  View Investor Portal <ArrowRight className="size-4" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Visual card */}
            <motion.div
              className="relative hidden lg:flex items-center justify-center"
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              <div className="absolute w-72 h-72 rounded-full opacity-20 blur-3xl"
                style={{ background: "radial-gradient(circle, #a78bfa, transparent 70%)" }} />
              <div
                className="relative rounded-3xl p-7 w-full max-w-sm"
                style={{
                  background: "linear-gradient(160deg, #ffffff 0%, #f5f3ff 100%)",
                  border: "1.5px solid rgba(96,76,195,0.18)",
                  boxShadow: "0 24px 60px rgba(96,76,195,0.1), inset 0 1px 0 rgba(255,255,255,0.8)",
                }}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-blue flex items-center justify-center shrink-0">
                      <Target className="size-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Our Mission</p>
                      <p className="text-sm font-bold text-slate-900">Democratize Social Media</p>
                    </div>
                  </div>
                  <div className="h-px bg-slate-100" />
                  {[
                    "Creators own their content",
                    "Users own their data",
                    "90% revenue stays with creators",
                    "AI-powered, human-centred",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="size-4 text-primary-blue shrink-0 opacity-80" />
                      <span className="text-sm text-slate-600">{item}</span>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400">Platform Origin</p>
                      <p className="text-sm font-bold text-slate-800">Make in India 🇮🇳</p>
                    </div>
                    <div
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-emerald-600"
                      style={{ background: "rgba(52,211,153,0.10)", border: "1px solid rgba(52,211,153,0.22)" }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Growing
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════
          WHAT WE OFFER
      ══════════════════════════════════════ */}
      <Section className="bg-white">
        <div className="layout-px space-y-12">
          <motion.div
            className="text-center max-w-2xl mx-auto space-y-4"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary-blue">What We Offer</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Built for creators,{" "}
              <span className="text-primary-blue">by design</span>
            </h2>
            <p className="text-slate-500 text-base leading-relaxed">
              Everything you need to grow, connect, and earn - all in one platform.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
          >
            {offerings.map((item, i) => (
              <motion.div
                key={i} variants={fadeUp}
                className="group relative flex flex-col items-center text-center rounded-2xl p-8 border border-slate-100 bg-white hover:border-primary-blue/25 hover:shadow-xl hover:shadow-primary-blue/8 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-0 group-hover:w-16 bg-primary-blue transition-all duration-500 rounded-b-full" />
                <div className="mb-5 w-14 h-14 rounded-2xl flex items-center justify-center bg-primary-blue/6 border border-primary-blue/12 group-hover:bg-primary-blue group-hover:border-primary-blue transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary-blue/25">
                  <item.icon className="w-7 h-7 text-primary-blue group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-3 group-hover:text-primary-blue transition-colors duration-300">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ══════════════════════════════════════
          JOURNEY TIMELINE
      ══════════════════════════════════════ */}
      <Section className="bg-[#f8f9fb]">
        <div className="layout-px space-y-12">
          <motion.div
            className="text-center max-w-2xl mx-auto space-y-4"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary-blue">Our Journey</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Five years of{" "}
              <span className="text-primary-blue">building & growing</span>
            </h2>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            {/* Vertical spine */}
            <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-blue/35 via-primary-blue/15 to-transparent -translate-x-1/2" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  className={`relative flex items-start sm:gap-0 gap-6 ${i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.55, delay: i * 0.06 }}
                >
                  {/* dot */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary-blue border-2 border-white shadow-md shadow-primary-blue/30 mt-1 z-10" />
                  {/* card */}
                  <div className={`ml-14 sm:ml-0 sm:w-[46%] ${i % 2 === 0 ? "sm:pr-10" : "sm:pl-10"}`}>
                    <div className="rounded-2xl p-4 sm:p-5 bg-white border border-slate-100 hover:border-primary-blue/20 hover:shadow-md transition-all duration-300">
                      <span className="inline-block text-xs font-bold text-primary-blue mb-1.5">{item.year}</span>
                      <p className="text-sm text-slate-700 leading-relaxed">{item.event}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* ══════════════════════════════════════
          ACHIEVEMENTS
      ══════════════════════════════════════ */}
      <Section className="bg-white">
        <div className="layout-px space-y-12">
          <motion.div
            className="text-center max-w-2xl mx-auto space-y-4"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary-blue">Achievements</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Milestones that{" "}
              <span className="text-primary-blue">define us</span>
            </h2>
            <p className="text-slate-500 text-base leading-relaxed">
              Every number tells a story of real people choosing to build with us.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
          >
            {achievements.map((item, i) => (
              <motion.div
                key={i} variants={fadeUp}
                className="group rounded-2xl overflow-hidden border border-slate-100 hover:border-primary-blue/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary-blue/8"
              >
                <div className="h-1.5 w-full" style={{ background: "linear-gradient(90deg, #604cc3, #818cf8)" }} />
                <div className="p-7 flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-blue/7 border border-primary-blue/12 flex items-center justify-center group-hover:bg-primary-blue group-hover:border-primary-blue transition-all duration-300">
                    <item.icon className="size-6 text-primary-blue group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-primary-blue transition-colors duration-300">{item.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ══════════════════════════════════════
          COMPETITIVE ADVANTAGES
      ══════════════════════════════════════ */}
      <Section className="bg-[#f8f9fb]">
        <div className="layout-px space-y-12">
          <motion.div
            className="text-center max-w-2xl mx-auto space-y-4"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary-blue">Unique Value Proposition</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Why Talkfever is{" "}
              <span className="text-primary-blue">different</span>
            </h2>
            <p className="text-slate-500 text-base leading-relaxed">
              Talkfever puts creators first, offering unparalleled control, transparency, and earning potential.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
          >
            {advantages.map((item, i) => (
              <motion.div
                key={i} variants={fadeUp}
                className="group relative rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "linear-gradient(160deg, #ffffff 0%, #f5f3ff 100%)",
                  border: "1.5px solid rgba(96,76,195,0.15)",
                  boxShadow: "0 4px 20px rgba(96,76,195,0.06)",
                }}
              >
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-primary-blue mb-5"
                  style={{ background: "rgba(96,76,195,0.08)", border: "1px solid rgba(96,76,195,0.15)" }}
                >
                  <span className="w-1 h-1 rounded-full bg-primary-blue" />
                  {item.highlight}
                </div>
                <div className="w-11 h-11 rounded-xl bg-primary-blue/8 border border-primary-blue/15 flex items-center justify-center mb-4 group-hover:bg-primary-blue group-hover:border-primary-blue transition-all duration-300">
                  <item.icon className="size-5 text-primary-blue group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-primary-blue transition-colors duration-300">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ══════════════════════════════════════
          GET IN TOUCH
      ══════════════════════════════════════ */}
      <Section className="bg-white">
        <div className="layout-px space-y-10">
          <motion.div
            className="text-center max-w-2xl mx-auto space-y-4"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary-blue">Get In Touch</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              We&apos;d love to{" "}
              <span className="text-primary-blue">hear from you</span>
            </h2>
            <p className="text-slate-500 text-base leading-relaxed">
              Reach out to our team for investor queries, partnerships, or general enquiries.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl mx-auto"
            variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
          >
            {/* Address */}
            <motion.div
              variants={fadeUp}
              className="group flex flex-col items-center text-center gap-4 rounded-2xl p-7 border border-slate-100 hover:border-primary-blue/20 hover:shadow-lg hover:shadow-primary-blue/8 hover:-translate-y-1 transition-all duration-300"
              style={{ background: "linear-gradient(160deg, #ffffff 0%, #f9f8ff 100%)" }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border transition-all duration-300 group-hover:scale-110"
                style={{ background: "rgba(239,68,68,0.08)", borderColor: "rgba(239,68,68,0.18)" }}
              >
                <MapPin className="size-5 text-rose-500" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Address</p>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  18‑B, Ground Floor, Basant Vihar,<br />Gwalior, Madhya Pradesh, 474004
                </p>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div
              variants={fadeUp}
              className="group flex flex-col items-center text-center gap-4 rounded-2xl p-7 border border-slate-100 hover:border-primary-blue/20 hover:shadow-lg hover:shadow-primary-blue/8 hover:-translate-y-1 transition-all duration-300"
              style={{ background: "linear-gradient(160deg, #ffffff 0%, #f9f8ff 100%)" }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border transition-all duration-300 group-hover:scale-110"
                style={{ background: "rgba(56,189,248,0.08)", borderColor: "rgba(56,189,248,0.18)" }}
              >
                <Phone className="size-5 text-sky-500" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Phone</p>
                <a
                  href="tel:+9102269621912"
                  className="text-sm text-slate-700 font-medium hover:text-primary-blue transition-colors duration-200"
                >
                  +91 022-69621912
                </a>
              </div>
            </motion.div>

            {/* Email */}
            <motion.div
              variants={fadeUp}
              className="group flex flex-col items-center text-center gap-4 rounded-2xl p-7 border border-slate-100 hover:border-primary-blue/20 hover:shadow-lg hover:shadow-primary-blue/8 hover:-translate-y-1 transition-all duration-300"
              style={{ background: "linear-gradient(160deg, #ffffff 0%, #f9f8ff 100%)" }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border transition-all duration-300 group-hover:scale-110"
                style={{ background: "rgba(52,211,153,0.08)", borderColor: "rgba(52,211,153,0.18)" }}
              >
                <Mail className="size-5 text-emerald-500" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Email</p>
                <a
                  href="mailto:info@talkfever.com"
                  className="text-sm text-slate-700 font-medium hover:text-primary-blue transition-colors duration-200"
                >
                  info@talkfever.com
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Section>

      

    </div>
  );
}
