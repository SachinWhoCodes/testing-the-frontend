"use client";

import { Button } from "@/components/ui/button";
import { type ColumnDef } from "@/components/shared/DataTable";
import { cn } from "@/lib/utils";
import {
  CalendarDays,
  ExternalLink,
  TrendingUp,
  Edit,
  Trash2,
} from "lucide-react";
import { DataTable } from "@/components/shared/DataTable";
import {
  allInvestors,
  fundingRounds,
  newInvestorList,
  newInvestors,
} from "@/data/dashboard";
import DashHeader from "@/components/dashboard/DashHeader";

type Investor = {
  name: string;
  equity: number;
  afmv: string;
  kav: string;
  nav: string;
  growth: number;
};

type NewInvestorRow = {
  id: number;
  name: string;
  email: string;
  status: string;
};

const statusColor: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  "Not Active": "bg-red-50 text-red-700 border-red-200",
};

const investorColumns: ColumnDef<Investor>[] = [
  {
    key: "name",
    header: "Name",
    sortable: true,
    cell: (row) => (
      <span className="text-sm font-medium text-nowrap">{row.name}</span>
    ),
  },
  {
    key: "equity",
    header: "Equity",
    sortable: true,
    cell: (row) => (
      <span className="text-sm text-muted-foreground">{row.equity}</span>
    ),
  },
  {
    key: "afmv",
    header: "AFMV",
    cell: (row) => (
      <span className="text-sm text-muted-foreground">₹{row.afmv}</span>
    ),
  },
  {
    key: "kav",
    header: "KAV",
    cell: (row) => (
      <span className="text-sm text-muted-foreground">₹{row.kav}</span>
    ),
  },
  {
    key: "nav",
    header: "NAV",
    cell: (row) => (
      <span className="text-sm text-muted-foreground">{row.nav || "–"}</span>
    ),
  },
  {
    key: "growth",
    header: "Growth",
    sortable: true,
    cell: (row) => (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
        <TrendingUp className="size-3" />
        {row.growth}%
      </span>
    ),
  },
];

const newInvestorColumns: ColumnDef<NewInvestorRow>[] = [
  {
    key: "id",
    header: "#",
    size: 48,
    cell: (row) => (
      <span className="text-xs text-muted-foreground">{row.id}</span>
    ),
  },
  {
    key: "name",
    header: "Name",
    sortable: true,
    cell: (row) => <span className="text-sm font-medium">{row.name}</span>,
  },
  {
    key: "email",
    header: "Email",
    cell: (row) => (
      <span className="text-sm text-muted-foreground">{row.email}</span>
    ),
  },
  {
    key: "status",
    header: "Status",
    sortable: true,
    cell: (row) => (
      <span
        className={cn(
          "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
          statusColor[row.status],
        )}
      >
        {row.status}
      </span>
    ),
  },
  {
    key: "actions",
    header: "Actions",
    size: 120,
    cell: (row) => (
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <Edit className="size-3.5 text-muted-foreground" />
        </Button>
        <Button variant="ghost" size="icon" className="h-7 w-7">
          <Trash2 className="size-3.5 text-muted-foreground" />
        </Button>
      </div>
    ),
  },
];

const Page = () => {
  return (
    <div className="flex flex-col gap-6">
      <DashHeader
        title="Dashboard"
        description="Welcome to your dashboard"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {fundingRounds.map((round, index) => {
          const colors = [
            {
              bg: "bg-blue-50",
              border: "border-blue-200",
              accent: "bg-blue-500",
              text: "text-blue-700",
            },
            {
              bg: "bg-emerald-50",
              border: "border-emerald-200",
              accent: "bg-emerald-500",
              text: "text-emerald-700",
            },
            {
              bg: "bg-purple-50",
              border: "border-purple-200",
              accent: "bg-purple-500",
              text: "text-purple-700",
            },
          ];
          const color = colors[index % 3];
          return (
            <div
              key={round.phase}
              className={cn(
                "rounded-xl border-2 overflow-hidden hover:shadow-lg transition-all duration-200",
                color.bg,
                color.border,
              )}
            >
              <div className={cn("h-1", color.accent)} />
              <div className="p-4 lg:p-5 xl:p-6 relative">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <p className="text-3xl font-bold text-black mb-1">
                      {round.raised}
                    </p>
                    <p className={cn("text-sm font-medium", color.text)}>
                      {round.label} • {round.phase}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "px-2.5 py-1 rounded-full text-[0.625rem] font-bold uppercase tracking-wider text-white whitespace-nowrap",
                      color.accent,
                    )}
                  >
                    {["Ongoing Round", "Future Round", "Prior Round"][index % 3]}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-black/70 mb-3">
                  <CalendarDays className="size-4 text-gray-500" />
                  <span>
                    {round.openingDate} - {round.closingDate}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 mb-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-black/70">Target</span>
                    <span className="font-semibold text-black">
                      {round.fundRaisingTarget}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-black/70">Valuation</span>
                    <span className="font-semibold text-black">
                      {round.expectedValuation}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-black/70">FMV</span>
                    <span className="font-semibold text-black">
                      {round.expectedFMV}
                    </span>
                  </div>
                </div>

                <div className="flex justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    className={cn(
                      "w-full gap-2 font-medium border transition-colors max-w-50 h-10",
                      color.text,
                      color.border,
                      "hover:bg-white/80",
                    )}
                  >
                    <ExternalLink className="size-4" />
                    View Pitchdeck
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <DataTable
          title="New Investors"
          columns={investorColumns}
          data={newInvestors}
          searchPlaceholder="Search investor..."
        />
        <DataTable
          title="All Investors"
          columns={investorColumns}
          data={allInvestors}
          searchPlaceholder="Search investor..."
        />
      </div>

      <DataTable
        title="New Investor List"
        columns={newInvestorColumns}
        data={newInvestorList}
      />
    </div>
  );
};

export default Page;
