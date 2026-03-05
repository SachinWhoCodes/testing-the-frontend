"use client";

import React from "react";
import DashHeader from "@/components/dashboard/DashHeader";
import { DataTable, type ColumnDef } from "@/components/shared/DataTable";
import { myInterests, type Interest } from "@/data/interests";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const statusColor: Record<string, string> = {
  Paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  Failed: "bg-red-50 text-red-700 border-red-200",
};

const columns: ColumnDef<Interest>[] = [
  {
    key: "phaseName",
    header: "PhaseName",
    sortable: true,
    cell: (row) => <span className="font-medium">{row.phaseName}</span>,
  },
  {
    key: "investmentAmount",
    header: "Investment Amount",
    sortable: true,
  },
  {
    key: "equity",
    header: "Equity",
  },
  {
    key: "currentFMV",
    header: "Current FMV",
  },
  {
    key: "tokenAmount",
    header: "Token Amount",
  },
  {
    key: "paymentStatus",
    header: "Payment Status",
    sortable: true,
    cell: (row) => (
      <span
        className={cn(
          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
          statusColor[row.paymentStatus]
        )}
      >
        {row.paymentStatus}
      </span>
    ),
  },
  {
    key: "action",
    header: "Action",
    cell: () => (
      <Button variant="ghost" size="sm" className="h-8 gap-1.5 text-primary-blue hover:text-purple-700 hover:bg-purple-50">
        <ExternalLink className="size-3.5" />
        View Details
      </Button>
    ),
  },
];

const Page = () => {
  return (
    <div className="flex flex-col gap-6">
      <DashHeader
        title="My Interests"
        description="Manage and view your interests"
      />

      <DataTable
        title="Investment Interests"
        columns={columns}
        data={myInterests}
        searchPlaceholder="Search interests..."
      />
    </div>
  );
};

export default Page