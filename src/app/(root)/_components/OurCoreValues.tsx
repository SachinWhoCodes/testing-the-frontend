"use client";

import { TrendingUp, Target, Users, Shield, BarChart3, Award } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";

const coreValues = [
  {
    id: 1,
    icon: TrendingUp,
    title: "Global Growth & Value Conversion",
    description: "We focus on driving growth and unlocking value for our investors across global markets. Our strategies are designed to capitalize on emerging opportunities and convert them into tangible returns.",
  },
  {
    id: 2,
    icon: Target,
    title: "Results-Driven Approach",
    description: "We're committed to delivering results. Our team works tirelessly to drive performance, achieve milestones, and ensure our investors see the outcomes they expect.",
  },
  {
    id: 3,
    icon: Users,
    title: "Investor-Centric Collaboration",
    description: "Your goals are our priority. We work closely with our investors to understand their needs, tailor solutions, and foster strong partnerships that drive mutual success.",
  },
  {
    id: 4,
    icon: Shield,
    title: "Transparency and Integrity",
    description: "Trust is everything. We maintain the highest standards of transparency and integrity in all our dealings, ensuring our investors have the information they need to make informed decisions.",
  },
  {
    id: 5,
    icon: BarChart3,
    title: "Data-Powered Decisions",
    description: "Insights drive our strategy. We leverage data and analytics to inform our decisions, mitigate risks, and seize opportunities that benefit our investors.",
  },
  {
    id: 6,
    icon: Award,
    title: "Commitment to Excellence",
    description: "We strive for excellence in everything we do. From our people to our processes, we're dedicated to delivering exceptional outcomes for our investors.",
  },
];

const OurCoreValues = () => {
  return (
    <section className="relative w-full bg-slate-50 layout-py overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(96,76,195,0.05) 0%, transparent 50%), radial-gradient(circle at 10% 80%, rgba(99,102,241,0.04) 0%, transparent 50%)",
        }}
      />

      <div className="layout-px space-y-12 relative">
        <SectionHeader
          tagline="Our Core Values"
          title="Core Principles That Drive Our Decisions"
          description="We are guided by a set of core values that shape our culture, drive our decisions, and define our commitment to our investors."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-6">
          {coreValues.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.id}
                className="group relative flex flex-col items-center text-center rounded-2xl p-7 xl:p-8 bg-white border border-slate-150 transition-all duration-300 cursor-default overflow-hidden hover:border-primary-blue/30 hover:shadow-xl hover:shadow-primary-blue/8 hover:-translate-y-1"
              >
                {/* Top accent bar — appears on hover */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-0 group-hover:w-16 bg-primary-blue transition-all duration-500 rounded-b-full" />

                {/* Icon — top center, same style for all */}
                <div className="mb-5 w-14 h-14 rounded-2xl flex items-center justify-center bg-primary-blue/6 border border-primary-blue/12 transition-all duration-300 group-hover:bg-primary-blue group-hover:border-primary-blue group-hover:shadow-lg group-hover:shadow-primary-blue/25">
                  <Icon className="w-7 h-7 text-primary-blue transition-colors duration-300 group-hover:text-white" />
                </div>

                {/* Title */}
                <h3 className="text-base xl:text-lg font-bold mb-3 text-slate-900 transition-colors duration-300 group-hover:text-primary-blue">
                  {value.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-500 leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurCoreValues;
