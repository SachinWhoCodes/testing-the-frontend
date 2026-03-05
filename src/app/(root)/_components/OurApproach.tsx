"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";
import { cn } from "@/lib/utils";

/* ─── Per-phase SVG illustrations ─── */
const PhaseIllustration = ({ phaseId }: { phaseId: string }) => {
  const illustrations: Record<string, React.ReactNode> = {
    "investor-onboarding": (
      <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect x="10" y="20" width="40" height="50" rx="4" fill="rgba(96,76,195,0.12)" stroke="rgba(96,76,195,0.35)" strokeWidth="1.5"/>
        <rect x="15" y="28" width="30" height="3" rx="1.5" fill="rgba(96,76,195,0.4)"/>
        <rect x="15" y="35" width="22" height="3" rx="1.5" fill="rgba(96,76,195,0.25)"/>
        <rect x="15" y="42" width="26" height="3" rx="1.5" fill="rgba(96,76,195,0.25)"/>
        <circle cx="82" cy="38" r="18" fill="rgba(96,76,195,0.1)" stroke="rgba(96,76,195,0.3)" strokeWidth="1.5"/>
        <path d="M74 38 C74 33.6 77.6 30 82 30 C86.4 30 90 33.6 90 38 C90 42.4 86.4 46 82 46" stroke="rgba(96,76,195,0.7)" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="82" cy="38" r="5" fill="rgba(96,76,195,0.5)"/>
        <path d="M55 42 L64 38" stroke="rgba(96,76,195,0.4)" strokeWidth="1.5" strokeDasharray="2 2"/>
        <circle cx="55" cy="42" r="2" fill="rgba(96,76,195,0.5)"/>
        <circle cx="64" cy="38" r="2" fill="rgba(96,76,195,0.5)"/>
        <rect x="68" y="52" width="28" height="14" rx="3" fill="rgba(96,76,195,0.15)" stroke="rgba(96,76,195,0.3)" strokeWidth="1"/>
        <rect x="72" y="56" width="12" height="2" rx="1" fill="rgba(96,76,195,0.5)"/>
        <rect x="72" y="60" width="8" height="2" rx="1" fill="rgba(96,76,195,0.3)"/>
      </svg>
    ),
    "information-memorandum": (
      <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect x="20" y="10" width="50" height="62" rx="4" fill="rgba(96,76,195,0.08)" stroke="rgba(96,76,195,0.3)" strokeWidth="1.5"/>
        <rect x="28" y="20" width="34" height="3" rx="1.5" fill="rgba(96,76,195,0.45)"/>
        <rect x="28" y="27" width="28" height="2" rx="1" fill="rgba(96,76,195,0.25)"/>
        <rect x="28" y="32" width="32" height="2" rx="1" fill="rgba(96,76,195,0.2)"/>
        <rect x="28" y="37" width="24" height="2" rx="1" fill="rgba(96,76,195,0.2)"/>
        <rect x="28" y="46" width="34" height="3" rx="1.5" fill="rgba(96,76,195,0.35)"/>
        <rect x="28" y="53" width="20" height="2" rx="1" fill="rgba(96,76,195,0.2)"/>
        <rect x="28" y="58" width="28" height="2" rx="1" fill="rgba(96,76,195,0.2)"/>
        <circle cx="94" cy="25" r="14" fill="rgba(96,76,195,0.12)" stroke="rgba(96,76,195,0.3)" strokeWidth="1.5"/>
        <path d="M94 19 L94 26 L98 30" stroke="rgba(96,76,195,0.6)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="94" cy="25" r="2" fill="rgba(96,76,195,0.6)"/>
        <rect x="80" y="45" width="28" height="20" rx="3" fill="rgba(96,76,195,0.1)" stroke="rgba(96,76,195,0.25)" strokeWidth="1"/>
        <path d="M84 55 L88 51 L92 55 L96 49 L100 53" stroke="rgba(96,76,195,0.55)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    "pitching-qa": (
      <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect x="8" y="12" width="55" height="38" rx="5" fill="rgba(96,76,195,0.1)" stroke="rgba(96,76,195,0.35)" strokeWidth="1.5"/>
        <circle cx="22" cy="28" r="6" fill="rgba(96,76,195,0.2)" stroke="rgba(96,76,195,0.4)" strokeWidth="1"/>
        <rect x="32" y="24" width="24" height="2.5" rx="1.25" fill="rgba(96,76,195,0.35)"/>
        <rect x="32" y="30" width="18" height="2" rx="1" fill="rgba(96,76,195,0.22)"/>
        <path d="M30 50 L38 50 L35 44" fill="rgba(96,76,195,0.1)" stroke="rgba(96,76,195,0.35)" strokeWidth="1"/>
        <rect x="57" y="28" width="52" height="34" rx="5" fill="rgba(96,76,195,0.08)" stroke="rgba(96,76,195,0.28)" strokeWidth="1.5"/>
        <circle cx="72" cy="43" r="6" fill="rgba(96,76,195,0.18)" stroke="rgba(96,76,195,0.35)" strokeWidth="1"/>
        <rect x="82" y="39" width="20" height="2.5" rx="1.25" fill="rgba(96,76,195,0.3)"/>
        <rect x="82" y="45" width="14" height="2" rx="1" fill="rgba(96,76,195,0.18)"/>
        <path d="M79 62 L87 62 L84 56" fill="rgba(96,76,195,0.08)" stroke="rgba(96,76,195,0.3)" strokeWidth="1"/>
        <circle cx="60" cy="18" r="5" fill="rgba(96,76,195,0.2)" stroke="rgba(96,76,195,0.45)" strokeWidth="1.2"/>
        <path d="M58 18 L60 20 L63 16" stroke="rgba(96,76,195,0.7)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    "corporate-action": (
      <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect x="15" y="15" width="90" height="52" rx="5" fill="rgba(96,76,195,0.07)" stroke="rgba(96,76,195,0.28)" strokeWidth="1.5"/>
        <rect x="15" y="15" width="90" height="14" rx="5" fill="rgba(96,76,195,0.14)" stroke="rgba(96,76,195,0.28)" strokeWidth="1.5"/>
        <rect x="22" y="20" width="8" height="4" rx="1" fill="rgba(96,76,195,0.5)"/>
        <rect x="34" y="20" width="16" height="4" rx="1" fill="rgba(96,76,195,0.3)"/>
        <rect x="54" y="20" width="10" height="4" rx="1" fill="rgba(96,76,195,0.2)"/>
        {/* rows */}
        <rect x="22" y="36" width="76" height="1.5" rx="0.75" fill="rgba(96,76,195,0.12)"/>
        <rect x="22" y="44" width="76" height="1.5" rx="0.75" fill="rgba(96,76,195,0.12)"/>
        <rect x="22" y="52" width="76" height="1.5" rx="0.75" fill="rgba(96,76,195,0.12)"/>
        {/* cols */}
        <rect x="22" y="33" width="20" height="3" rx="1" fill="rgba(96,76,195,0.35)"/>
        <rect x="22" y="41" width="16" height="3" rx="1" fill="rgba(96,76,195,0.2)"/>
        <rect x="22" y="49" width="24" height="3" rx="1" fill="rgba(96,76,195,0.2)"/>
        <rect x="58" y="33" width="14" height="3" rx="1" fill="rgba(96,76,195,0.25)"/>
        <rect x="58" y="41" width="10" height="3" rx="1" fill="rgba(96,76,195,0.2)"/>
        <rect x="58" y="49" width="18" height="3" rx="1" fill="rgba(96,76,195,0.2)"/>
        <circle cx="96" cy="62" r="10" fill="rgba(96,76,195,0.2)" stroke="rgba(96,76,195,0.45)" strokeWidth="1.5"/>
        <path d="M92 62 L95 65 L100 59" stroke="rgba(96,76,195,0.8)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    "allotment-dematerialization": (
      <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect x="30" y="8" width="60" height="65" rx="6" fill="rgba(96,76,195,0.08)" stroke="rgba(96,76,195,0.3)" strokeWidth="1.5"/>
        <rect x="38" y="18" width="44" height="5" rx="2" fill="rgba(96,76,195,0.4)"/>
        <rect x="38" y="28" width="36" height="3" rx="1.5" fill="rgba(96,76,195,0.2)"/>
        <rect x="38" y="34" width="40" height="3" rx="1.5" fill="rgba(96,76,195,0.18)"/>
        <rect x="38" y="44" width="44" height="16" rx="3" fill="rgba(96,76,195,0.12)" stroke="rgba(96,76,195,0.22)" strokeWidth="1"/>
        <rect x="42" y="48" width="18" height="2.5" rx="1.25" fill="rgba(96,76,195,0.4)"/>
        <rect x="42" y="53" width="28" height="2" rx="1" fill="rgba(96,76,195,0.25)"/>
        <rect x="42" y="57" width="22" height="2" rx="1" fill="rgba(96,76,195,0.2)"/>
        <circle cx="88" cy="26" r="11" fill="rgba(96,76,195,0.15)" stroke="rgba(96,76,195,0.35)" strokeWidth="1.5"/>
        <path d="M88 20 L88 27 M85 24 L88 27 L91 24" stroke="rgba(96,76,195,0.65)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="14" cy="52" r="9" fill="rgba(96,76,195,0.12)" stroke="rgba(96,76,195,0.3)" strokeWidth="1.5"/>
        <path d="M11 52 L14 55 L18 49" stroke="rgba(96,76,195,0.7)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    "daily-performance": (
      <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect x="10" y="14" width="100" height="55" rx="5" fill="rgba(96,76,195,0.07)" stroke="rgba(96,76,195,0.28)" strokeWidth="1.5"/>
        {/* Y axis */}
        <line x1="24" y1="22" x2="24" y2="60" stroke="rgba(96,76,195,0.25)" strokeWidth="1"/>
        {/* X axis */}
        <line x1="24" y1="60" x2="104" y2="60" stroke="rgba(96,76,195,0.25)" strokeWidth="1"/>
        {/* Bars */}
        <rect x="30" y="44" width="10" height="16" rx="2" fill="rgba(96,76,195,0.25)"/>
        <rect x="44" y="36" width="10" height="24" rx="2" fill="rgba(96,76,195,0.3)"/>
        <rect x="58" y="28" width="10" height="32" rx="2" fill="rgba(96,76,195,0.4)"/>
        <rect x="72" y="32" width="10" height="28" rx="2" fill="rgba(96,76,195,0.35)"/>
        <rect x="86" y="22" width="10" height="38" rx="2" fill="rgba(96,76,195,0.55)"/>
        {/* trend line */}
        <path d="M35 50 L49 42 L63 34 L77 37 L91 26" stroke="rgba(96,76,195,0.75)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <circle cx="91" cy="26" r="3" fill="rgba(96,76,195,0.8)"/>
      </svg>
    ),
    "transfer-exit": (
      <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <circle cx="25" cy="40" r="16" fill="rgba(96,76,195,0.1)" stroke="rgba(96,76,195,0.3)" strokeWidth="1.5"/>
        <path d="M19 40 C19 36.7 21.7 34 25 34 C28.3 34 31 36.7 31 40" stroke="rgba(96,76,195,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="25" cy="37" r="3.5" fill="rgba(96,76,195,0.4)"/>
        <path d="M42 40 L60 40" stroke="rgba(96,76,195,0.4)" strokeWidth="1.5" strokeDasharray="3 2"/>
        <path d="M56 36 L60 40 L56 44" stroke="rgba(96,76,195,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="78" cy="40" r="16" fill="rgba(96,76,195,0.15)" stroke="rgba(96,76,195,0.4)" strokeWidth="1.5"/>
        <path d="M72 40 C72 36.7 74.7 34 78 34 C81.3 34 84 36.7 84 40" stroke="rgba(96,76,195,0.6)" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="78" cy="37" r="3.5" fill="rgba(96,76,195,0.5)"/>
        <path d="M95 40 L108 40" stroke="rgba(96,76,195,0.4)" strokeWidth="1.5"/>
        <path d="M104 36 L108 40 L104 44" stroke="rgba(96,76,195,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="113" cy="40" r="5" fill="rgba(96,76,195,0.25)" stroke="rgba(96,76,195,0.5)" strokeWidth="1.5"/>
        <path d="M111 40 L113 42 L116 38" stroke="rgba(96,76,195,0.8)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        {/* coins */}
        <ellipse cx="25" cy="56" rx="8" ry="3" fill="rgba(96,76,195,0.2)" stroke="rgba(96,76,195,0.35)" strokeWidth="1"/>
        <ellipse cx="25" cy="54" rx="8" ry="3" fill="rgba(96,76,195,0.25)" stroke="rgba(96,76,195,0.4)" strokeWidth="1"/>
        <ellipse cx="78" cy="58" rx="10" ry="3.5" fill="rgba(96,76,195,0.2)" stroke="rgba(96,76,195,0.35)" strokeWidth="1"/>
        <ellipse cx="78" cy="55" rx="10" ry="3.5" fill="rgba(96,76,195,0.3)" stroke="rgba(96,76,195,0.45)" strokeWidth="1"/>
        <ellipse cx="78" cy="52" rx="10" ry="3.5" fill="rgba(96,76,195,0.35)" stroke="rgba(96,76,195,0.5)" strokeWidth="1"/>
      </svg>
    ),
  };
  return illustrations[phaseId] ?? null;
};

const approachSteps = [
  {
    id: "investor-onboarding",
    title: "Investor Onboarding",
    tag: "Phase 01",
    description: "The beginning of a trustworthy relationship with enhanced connectivity and transparency.",
    content: [
      "Investors onboarding the beginning of trust worthy relationship for shared vision with enhanced connectivity & transparency.",
      "After completion of investor profile, they will get access of pitch deck, business model, performance data matrix and step-by-step process of becoming an investor.",
      "All Retail, HNI or Institutional investors as well as financial consultant, merchant bankers or investment banker, investment advisors or an individual consultant can get registered on exclusive investor portal.",
    ],
    highlight: "Get started with investing in Talkfever!",
  },
  {
    id: "information-memorandum",
    title: "Information Memorandum",
    tag: "Phase 02",
    description: "Access detailed insights into our business model, financials, and growth strategy.",
    content: [
      "Get the information memorandum (IM) on your dashboard and if interested then move to the next step.",
      "Explore our detailed Information Memorandum to understand our business model, financials, growth strategy, and investment highlights.",
    ],
  },
  {
    id: "pitching-qa",
    title: "Pitching & QA Discussion",
    tag: "Phase 03",
    description: "Engage with our visionary team and gain insights into our future growth plans.",
    content: [
      "**Meet:** Know about visionary team, learn about our vision, presentation, future scope evaluation, growth potential and get insights into our growth plans.",
      "**Expression of Interest (EOI):** On the highest satisfaction level, submit your Expression of Interest (EOI) to initiate the investment process and term sheet signing.",
    ],
  },
  {
    id: "corporate-action",
    title: "Corporate Action",
    tag: "Phase 04",
    description: "Tracking initial subscription issues through private placement and shareholder communication.",
    content: [
      "After expression of interest (EOI), we initiate corporate actions for Initial subscription issue through private placement.",
      "Stay updated through our dashboard on major company milestones and regulatory filings.",
    ],
    listItems: [
      "Bonus issues and stock splits",
      "Rights issues and buybacks",
      "Annual General Meetings (AGMs)",
      "Important shareholder communications",
    ],
  },
  {
    id: "allotment-dematerialization",
    title: "Allotment & Demat",
    tag: "Phase 05",
    description: "Clear process and timelines for equity allotment and electronic credit of shares.",
    content: [
      "Understand how we handle equity allotment, including the process, timelines, and requirements. Know what to expect post-investment.",
      "Be informed about dematerializing your equity shares with Talkfever, making it easier to manage and track your investments.",
    ],
  },
  {
    id: "daily-performance",
    title: "Performance Tracking",
    tag: "Phase 06",
    description: "Real-time access to key metrics and growth milestones on our journey.",
    content: [
      "Track Talkfever's performance and stay updated on our progress towards growth milestones.",
      "Access key metrics and updates on our journey directly from your customized investor dashboard.",
    ],
  },
  {
    id: "transfer-exit",
    title: "Transfer & Profitable Exit",
    tag: "Phase 07",
    description: "Flexible exit strategies and proposals direct from your investor panel.",
    content: [
      "Set your offer price, reach out to prospective equity investor buyers on our investor portal and send proposals direct from your investor panel before our IPO.",
      "Receive the amount in your bank, confirm the same, and initiate transfer of equity through delivery instruction slip (DIS).",
      "Our periodic and regular valuation reports will help you to create a best proposal to attract the investor buyers.",
    ],
    highlight: "Join the Talkfever movement. Let's redefine social media, together.",
  },
];

const renderContent = (content: string) => {
  if (content.includes("**")) {
    const parts = content.split("**");
    return (
      <p className="text-slate-600 leading-relaxed text-sm lg:text-[15px]">
        {parts.map((part, index) =>
          index % 2 === 1 ? (
            <strong key={index} className="font-semibold text-slate-800">{part}</strong>
          ) : part,
        )}
      </p>
    );
  }
  return <p className="text-slate-600 leading-relaxed text-sm lg:text-[15px]">{content}</p>;
};

const DetailContent = ({ step }: { step: typeof approachSteps[0] }) => (
  <div className="flex flex-col gap-5 h-full">
    {/* Phase badge + divider */}
    <div className="flex items-center gap-4">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-blue px-3 py-1.5 bg-primary-blue/8 rounded-lg border border-primary-blue/20">
        {step.tag}
      </span>
      <div className="h-px flex-1 bg-gradient-to-r from-primary-blue/25 to-transparent" />
    </div>

    {/* Title */}
    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight tracking-tight">
      {step.title}
    </h2>

    {/* SVG illustration */}
    <div className="w-full h-20 rounded-xl overflow-hidden flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, rgba(96,76,195,0.06) 0%, rgba(99,102,241,0.04) 100%)", border: "1px solid rgba(96,76,195,0.12)" }}>
      <div className="w-[160px] h-[80px]">
        <PhaseIllustration phaseId={step.id} />
      </div>
    </div>

    {/* Content */}
    <div className="space-y-3">
      {step.content.map((c, i) => <div key={i}>{renderContent(c)}</div>)}
    </div>

    {/* List items */}
    {step.listItems && (
      <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 p-4 rounded-xl bg-primary-blue/4 border border-primary-blue/12">
        {step.listItems.map((item, i) => (
          <div key={i} className="flex gap-2.5 items-start">
            <CheckCircle2 className="size-4 text-primary-blue shrink-0 mt-0.5 opacity-80" />
            <span className="text-sm text-slate-600 font-medium">{item}</span>
          </div>
        ))}
      </div>
    )}

    {/* Highlight quote */}
    {step.highlight && (
      <div className="p-4 sm:p-5 rounded-xl border border-primary-blue/18"
        style={{ background: "linear-gradient(135deg, rgba(96,76,195,0.07), rgba(99,102,241,0.04))" }}>
        <div className="flex items-start gap-3">
          <div className="w-1 h-10 bg-primary-blue/40 rounded-full shrink-0 mt-0.5" />
          <p className="text-sm font-semibold text-slate-700 leading-relaxed italic">
            &quot;{step.highlight}&quot;
          </p>
        </div>
      </div>
    )}
  </div>
);

export default function OurApproach() {
  const [activeStepId, setActiveStepId] = useState(approachSteps[0].id);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const activeStep = approachSteps.find((s) => s.id === activeStepId) || approachSteps[0];

  return (
    <section id="approach" className="relative w-full bg-[#f8f9fb] layout-py">
      <div className="layout-px">
        <SectionHeader
          tagline="Strategic Roadmap"
          title="Our Investment Approach"
          description="A systematic, transparent journey designed to guide you from initial interest to successful investment and exit."
        />

        {/* ── DESKTOP (lg+) ── */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 mt-10 items-stretch">

          {/* Left list */}
          <div className="lg:col-span-5 flex flex-col gap-2">
            {approachSteps.map((step, index) => {
              const isActive = activeStepId === step.id;
              return (
                <button
                  key={step.id}
                  onMouseEnter={() => setActiveStepId(step.id)}
                  onClick={() => setActiveStepId(step.id)}
                  className={cn(
                    "relative w-full text-left overflow-hidden cursor-pointer group p-4 xl:p-5 rounded-xl border transition-all duration-300",
                    isActive
                      ? "bg-primary-blue/5 border-primary-blue/30 shadow-sm"
                      : "bg-white border-slate-150 hover:border-slate-250 hover:bg-slate-50/80"
                  )}
                >
                  <div className={cn(
                    "absolute left-0 top-0 bottom-0 w-[3px] bg-primary-blue rounded-r-full transition-transform duration-400 origin-center",
                    isActive ? "scale-y-100" : "scale-y-0"
                  )} />
                  <div className="flex items-center gap-4">
                    <span className={cn(
                      "text-xs font-bold tracking-tight shrink-0 w-5 transition-colors duration-300",
                      isActive ? "text-primary-blue" : "text-slate-300"
                    )}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className={cn(
                        "text-sm font-semibold transition-colors duration-300",
                        isActive ? "text-slate-900" : "text-slate-500 group-hover:text-slate-700"
                      )}>
                        {step.title}
                      </h3>
                      <p className={cn(
                        "text-xs leading-relaxed transition-all duration-300 overflow-hidden",
                        isActive ? "text-slate-400 max-h-10 opacity-100 mt-0.5" : "max-h-0 opacity-0"
                      )}>
                        {step.description}
                      </p>
                    </div>
                    <ArrowRight className={cn(
                      "size-4 shrink-0 transition-all duration-300",
                      isActive ? "text-primary-blue opacity-100" : "text-slate-200 -translate-x-1 opacity-0 group-hover:opacity-60"
                    )} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right detail panel — self-stretch fills full grid height */}
          <div className="lg:col-span-7 self-stretch">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStepId}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="h-full rounded-2xl p-6 xl:p-8 flex flex-col"
                style={{
                  background: "linear-gradient(160deg, #ffffff 0%, #f5f3ff 100%)",
                  border: "1.5px solid rgba(96,76,195,0.22)",
                  boxShadow: "0 4px 24px rgba(96,76,195,0.08), inset 0 1px 0 rgba(96,76,195,0.06)",
                }}
              >
                <DetailContent step={activeStep} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── MOBILE (<lg): accordion ── */}
        <div className="lg:hidden mt-8 space-y-3">
          {approachSteps.map((step, index) => {
            const isOpen = mobileOpen === step.id;
            return (
              <div
                key={step.id}
                className="rounded-2xl border overflow-hidden transition-all duration-300"
                style={isOpen
                  ? { border: "1.5px solid rgba(96,76,195,0.25)", boxShadow: "0 4px 16px rgba(96,76,195,0.08)" }
                  : { border: "1.5px solid #e8e8ec", background: "white" }
                }
              >
                <button
                  className="w-full flex items-center gap-4 p-4 sm:p-5 text-left"
                  onClick={() => setMobileOpen(isOpen ? null : step.id)}
                >
                  <span className={cn(
                    "text-xs font-bold shrink-0 w-5 transition-colors",
                    isOpen ? "text-primary-blue" : "text-slate-300"
                  )}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      "text-sm font-semibold transition-colors",
                      isOpen ? "text-slate-900" : "text-slate-600"
                    )}>
                      {step.title}
                    </p>
                    {!isOpen && (
                      <p className="text-xs text-slate-400 mt-0.5 truncate">{step.description}</p>
                    )}
                  </div>
                  <div className={cn(
                    "shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-300",
                    isOpen
                      ? "bg-primary-blue border-primary-blue text-white rotate-180"
                      : "border-slate-200 text-slate-400"
                  )}>
                    <ChevronDown className="size-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-primary-blue/10 bg-white">
                        <DetailContent step={step} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
