import type { Metadata } from "next";

import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <DashboardShell
      desktopSidebar={<DashboardSidebar id="workspace-sidebar" />}
      mobileSidebar={
        <DashboardSidebar
          id="workspace-sidebar-mobile-navigation"
          variant="mobile"
        />
      }
    >
      <DashboardContent />
    </DashboardShell>
  );
}
