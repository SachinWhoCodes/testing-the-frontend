"use client";

import { useState } from "react";
import DashHeader from "@/components/dashboard/DashHeader";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import FinancialsTab from "./_component/FinancialsTab";
import GovtFillingTab from "./_component/GovtFillingTab";
import CorporateActionTab from "./_component/CorporateActionTab";
import ValuationReportTab from "./_component/ValuationReportTab";
import InvestorsTab from "./_component/InvestorsTab";

const TABS: string[] = [
  "Valuation Report",
  "Corporate Action",
  "Govt Filling",
  "Investors",
  "Financials",
];


const Page = () => {
  const [activeTab, setActiveTab] = useState("Valuation Report");

  return (
    <div className="flex flex-col gap-6">
      <DashHeader
        title="All Reports"
        description="View detailed information and documents"
      />

      <div className="w-full grid">
        <div className="flex flex-nowrap gap-2 overflow-x-auto scrollbar-hide">
          {TABS.map((tab) => (
            <Button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "whitespace-nowrap px-4 py-2 text-sm font-medium transition-all rounded-full border",
                activeTab === tab
                  ? "bg-primary-blue text-white border-primary-blue shadow-sm"
                  : "bg-white text-black/70 border-gray-200 hover:bg-gray-50 hover:border-gray-300"
              )}
            >
              {tab}
            </Button>
          ))}
        </div>
      </div>

      <div>
        {activeTab === "Financials" && (
          <FinancialsTab />
        )}
        {activeTab === "Govt Filling" && (
          <GovtFillingTab />
        )}
        {activeTab === "Corporate Action" && (
          <CorporateActionTab />
        )}
        {activeTab === "Valuation Report" && (
          <ValuationReportTab />
        )}
        {activeTab === "Investors" && (
          <InvestorsTab />
        )}
      </div>
    </div>
  );
};

export default Page;