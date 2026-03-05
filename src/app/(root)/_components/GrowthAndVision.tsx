"use client";

import { useState } from "react";
import Image from "next/image";
import { PieChart, BarChart3, GitBranch, Target, ArrowUpRight, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";
import { cn } from "@/lib/utils";

const tabsData = [
  {
    id: "market-size",
    title: "Market Size",
    icon: PieChart,
    accent: "from-blue-500 to-indigo-600",
  },
  {
    id: "revenue-model",
    title: "Revenue Model",
    icon: BarChart3,
    accent: "from-violet-500 to-purple-600",
  },
  {
    id: "growth-plan",
    title: "Growth Plan",
    icon: GitBranch,
    accent: "from-emerald-500 to-teal-600",
  },
  {
    id: "investor-opportunity",
    title: "Investor Opportunity",
    icon: Target,
    accent: "from-amber-500 to-orange-500",
  },
];

const contentData = [
  {
    id: "market-size",
    image: "/images/service-1.avif",
    title: "Market Size",
    subtitle: "Building in India, Expanding to World",
    description:
      "We aim to establish a strong presence in India over the next 1-3 years, focusing on community users, influencers, and vendors.",
    stat: { value: "₹2.5T+", label: "Addressable Market" },
    sections: [
      {
        heading: "A Thriving Market, Driven by an Engaged Community",
        content:
          "Talkfever is positioned to capture a growing share of India's booming social media economy, powered by creators, businesses, advertisers, and media partners.",
      },
      {
        heading: "A New Economy for the Digital Age",
        content:
          "Brand partnerships, social commerce, and network valuation (Content, Connect, and Collaborate)",
      },
    ],
  },
  {
    id: "revenue-model",
    image: "/images/service-2.avif",
    title: "Revenue Model",
    subtitle: "A Scalable & Agile Revenue Model",
    description:
      "It is not just about engagement—it's a sustainable, high growth ecosystem with multiple revenue streams. Our diversified model ensures profitability while empowering creators, businesses, and advertisers",
    stat: { value: "7+", label: "Revenue Streams" },
    sections: [
      {
        heading: "Building Tomorrow's Connected Economy",
        content:
          "Talkfever isn't just an idea—it's the future of social media monetization and engagement",
      },
    ],
  },
  {
    id: "growth-plan",
    image: "/images/service-3.avif",
    title: "Growth Plan",
    subtitle: "Growth Plans & Clear Roadmap",
    description:
      "With a structured capital plan, aggressive user acquisition, and strong vendor partnerships, we are on a clear path to long-term success.",
    stat: { value: "3x", label: "Projected YoY Growth" },
    sections: [],
  },
  {
    id: "investor-opportunity",
    image: "/images/service-4.avif",
    title: "Investor Opportunity",
    subtitle: "Redefining social media as a new economy",
    description:
      "Reshaping the digital world to create more value for everyone. Today's decision, Tomorrow's Opportunity.",
    stat: { value: "IPO", label: "Exit Strategy" },
    sections: [
      {
        heading: "It's Right Time, Fearless Decision",
        content: "",
        listItems: [
          "A winning combination for profit making business globally",
          "Highest reward ratio through diverse platform ecosystem",
        ],
      },
      {
        heading: "Your Opportunity, Our Growth Story",
        content:
          "Invest in Talkfever's AI-powered, monetization-first ecosystem — scaling creators, commerce, and ads with clear fund use and strong exit potential.",
      },
    ],
  },
];

const GrowthAndVision = () => {
  const [activeTab, setActiveTab] = useState("market-size");

  const activeContent = contentData.find((content) => content.id === activeTab);
  const activeTabData = tabsData.find((t) => t.id === activeTab);

  return (
    <section className="relative w-full bg-[#f0f0f0] layout-py overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(79,70,229,0.06) 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, rgba(99,102,241,0.05) 0%, transparent 40%)`
        }}
      />

      <div className="layout-px space-y-10 relative">
        <SectionHeader
          tagline="Winning Combination"
          title="We committed to your financial growth"
          description="A next-gen digital ecosystem uniting social media, e-commerce, networking, and ads to drive growth, inclusion, and fair monetization."
          subDescription="We count on your support to shape the future together!"
        />

        {/* Tab Pills */}
        <div
          className="flex gap-3 overflow-x-auto sm:flex-wrap sm:justify-center sm:overflow-visible pb-1"
          role="tablist"
        >
          {tabsData.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2.5 rounded-full transition-all duration-300 font-medium px-5 py-2.5 text-sm shrink-0 border",
                  isActive
                    ? "bg-primary-blue text-white border-primary-blue shadow-lg shadow-primary-blue/20"
                    : "bg-white text-slate-600 border-slate-200 hover:border-primary-blue/40 hover:text-primary-blue hover:shadow-sm"
                )}
                aria-selected={isActive}
                role="tab"
              >
                <IconComponent size={16} />
                <span>{tab.title}</span>
              </button>
            );
          })}
        </div>

        {/* Content Panel */}
        {activeContent && (
          <div
            key={activeTab}
            className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/60 border border-slate-100 animate-in fade-in slide-in-from-bottom-3 duration-500"
            role="tabpanel"
          >
            <div className="grid lg:grid-cols-5 gap-0">
              {/* Image column */}
              <div className="relative lg:col-span-2 h-72 lg:h-full min-h-80">
                <Image
                  src={activeContent.image}
                  alt={`${activeContent.title} illustration`}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                {/* Stat overlay on image */}
                {activeContent.stat && (
                  <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl px-5 py-3 shadow-lg">
                    <p className="text-2xl font-bold text-primary-blue leading-none">{activeContent.stat.value}</p>
                    <p className="text-xs text-slate-500 font-medium mt-1">{activeContent.stat.label}</p>
                  </div>
                )}
              </div>

              {/* Text column */}
              <div className="lg:col-span-3 px-6 py-8 md:p-10 lg:p-12">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br", activeTabData?.accent || "from-blue-500 to-indigo-600")}>
                        {activeTabData && <activeTabData.icon size={16} className="text-white" />}
                      </div>
                      <span className="text-xs font-bold uppercase tracking-widest text-primary-blue">
                        {activeContent.title}
                      </span>
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 leading-tight">
                      {activeContent.subtitle}
                    </h3>
                  </div>
                  <ArrowUpRight className="size-5 text-slate-300 shrink-0 mt-1" />
                </div>

                {/* Description */}
                <p className="text-slate-600 text-sm lg:text-base leading-relaxed mb-8 border-l-2 border-primary-blue/20 pl-4">
                  {activeContent.description}
                </p>

                {/* Sections */}
                {activeContent.sections.length > 0 && (
                  <div className="space-y-6">
                    {activeContent.sections.map((section, index) => (
                      <div key={index} className="group">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-5 h-5 rounded-full bg-primary-blue/10 flex items-center justify-center shrink-0">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary-blue" />
                          </div>
                          <h5 className="text-sm lg:text-base font-semibold text-slate-800">
                            {section.heading}
                          </h5>
                        </div>
                        <div className="pl-8">
                          {section.content && (
                            <p className="text-sm text-slate-500 leading-relaxed">{section.content}</p>
                          )}
                          {section.listItems && (
                            <ul className="space-y-2 mt-2">
                              {section.listItems.map((item, itemIndex) => (
                                <li key={itemIndex} className="flex items-start gap-3">
                                  <CheckCircle2 className="size-4 text-primary-blue shrink-0 mt-0.5 opacity-70" />
                                  <span className="text-sm text-slate-600">{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default GrowthAndVision;
