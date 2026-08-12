import type { Metadata } from "next";
import { FolderPlus, PanelLeft, Plus, Search } from "lucide-react";

import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <DashboardSidebar />

      <div className="min-w-0 lg:ml-[var(--dashboard-sidebar-width)]">
        <header className="sticky top-0 z-10 flex min-h-[var(--dashboard-topbar-height)] flex-col gap-3 border-b bg-card px-4 py-3 sm:flex-row sm:items-center sm:px-6 lg:h-[var(--dashboard-topbar-height)] lg:gap-6 lg:p-0">
          <span className="hidden h-full w-[var(--dashboard-topbar-height)] shrink-0 place-items-center border-r text-muted-foreground lg:grid">
            <PanelLeft aria-hidden="true" className="size-5" />
          </span>
          <label className="relative w-full max-w-xl lg:w-[var(--dashboard-search-width)] lg:max-w-none">
            <span className="sr-only">Search items</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              className="h-12 bg-surface-raised pr-14 pl-10"
              placeholder="Search items..."
              readOnly
              type="search"
            />
            <kbd className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border bg-background px-1.5 py-0.5 font-sans text-xs text-muted-foreground sm:inline-flex">
              ⌘ K
            </kbd>
          </label>

          <div className="grid w-full shrink-0 grid-cols-2 gap-2 sm:ml-auto sm:flex sm:w-auto lg:mr-5">
            <Button
              className="h-12 px-3 sm:px-4"
              type="button"
              variant="outline"
            >
              <FolderPlus aria-hidden="true" data-icon="inline-start" />
              New Collection
            </Button>
            <Button className="h-12 px-3 sm:px-4" type="button">
              <Plus aria-hidden="true" data-icon="inline-start" />
              New Item
            </Button>
          </div>
        </header>

        <DashboardContent />
      </div>
    </div>
  );
}
