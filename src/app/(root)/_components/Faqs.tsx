"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SectionHeader from "@/components/shared/SectionHeader";
import { cn } from "@/lib/utils";
import { Building2, TrendingUp } from "lucide-react";

const businessFaqs = [
  {
    id: "biz-1",
    question: "What is Talkfever?",
    answer:
      "Talkfever is a next-gen digital ecosystem combining social media, e-commerce, networking, and ads to drive growth and inclusion. We revolutionize industries with dynamic digital solutions tailored to meet contemporary demands.",
  },
  {
    id: "biz-2",
    question: "What is information memorandum?",
    answer:
      "It's a comprehensive guide outlining our business model, financials, growth strategy, and investment highlights. You'll get access to this detailed document after completing your investor profile.",
  },
  {
    id: "biz-3",
    question: "What happens after submitting my Expression of Interest (EOI)?",
    answer:
      "After EOI submission, we initiate corporate actions for the initial subscription issue through private placement. An offer letter with the fundraising goal will be sent to interested investors for their acceptance and payment within the offer window.",
  },
  {
    id: "biz-4",
    question: "How does equity allotment work?",
    answer:
      "Post verification of your application and payment, shares are allotted based on the investment amount. You will receive an allotment advice, and the shares will be credited directly to your demat account electronically.",
  },
];

const investmentFaqs = [
  {
    id: "inv-1",
    question: "How do I invest in Talkfever?",
    answer:
      "You can invest through our Investor Onboarding process on the portal. After completing your profile, you'll get access to our pitch deck, financial models, and the step-by-step process to become an investor.",
  },
  {
    id: "inv-2",
    question: "Who can invest in Talkfever?",
    answer:
      "Retail, HNI, institutional investors, financial consultants, merchant bankers, and investment advisors can all invest through our exclusive investor portal.",
  },
  {
    id: "inv-3",
    question: "How can I track Talkfever's performance and my share value?",
    answer:
      "You can track performance through the Talkfever investor portal. We provide a Daily Performance Tracking feature, periodic email updates, and valuation reports based on both internal metrics and external SEBI-registered valuer assessments.",
  },
  {
    id: "inv-4",
    question: "How do I exit my investment?",
    answer:
      "You can exit by transferring shares to another investor, selling to existing shareholders, or using our upcoming live buy/sell terminal for retail investors. All transfers are subject to regulatory compliance and company approval.",
  },
];

const tabs = [
  {
    id: "business",
    label: "Business Information",
    icon: Building2,
    faqs: businessFaqs,
    count: businessFaqs.length,
  },
  {
    id: "investment",
    label: "Investment Opportunity",
    icon: TrendingUp,
    faqs: investmentFaqs,
    count: investmentFaqs.length,
  },
];

const Faqs = () => {
  const [activeTab, setActiveTab] = useState("business");

  const activeTabData = tabs.find((t) => t.id === activeTab)!;

  return (
    <section id="faq" className="relative w-full bg-slate-50 layout-py border-t border-border/10 transition-colors duration-300 overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-96 h-96 opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at top right, rgba(79,70,229,0.12) 0%, transparent 70%)",
        }}
      />

      <div className="layout-px space-y-10 relative">
        <SectionHeader
          tagline="Got a question?"
          title="Frequently Asked Questions"
          description="Find answers to common questions about investing in Talkfever, our processes, and how we drive impactful transformations."
        />

        {/* Tab switcher */}
        <div className="flex justify-center">
          <div className="inline-flex bg-white rounded-2xl p-1.5 shadow-sm border border-slate-100 gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
                    isActive
                      ? "bg-primary-blue text-white shadow-md shadow-primary-blue/25"
                      : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                  )}
                >
                  <Icon className="size-4" />
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      "text-xs px-1.5 py-0.5 rounded-full font-semibold transition-colors duration-300",
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-100 text-slate-500"
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ content */}
        <div
          key={activeTab}
          className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-3 duration-500"
        >
          {/* Panel header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-primary-blue/8 flex items-center justify-center">
              <activeTabData.icon className="size-4 text-primary-blue" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{activeTabData.label}</h3>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <Accordion type="single" collapsible className="w-full space-y-3">
            {activeTabData.faqs.map((faq, index) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="border border-slate-150 rounded-2xl px-5 py-1 bg-white hover:border-primary-blue/30 transition-all duration-300 data-[state=open]:border-primary-blue/30 data-[state=open]:shadow-sm data-[state=open]:shadow-primary-blue/5"
              >
                <AccordionTrigger className="text-left hover:no-underline py-4 text-slate-800 font-semibold text-sm sm:text-base group">
                  <div className="flex items-center gap-3 pr-4">
                    <span className="text-xs font-bold text-slate-300 shrink-0 w-5">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="group-hover:text-primary-blue transition-colors duration-200">
                      {faq.question}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-slate-500 leading-relaxed pb-4 text-sm sm:text-base pl-8">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default Faqs;
