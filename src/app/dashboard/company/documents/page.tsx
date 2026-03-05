"use client";

import { DataTable, type ColumnDef } from "@/components/shared/DataTable";
import { profileDocuments, type ProfileDocument } from "@/data/profile";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import DashHeader from "@/components/dashboard/DashHeader";

const docColumns: ColumnDef<ProfileDocument>[] = [
  {
    key: "name",
    header: "Document Name",
    cell: (row) => (
      <div className="flex items-center gap-2.5">
        <div className="bg-red-50 p-1.5 rounded-md text-red-600">
          <FileText className="size-4" />
        </div>
        <span className="font-medium text-black text-nowrap">{row.name}</span>
      </div>
    ),
  },
  {
    key: "type",
    header: "Document Type",
    cell: (row) => <span className="text-black/70">{row.type}</span>,
  },
  {
    key: "fileType",
    header: "Document FileType",
    cell: (row) => (
      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-gray-100 text-black/80 border border-gray-200 uppercase tracking-tight">
        {row.fileType}
      </span>
    ),
  },
  {
    key: "download",
    header: "Download",
    cell: () => (
      <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-primary-blue hover:bg-purple-50">
        <Download className="size-4" />
      </Button>
    ),
  },
];

const Page = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <DashHeader
        title="Documents"
        description="Access and manage important company documents."
      />
      <DataTable
        title="Profile Documents"
        columns={docColumns}
        data={profileDocuments}
        searchPlaceholder="Search documents..."
      />
    </div>
  );
};

export default Page