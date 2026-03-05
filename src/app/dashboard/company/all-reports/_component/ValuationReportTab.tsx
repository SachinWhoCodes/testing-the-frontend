"use client";

import { useState } from "react";
import { valuationReports, ValuationReport } from "@/data/profile";
import { Calendar, IndianRupee, PieChart, Info, FileText, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const ValuationReportTab = () => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
            <h2 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-primary-blue rounded-full" />
                Valuation Reports
            </h2>

            <div className="grid grid-cols-1 gap-4">
                {valuationReports.map((report) => (
                    <ReportCard key={report.id} report={report} />
                ))}
            </div>
        </div>
    );
};

const ReportCard = ({ report }: { report: ValuationReport }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div
            className="bg-white rounded-lg border border-gray-100 overflow-hidden hover:border-purple-100 transition-all duration-200"
        >
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-50 text-primary-blue rounded-lg">
                        <FileText className="size-5" />
                    </div>
                    <div>
                        <h3 className="font-bold text-black leading-none mb-1.5">{report.title}</h3>
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-tight">
                            <Calendar className="size-3" />
                            {report.date}
                        </div>
                    </div>
                </div>

                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="text-gray-500 hover:text-primary-blue h-9 gap-2 font-semibold bg-gray-50 hover:bg-purple-50 rounded-xl transition-colors w-full sm:w-auto"
                >
                    {isExpanded ? (
                        <>
                            <span>Hide Details</span>
                            <ChevronUp className="size-4" />
                        </>
                    ) : (
                        <>
                            <span>Show Details</span>
                            <ChevronDown className="size-4" />
                        </>
                    )}
                </Button>
            </div>

            {isExpanded && (
                <div className="border-t border-gray-50 p-6 space-y-8 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                        <div className="space-y-2">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                                <IndianRupee className="size-3" />
                                Valuation Amount
                            </span>
                            <p className="text-2xl font-black text-black tracking-tight">{report.amount}</p>
                        </div>

                        <div className="space-y-2">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                                <Info className="size-3" />
                                Valuation Type
                            </span>
                            <p className="text-lg font-bold text-black/80">{report.type}</p>
                        </div>

                        <div className="space-y-2">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
                                <PieChart className="size-3" />
                                Equity Allotted
                            </span>
                            <p className="text-lg font-bold text-black/80">{report.equityAllotted}</p>
                        </div>
                    </div>

                    <div className="bg-gray-50/50 rounded-xl p-5 border border-gray-100">
                        <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
                            Key Assumptions & Context
                        </span>
                        <div className="text-black/70 text-sm leading-relaxed whitespace-pre-wrap font-medium">
                            {report.assumptions}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ValuationReportTab;
