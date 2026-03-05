"use client";

import { Button } from "@/components/ui/button";
import { SidebarHeader, useSidebar } from "@/components/ui/sidebar";
import { X } from "lucide-react";
import Image from "next/image";

const DashboardSidebarHeader = () => {
  const { toggleSidebar } = useSidebar();
  return (
    <SidebarHeader className="md:sr-only border-b h-14">
      <div className="h-full flex justify-between items-center">
        <div className="relative flex items-center h-9 w-26">
          <Image
            src="/logos/talk-fever-logo-v3.avif"
            alt="Logo"
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 640px) 140px, 200px"
            className="object-contain"
          />
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="size-7 rounded"
          onClick={() => toggleSidebar()}
        >
          <X className="size-4" />
        </Button>
      </div>
    </SidebarHeader>
  );
};

export default DashboardSidebarHeader;
