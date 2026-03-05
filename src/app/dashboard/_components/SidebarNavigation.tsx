"use client";

import { useState } from "react";
import { ChevronRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";

import { Calendar, Database, LayoutDashboard, User, Newspaper } from "lucide-react";

interface NavItem {
  title: string;
  url: string;
  icon?: LucideIcon;
  isActive?: boolean;
  items?: { title: string; url: string }[];
}

const navMain: NavItem[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
    isActive: true,
  },
  {
    title: "Company",
    url: "#",
    icon: Database,
    items: [
      {
        title: "Profile",
        url: "/dashboard/company/profile",
      },
      {
        title: "All Reports",
        url: "/dashboard/company/all-reports",
      },
      {
        title: "Key Metrics",
        url: "/dashboard/company/metrics",
      },
      {
        title: "Documents",
        url: "/dashboard/company/documents",
      }
    ],
  },
  {
    title: "Account",
    url: "#",
    icon: User,
    items: [
      {
        title: "My Profile",
        url: "/dashboard/account/my-profile",
      },
      {
        title: "My Interest",
        url: "/dashboard/account/my-interest",
      },
      {
        title: "My Investments",
        url: "/dashboard/account/my-investments",
      },
    ],
  },
  {
    title: "Event",
    url: "/dashboard/event",
    icon: Calendar,
  },
  {
    title: "News",
    url: "/dashboard/news",
    icon: Newspaper,
  },
];

const SidebarNavigation = () => {
  const [openItem, setOpenItem] = useState<string | null>(
    navMain.find((i) => i.isActive && i.items?.length)?.title ?? null,
  );

  return (
    <SidebarGroup>
      <SidebarMenu className="gap-0.5">
        {navMain.map((item) => {
          const hasChildren = !!item.items?.length;
          const isOpen = openItem === item.title;

          return (
            <SidebarMenuItem key={item.title}>
              {hasChildren ? (
                <>
                  <SidebarMenuButton
                    tooltip={item.title}
                    onClick={() =>
                      setOpenItem((prev) =>
                        prev === item.title ? null : item.title,
                      )
                    }
                    className="w-full py-5 text-sm font-medium rounded transition-colors duration-150 hover:bg-primary-blue/5 data-[state=open]:bg-primary-blue/10"
                  >
                    {item.icon && (
                      <item.icon className="size-base shrink-0 text-muted-foreground" />
                    )}
                    <span className="flex-1 truncate">{item.title}</span>
                    <ChevronRight
                      className={`size-3.5 shrink-0 text-muted-foreground/60 transition-transform duration-200 ease-in-out ${
                        isOpen ? "rotate-90" : "rotate-0"
                      }`}
                    />
                  </SidebarMenuButton>

                  <div
                    className="overflow-hidden transition-[max-height,opacity] duration-250 ease-in-out"
                    style={{
                      maxHeight: isOpen
                        ? `${item.items!.length * 40}px`
                        : "0px",
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <SidebarMenuSub className={cn("mx-2 my-1 gap-0 pl-4")}>
                      {item.items!.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.title}>
                          <SidebarMenuSubButton
                            asChild
                            className={cn(
                              "w-full rounded py-2 px-3 transition-all duration-150 hover:bg-primary-blue/5",
                              "text-sm text-muted-foreground/90 hover:text-foreground h-auto",
                            )}
                          >
                            <Link href={subItem.url} className="w-full">
                              {subItem.title}
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </div>
                </>
              ) : (
                <SidebarMenuButton
                  asChild
                  tooltip={item.title}
                  className="w-full py-5 text-sm font-medium rounded transition-colors duration-150 hover:bg-primary-blue/5 data-[state=open]:bg-primary-blue/10"
                >
                  <Link href={item.url} className="w-full">
                    {item.icon && (
                      <item.icon className="size-base shrink-0 text-muted-foreground" />
                    )}
                    <span className="flex-1 truncate">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              )}
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
};

export default SidebarNavigation;
