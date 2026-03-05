"use client";

import { DataTable, type ColumnDef } from "@/components/shared/DataTable";
import { corporateActions, type CorporateAction } from "@/data/profile";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const corporateColumns: ColumnDef<CorporateAction>[] = [
    {
        key: "title",
        header: "Title",
        cell: (row) => (
            <div className="flex items-center gap-2.5">
                <div className="bg-orange-50 p-1.5 rounded-md text-orange-600">
                    <FileText className="size-4" />
                </div>
                <span className="font-medium text-black text-nowrap">{row.title}</span>
            </div>
        ),
    },
    {
        key: "category",
        header: "Category",
        cell: (row) => <span className="text-black/70">{row.category}</span>,
    },
    {
        key: "fileName",
        header: "FileName",
        cell: (row) => <span className="text-black/70 italic text-sm">{row.fileName}</span>,
    },
    {
        key: "financialYear",
        header: "Financial Year",
        cell: (row) => <span className="text-black/70">{row.financialYear}</span>,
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

const CorporateActionTab = () => {
    return (
        <DataTable
            title="Board Resolution"
            columns={corporateColumns}
            data={corporateActions}
            searchPlaceholder="Search actions..."
        />
    );
};

export default CorporateActionTab;
