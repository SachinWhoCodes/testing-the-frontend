import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
} from "@/components/ui/sidebar";
import SidebarNavigation from "./SidebarNavigation";
import DashboardSidebarHeader from "./DashboardSidebarHeader";

const DashboardSidebar = ({
  ...props
}: React.ComponentProps<typeof Sidebar>) => {
  return (
    <Sidebar collapsible="icon" {...props}>
      <DashboardSidebarHeader />

      <SidebarContent>
        <SidebarNavigation />
      </SidebarContent>

      <SidebarFooter className="sr-only">
        TalkFever Dashboard Footer
      </SidebarFooter>
    </Sidebar>
  );
};

export default DashboardSidebar;
