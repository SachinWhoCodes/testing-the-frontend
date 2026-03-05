"use client";

import React, { useState } from "react";
import {
    financialStatements,
    financialModels,
    type FinancialStatement,
    type FinancialModel
} from "@/data/profile";
import {
    ChevronDown,
    ChevronUp,
    FileText,
    TrendingUp,
    BarChart3,
    Calendar,
    Wallet,
    PieChart,
    Download,
    Info
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FinancialsTab = () => {
    return (
        <div className="space-y-10 pb-10">
            {/* Financial Statements Section */}
            <section>
                <h2 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
                    <div className="w-1 h-5 bg-primary-blue rounded-full" />
                    Financial Statements
                </h2>


                <div className="grid grid-cols-1 gap-6">
                    {financialStatements.map((statement, idx) => (
                        <FinancialCard
                            key={idx}
                            title={`FY ${statement.year} Statement`}
                            data={statement}
                            type="statement"
                        />
                    ))}
                </div>
            </section>

            {/* Financial Models Section */}
            <section>
                <h2 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
                    <div className="w-1 h-5 bg-primary-blue rounded-full" />
                    Financial Models
                </h2>

                <div className="grid grid-cols-1 gap-6">
                    {financialModels.map((model, idx) => (
                        <FinancialCard
                            key={idx}
                            title={`${model.type} (${model.period})`}
                            data={model}
                            type="model"
                        />
                    ))}
                </div>
            </section>
        </div>
    );
};

interface FinancialCardProps {
    title: string;
    data: FinancialStatement | FinancialModel;
    type: "statement" | "model";
}

const FinancialCard = ({ title, data, type }: FinancialCardProps) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 bg-gray-50/50 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <h4 className="font-bold text-black">{title}</h4>
                    <span className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border",
                        type === 'statement'
                            ? "bg-purple-50 text-purple-700 border-purple-100"
                            : "bg-indigo-50 text-indigo-700 border-indigo-100"
                    )}>
                        {type}
                    </span>
                </div>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="text-gray-500 hover:text-black h-8 gap-1 font-medium w-full sm:w-auto"
                >
                    {isExpanded ? (
                        <>
                            <ChevronUp className="size-4" />
                            <span>Hide Details</span>
                        </>
                    ) : (
                        <>
                            <ChevronDown className="size-4" />
                            <span>Show Details</span>
                        </>
                    )}
                </Button>
            </div>

            <div className="p-6 space-y-6">
                {/* Description Block */}
                <div className="flex gap-4 p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="p-2 bg-white rounded border border-gray-200 h-fit">
                        <Info className="size-4 text-gray-400" />
                    </div>
                    <div className="flex-1">
                        <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Overview & Analysis</span>
                        <p className="text-sm text-black/70 leading-relaxed font-medium">
                            {data.description}
                        </p>

                        {type === "model" && (data as FinancialModel).additionalComments && (
                            <div className="mt-4 pt-4 border-t border-gray-200/60">
                                <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Additional Comments</span>
                                <p className="text-sm text-black/70 font-medium">{(data as FinancialModel).additionalComments}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Metrics Grid */}
                {isExpanded && (
                    <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6">
                            {type === "statement" && "year" in data ? (
                                <>
                                    <Metric label="Fiscal Year" value={data.year} icon={<Calendar className="size-3.5" />} />
                                    <Metric label="Auth. Capital" value={data.authorizedCapital} icon={<Wallet className="size-3.5" />} />
                                    <Metric label="Paid Capital" value={data.paidCapital} icon={<Wallet className="size-3.5" />} />
                                    <Metric label="Revenue (Gross)" value={data.revenue} icon={<TrendingUp className="size-3.5" />} />
                                    <Metric label="EBITDA" value={data.ebitda} icon={<PieChart className="size-3.5" />} />
                                    <Metric label="Earning (Before Tax)" value={data.ebt} icon={<PieChart className="size-3.5" />} />
                                    <Metric label="Total Liabilities" value={data.liabilities} icon={<BarChart3 className="size-3.5" />} />

                                    <div className="flex flex-col gap-2">
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                                            <FileText className="size-3" />
                                            Attachments
                                        </span>
                                        <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-primary-blue bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors w-fit">
                                            <Download className="size-3.5" />
                                            Statement PDF
                                        </button>
                                    </div>
                                </>
                            ) : type === "model" && "type" in data ? (
                                <>
                                    <Metric label="Model Type" value={data.type} icon={<PieChart className="size-3.5" />} />
                                    <Metric label="Period" value={data.period} icon={<Calendar className="size-3.5" />} />
                                    <Metric label="Revenue Proj." value={data.revenueProjections} icon={<TrendingUp className="size-3.5" />} />
                                    <Metric label="Expense Proj." value={data.expenseProjections} icon={<BarChart3 className="size-3.5" />} />
                                    <Metric label="Growth Rate" value={`${data.growthRate}%`} icon={<TrendingUp className="size-3.5" />} />

                                    <div className="flex flex-col gap-2">
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                                            <FileText className="size-3" />
                                            Attachments
                                        </span>
                                        <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors w-fit">
                                            <Download className="size-3.5" />
                                            Model File
                                        </button>
                                    </div>
                                </>
                            ) : null}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const Metric = ({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) => (
    <div className="space-y-1.5">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
            {icon}
            {label}
        </span>
        <p className="text-sm font-bold text-black tracking-tight">{value}</p>
    </div>
);

export default FinancialsTab;
