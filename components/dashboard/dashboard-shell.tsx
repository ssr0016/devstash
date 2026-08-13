"use client";

import {
  FolderPlus,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface DashboardShellProps {
  children: ReactNode;
  desktopSidebar: ReactNode;
  mobileSidebar: ReactNode;
}

export function DashboardShell({
  children,
  desktopSidebar,
  mobileSidebar,
}: DashboardShellProps) {
  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 64rem)");
    const closeMobileSidebar = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMobileSidebarOpen(false);
      }
    };

    desktopMedia.addEventListener("change", closeMobileSidebar);

    return () => {
      desktopMedia.removeEventListener("change", closeMobileSidebar);
    };
  }, []);

  return (
    <div className="min-h-svh bg-background text-foreground">
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-20 hidden overflow-hidden border-r border-sidebar-border bg-sidebar transition-[width] duration-200 lg:block motion-reduce:transition-none",
          isDesktopSidebarOpen
            ? "w-[var(--dashboard-sidebar-width)]"
            : "w-[var(--dashboard-topbar-height)]",
        )}
      >
        <div className={cn(!isDesktopSidebarOpen && "invisible")}>
          {desktopSidebar}
        </div>
        <Button
          aria-controls="workspace-sidebar"
          aria-expanded={isDesktopSidebarOpen}
          aria-label={
            isDesktopSidebarOpen
              ? "Collapse workspace navigation"
              : "Expand workspace navigation"
          }
          className="absolute top-4 right-4 size-11 rounded-lg border-sidebar-border bg-surface-raised text-sidebar-foreground shadow-sm hover:border-brand-blue/50 hover:bg-sidebar-accent hover:text-foreground"
          onClick={() => setIsDesktopSidebarOpen((isOpen) => !isOpen)}
          size="icon"
          title={
            isDesktopSidebarOpen
              ? "Collapse sidebar"
              : "Expand sidebar"
          }
          type="button"
          variant="outline"
        >
          {isDesktopSidebarOpen ? (
            <PanelLeftClose aria-hidden="true" className="size-5" />
          ) : (
            <PanelLeftOpen aria-hidden="true" className="size-5" />
          )}
        </Button>
      </div>

      <div
        className={cn(
          "min-w-0 transition-[margin] duration-200 motion-reduce:transition-none",
          isDesktopSidebarOpen
            ? "lg:ml-[var(--dashboard-sidebar-width)]"
            : "lg:ml-[var(--dashboard-topbar-height)]",
        )}
      >
        <Sheet
          onOpenChange={setIsMobileSidebarOpen}
          open={isMobileSidebarOpen}
        >
          <header className="sticky top-0 z-10 flex min-h-[var(--dashboard-topbar-height)] flex-col gap-3 border-b bg-card px-4 py-3 sm:flex-row sm:items-center sm:px-6 lg:h-[var(--dashboard-topbar-height)] lg:gap-6 lg:p-0">
            <div className="flex w-full items-center gap-3 lg:contents">
              <SheetTrigger
                aria-controls="workspace-sidebar-mobile"
                aria-label="Open workspace navigation"
                className="inline-flex size-12 shrink-0 items-center justify-center rounded-md border border-border bg-transparent text-muted-foreground outline-none hover:bg-accent hover:text-accent-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden"
              >
                <PanelLeftOpen aria-hidden="true" className="size-5" />
              </SheetTrigger>

              <label className="relative min-w-0 flex-1 lg:ml-4 lg:max-w-none xl:w-[var(--dashboard-search-width)] xl:flex-none">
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
            </div>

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

          <SheetContent id="workspace-sidebar-mobile" side="left">
            <SheetTitle className="sr-only">Workspace navigation</SheetTitle>
            <SheetDescription className="sr-only">
              Browse item types and collections.
            </SheetDescription>
            <SheetClose
              aria-label="Close workspace navigation"
              className="absolute top-4 right-4 z-10 grid size-11 place-items-center rounded-lg border border-sidebar-border bg-surface-raised text-sidebar-foreground shadow-sm outline-none hover:border-brand-blue/50 hover:bg-sidebar-accent hover:text-foreground focus-visible:border-sidebar-ring focus-visible:ring-3 focus-visible:ring-sidebar-ring/50 lg:hidden"
              title="Close sidebar"
            >
              <X aria-hidden="true" className="size-5" />
            </SheetClose>
            {mobileSidebar}
          </SheetContent>
        </Sheet>

        {children}
      </div>
    </div>
  );
}
