"use client";

import { DataTable, type ColumnDef } from "@/components/shared/DataTable";
import { govtFillings, type GovtFilling } from "@/data/profile";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const govtColumns: ColumnDef<GovtFilling>[] = [
    {
        key: "title",
        header: "Title",
        cell: (row) => (
            <div className="flex items-center gap-2.5">
                <div className="bg-blue-50 p-1.5 rounded-md text-blue-600">
                    <FileText className="size-4" />
                </div>
                <span className="font-medium text-black text-nowrap">{row.title}</span>
            </div>
        ),
    },
    {
        key: "fileType",
        header: "File Type",
        cell: (row) => <span className="text-black/70">{row.fileType}</span>,
    },
    {
        key: "category",
        header: "Category",
        cell: (row) => <span className="text-black/70">{row.category}</span>,
    },
    {
        key: "fillingDate",
        header: "Filling Date",
        cell: (row) => <span className="text-black/70">{row.fillingDate}</span>,
    },
    {
        key: "fileName",
        header: "File Name",
        cell: (row) => <span className="text-black/70 italic text-sm">{row.fileName}</span>,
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

const GovtFillingTab = () => {
    return (
        <DataTable
            title="Govt Filling"
            columns={govtColumns}
            data={govtFillings}
            searchPlaceholder="Search fillings..."
        />
    );
};

export default GovtFillingTab;
