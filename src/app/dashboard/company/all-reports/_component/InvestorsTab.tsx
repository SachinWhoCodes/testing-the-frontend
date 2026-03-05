"use client";

import React, { useState, useMemo } from "react";

import { investors, type Investor } from "@/data/profile";
import { Search, Filter, Calendar, Info } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const TABEL_COL_STYLES = "p-4 text-[0.625rem] font-semibold text-black/70 uppercase tracking-widest whitespace-nowrap"

interface FilterSelectProps {
    label: string;
    icon: React.ReactNode;
    value: string;
    onValueChange: (val: string) => void;
    options: (string | null)[];
    placeholder: string;
    allLabel: string;
}

const FilterSelect = ({ label, icon, value, onValueChange, options, placeholder, allLabel }: FilterSelectProps) => (
    <div className="space-y-1.5">
        <label className="text-[0.625rem] font-semibold text-black/70 uppercase tracking-widest flex items-center gap-1.5">
            {icon}
            {label}
        </label>
        <Select value={value} onValueChange={onValueChange}>
            <SelectTrigger className="bg-white border-gray-200/60 rounded font-medium w-full">
                <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
                {options.map((opt) => (
                    <SelectItem key={opt ?? "null"} value={opt ?? "none"}>
                        {opt === "all" ? allLabel : (opt ?? "N/A")}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    </div>
);

const InvestorsTab = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [roundFilter, setRoundFilter] = useState("all");
    const [yearFilter, setYearFilter] = useState("all");
    const [categoryFilter, setCategoryFilter] = useState("all");

    // Extract unique values for filters
    const rounds = useMemo<string[]>(() => {
        const uniqueRounds = new Set(investors.map(i => i.roundName).filter(Boolean));
        return ["all", ...Array.from(uniqueRounds)];
    }, []);

    const years = useMemo<(string | null)[]>(() => {
        const uniqueYears = new Set(
            investors
                .map(i => i.investmentDate ? i.investmentDate.split("/")[2] : null)
                .filter(Boolean)
        );
        return ["all", ...Array.from(uniqueYears).sort()];
    }, []);

    const categories = useMemo<string[]>(() => {
        const uniqueCategories = new Set(investors.map(i => i.category).filter(Boolean));
        return ["all", ...Array.from(uniqueCategories)];
    }, []);

    // Filtered data
    const filteredInvestors = useMemo(() => {
        return investors.filter((investor) => {
            const matchesSearch = investor.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesRound = roundFilter === "all" || investor.roundName === roundFilter;
            const matchesCategory = categoryFilter === "all" || investor.category === categoryFilter;
            const investorYear = investor.investmentDate ? investor.investmentDate.split("/")[2] : null;
            const matchesYear = yearFilter === "all" || investorYear === yearFilter;

            return matchesSearch && matchesRound && matchesCategory && matchesYear;
        });
    }, [searchQuery, roundFilter, categoryFilter, yearFilter]);

    return (
        <div className="space-y-6 grid">
            <div className="bg-white rounded-lg border border-gray-200/60 p-4 sm:p-5 xl:p-6 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                        <h2 className="text-xl font-extrabold text-black tracking-tight">Investors</h2>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="relative w-full md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
                            <Input
                                placeholder="Search investor name..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-9 bg-white border-gray-200/60 focus:ring-purple-500/10 rounded-xl"
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <FilterSelect
                        label="Round Name"
                        icon={<Filter className="size-3" />}
                        value={roundFilter}
                        onValueChange={setRoundFilter}
                        options={rounds}
                        placeholder="All Rounds"
                        allLabel="All Rounds"
                    />

                    <FilterSelect
                        label="Investment Year"
                        icon={<Calendar className="size-3" />}
                        value={yearFilter}
                        onValueChange={setYearFilter}
                        options={years}
                        placeholder="All Years"
                        allLabel="All Years"
                    />

                    <FilterSelect
                        label="Category"
                        icon={<Info className="size-3" />}
                        value={categoryFilter}
                        onValueChange={setCategoryFilter}
                        options={categories}
                        placeholder="All Categories"
                        allLabel="All Categories"
                    />
                </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200/60 overflow-hidden overflow-x-auto grid">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50 border-b border-gray-100 italic">
                            <th className={TABEL_COL_STYLES}>Investor Name</th>
                            <th className={TABEL_COL_STYLES}>Category</th>
                            <th className={TABEL_COL_STYLES}>Round Name</th>
                            <th className={TABEL_COL_STYLES}>Amount</th>
                            <th className={TABEL_COL_STYLES}>FMV</th>
                            <th className={TABEL_COL_STYLES}>Equity (Holding%)</th>
                            <th className={TABEL_COL_STYLES}>Equity Transferred</th>
                            <th className={TABEL_COL_STYLES}>Equity Balance</th>
                            <th className={TABEL_COL_STYLES}>Investment Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filteredInvestors.length > 0 ? (
                            filteredInvestors.map((investor: Investor) => (
                                <tr key={investor.id} className="hover:bg-purple-50/30 transition-colors group">
                                    <td className="p-4 whitespace-nowrap">
                                        <div className="text-black text-sm group-hover:text-primary-blue transition-colors">{investor.name}</div>
                                    </td>
                                    <td className="p-4">
                                        <span className={cn(
                                            "px-2.5 py-1 rounded-lg text-xs font-medium tracking-tight border",
                                            investor.category === "Investor"
                                                ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                                                : "bg-blue-50 text-blue-700 border-blue-100"
                                        )}>
                                            {investor.category}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <div className="text-sm font-meduim text-black/90 italic">
                                            {investor.roundName || "-"}
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="text-sm font-medium text-black">
                                            {investor.amount !== "0" ? `₹${parseFloat(investor.amount).toLocaleString()}` : "-"}
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="text-sm font-medium text-black/90">
                                            {investor.fmv !== "0" ? `₹${investor.fmv}` : "-"}
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="text-sm font-medium text-primary-blue bg-purple-50 px-2 py-0.5 rounded-md inline-block">
                                            {investor.equityHolding}
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="text-sm font-medium text-black/70">{investor.equityTransferred}</div>
                                    </td>
                                    <td className="p-4">
                                        <div className="text-sm font-medium text-black/70">{investor.equityBalance}</div>
                                    </td>
                                    <td className="p-4 text-right">
                                        <div className="flex items-center justify-start gap-1.5 text-xs font-medium text-gray-400 uppercase tracking-tight">
                                            <Calendar className="size-3" />
                                            {investor.investmentDate ?? "-"}
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={9} className="px-6 py-20 text-center">
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="p-3 bg-gray-50 rounded-full">
                                            <Search className="size-6 text-gray-300" />
                                        </div>
                                        <p className="text-gray-400 font-medium">No investors found matching your filters</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InvestorsTab;
