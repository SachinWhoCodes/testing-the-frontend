import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import DashboardNav from "./_components/DashboardNav";
import DashboardSidebar from "./_components/DashboardSidebar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <DashboardSidebar
        className="h-[calc(100dvh-56px)] top-14"
        suppressHydrationWarning
      />

      <SidebarInset>
        <DashboardNav />

        <div className="flex flex-1 flex-col p-4 mt-14">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
