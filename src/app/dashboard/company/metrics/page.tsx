"use client";

import * as React from "react";
import DashHeader from "@/components/dashboard/DashHeader";
import { metrics } from "@/data/profile";
import {
  TrendingUp,
  Users,
  Activity,
  Wallet,
  BarChart3,
  PieChart,
  Landmark,
  LucideIcon,
} from "lucide-react";
import AudienceMetricsChart from "./_components/AudienceMetricsChart";

const iconMap: Record<string, LucideIcon> = {
  userBase: Users,
  monthlyActiveUsers: Activity,
  dailyActiveUsers: TrendingUp,
  keyAssetValue: Wallet,
  userGrowthRate: BarChart3,
  estimatedValuation: PieChart,
  fairMarketValue: Landmark,
};

const colorMap: Record<string, { bg: string; text: string }> = {
  userBase: { bg: "bg-blue-50", text: "text-blue-600" },
  monthlyActiveUsers: { bg: "bg-purple-50", text: "text-primary-blue" },
  dailyActiveUsers: { bg: "bg-emerald-50", text: "text-emerald-600" },
  keyAssetValue: { bg: "bg-orange-50", text: "text-orange-600" },
  userGrowthRate: { bg: "bg-cyan-50", text: "text-cyan-600" },
  estimatedValuation: { bg: "bg-rose-50", text: "text-rose-600" },
  fairMarketValue: { bg: "bg-amber-50", text: "text-amber-600" },
};

const labelMap: Record<string, string> = {
  userBase: "User Base",
  monthlyActiveUsers: "Monthly Active Users (MAU)",
  dailyActiveUsers: "Daily Active Users (DAU)",
  userGrowthRate: "User Growth Rate",
  keyAssetValue: "Key Asset Value",
  estimatedValuation: "Estimated Valuation",
  fairMarketValue: "Fair Market Value",
};

const Page = () => {
  const renderMetricCard = (key: string, data: { value: string | number; change?: string }) => {
    const Icon = iconMap[key] || Activity;
    const styles = colorMap[key] || { bg: "bg-gray-50", text: "text-black/70" };
    const label = labelMap[key] || key;

    return (
      <div
        key={key}
        className="bg-white p-4 sm:p-5 rounded-md border border-gray-200/50 hover:border-purple-200 hover:shadow-sm transition-all duration-300 group"
      >
        <div className="flex items-center justify-between mb-4">
          <div className={`p-2.5 rounded-xl ${styles.bg} ${styles.text} transition-transform group-hover:scale-110 duration-300`}>
            <Icon className="size-5" />
          </div>
          {data.change && (
            <span className="text-[0.625rem] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 uppercase tracking-tight">
              {data.change}
            </span>
          )}
        </div>

        <div>
          <p className="text-[0.625rem] font-bold text-gray-400 uppercase tracking-widest mb-1 group-hover:text-gray-500 transition-colors">
            {label}
          </p>
          <h3 className="text-2xl font-black text-black tracking-tight group-hover:text-primary-blue transition-colors">
            {data.value.toLocaleString()}
          </h3>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <DashHeader
        title="Key Metrics"
        description="Track audience growth and financial valuation."
      />

      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-3">
          <div className="w-1.5 h-6 bg-primary-blue rounded-full" />
          Audience Metrics
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {(Object.entries(metrics.audienceMetrics) as [string, { value: string | number; change?: string }][]).map(([key, data]) =>
            renderMetricCard(key, data)
          )}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-3">
          <div className="w-1.5 h-6 bg-emerald-600 rounded-full" />
          Financial Value
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {(Object.entries(metrics.financialValue) as [string, { value: string | number; change?: string }][]).map(([key, data]) =>
            renderMetricCard(key, data)
          )}
        </div>
      </section>

      <section>
        <AudienceMetricsChart />
      </section>
    </div>
  );
};

export default Page;
