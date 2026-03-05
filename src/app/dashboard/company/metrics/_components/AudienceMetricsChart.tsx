"use client";

import * as React from "react";
import {
    Area,
    AreaChart,
    CartesianGrid,
    XAxis,
    YAxis,
} from "recharts";

import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart";
import { audienceMetricsHistory } from "@/data/profile";

const chartConfig = {
    userBase: {
        label: "User Base",
        color: "#2563eb",
    },
    monthlyActiveUsers: {
        label: "Monthly Active Users",
        color: "#8b5cf6",
    },
    dailyActiveUsers: {
        label: "Daily Active Users",
        color: "#10b981",
    },
    userGrowthRate: {
        label: "User Growth Rate",
        color: "#f59e0b",
    },
} satisfies ChartConfig;

const AudienceMetricsChart = () => {
    const chartData = audienceMetricsHistory.userBase.map((point, index) => ({
        date: point.date,
        userBase: point.value,
        monthlyActiveUsers: audienceMetricsHistory.monthlyActiveUsers[index]?.value || 0,
        dailyActiveUsers: audienceMetricsHistory.dailyActiveUsers[index]?.value || 0,
        userGrowthRate: audienceMetricsHistory.userGrowthRate[index]?.value || 0,
    }));

    return (
        <div className="border border-gray-200/50 overflow-hidden rounded-md bg-white">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 bg-gray-50/30 p-4 sm:px-5 lg:px-6">
                <div className="grid gap-1">
                    <h3 className="text-lg font-bold text-gray-900">Audience Growth & Engagement</h3>
                    <p className="text-xs text-gray-500 font-medium">
                        Comprehensive view of user base, active users, and growth trends
                    </p>
                </div>
            </div>
            <div>
                <div className="h-100 w-full pt-4 pr-4 pl-2">
                    <ChartContainer config={chartConfig} className="h-full w-full">
                        <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
                            <defs>
                                <linearGradient id="fillUserBase" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--color-userBase)" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="var(--color-userBase)" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="fillMAU" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--color-monthlyActiveUsers)" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="var(--color-monthlyActiveUsers)" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="fillDAU" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--color-dailyActiveUsers)" stopOpacity={0.15} />
                                    <stop offset="95%" stopColor="var(--color-dailyActiveUsers)" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="fillGrowth" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--color-userGrowthRate)" stopOpacity={0.1} />
                                    <stop offset="95%" stopColor="var(--color-userGrowthRate)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis
                                dataKey="date"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={12}
                                tickFormatter={(value) => {
                                    const date = new Date(value);
                                    return date.toLocaleDateString("en-US", {
                                        month: "short",
                                        year: "2-digit",
                                    });
                                }}
                                className="text-[0.625rem] font-bold text-gray-400"
                            />
                            <YAxis
                                yAxisId="left"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={12}
                                className="text-[0.625rem] font-bold text-gray-400"
                                tickFormatter={(val) => val.toLocaleString()}
                            />
                            <YAxis
                                yAxisId="right"
                                orientation="right"
                                tickLine={false}
                                axisLine={false}
                                tickMargin={12}
                                className="text-[0.625rem] font-bold text-orange-400"
                                tickFormatter={(val) => `${val}%`}
                            />
                            <ChartTooltip
                                cursor={{ stroke: '#e5e7eb', strokeWidth: 1 }}
                                content={
                                    <ChartTooltipContent
                                        className="min-w-60"
                                        labelFormatter={(value) => {
                                            return new Date(value).toLocaleDateString("en-US", {
                                                month: "long",
                                                day: "numeric",
                                                year: "numeric",
                                            });
                                        }}
                                        indicator="dot"
                                    />
                                }
                            />
                            <Area
                                yAxisId="left"
                                dataKey="userBase"
                                type="monotone"
                                fill="url(#fillUserBase)"
                                stroke="var(--color-userBase)"
                                strokeWidth={2.5}
                                dot={{ r: 3, fill: "var(--color-userBase)", strokeWidth: 1, stroke: "#fff" }}
                                activeDot={{ r: 5, strokeWidth: 0 }}
                            />
                            <Area
                                yAxisId="left"
                                dataKey="monthlyActiveUsers"
                                type="monotone"
                                fill="url(#fillMAU)"
                                stroke="var(--color-monthlyActiveUsers)"
                                strokeWidth={2.5}
                                dot={{ r: 3, fill: "var(--color-monthlyActiveUsers)", strokeWidth: 1, stroke: "#fff" }}
                                activeDot={{ r: 5, strokeWidth: 0 }}
                            />
                            <Area
                                yAxisId="left"
                                dataKey="dailyActiveUsers"
                                type="monotone"
                                fill="url(#fillDAU)"
                                stroke="var(--color-dailyActiveUsers)"
                                strokeWidth={2.5}
                                dot={{ r: 3, fill: "var(--color-dailyActiveUsers)", strokeWidth: 1, stroke: "#fff" }}
                                activeDot={{ r: 5, strokeWidth: 0 }}
                            />
                            <Area
                                yAxisId="right"
                                dataKey="userGrowthRate"
                                type="monotone"
                                fill="url(#fillGrowth)"
                                stroke="var(--color-userGrowthRate)"
                                strokeWidth={2.5}
                                strokeDasharray="5 5"
                                dot={false}
                                activeDot={{ r: 5, strokeWidth: 0 }}
                            />
                        </AreaChart>
                    </ChartContainer>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-4 py-8 border-t border-gray-100 bg-gray-50/20 px-6">
                    {Object.entries(chartConfig).map(([key, config]) => (
                        <div key={key} className="flex flex-col items-center gap-1.5 group min-w-[180px]">
                            <div className="flex items-center gap-2.5">
                                <div
                                    className="w-3.5 h-3.5 rounded-sm border border-white  transition-transform group-hover:scale-125"
                                    style={{ backgroundColor: config.color }}
                                />
                                <span className="text-[0.625rem] font-black text-gray-500 uppercase tracking-widest group-hover:text-gray-700 transition-colors">
                                    {config.label}
                                </span>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AudienceMetricsChart;