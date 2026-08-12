import type { Metadata } from "next";
import { FolderPlus, Layers3, Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <aside className="border-sidebar-border bg-sidebar text-sidebar-foreground md:fixed md:inset-y-0 md:left-0 md:w-72 md:border-r">
        <div className="flex min-h-19 items-center gap-3 border-b border-sidebar-border px-5">
          <span className="grid size-10 place-items-center rounded-lg bg-linear-to-br from-brand-blue to-brand-purple text-white">
            <Layers3 aria-hidden="true" className="size-5" />
          </span>
          <span className="text-xl font-bold tracking-tight">DevStash</span>
        </div>

        <div className="px-6 py-5">
          <h2 className="text-lg font-semibold">Sidebar</h2>
        </div>
      </aside>

      <div className="min-w-0 md:ml-72">
        <header className="sticky top-0 z-10 flex min-h-19 flex-col gap-3 border-b bg-background/95 px-4 py-3 backdrop-blur sm:flex-row sm:items-center sm:px-6 md:px-8">
          <label className="relative w-full max-w-xl">
            <span className="sr-only">Search items</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              className="h-11 bg-muted/60 pr-14 pl-10"
              placeholder="Search items..."
              readOnly
              type="search"
            />
            <kbd className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border bg-background px-1.5 py-0.5 font-sans text-xs text-muted-foreground sm:inline-flex">
              ⌘ K
            </kbd>
          </label>

          <div className="grid w-full shrink-0 gap-2 sm:ml-auto sm:flex sm:w-auto">
            <Button
              className="h-11 px-3 sm:px-4"
              type="button"
              variant="outline"
            >
              <FolderPlus aria-hidden="true" data-icon="inline-start" />
              New Collection
            </Button>
            <Button className="h-11 px-3 sm:px-4" type="button">
              <Plus aria-hidden="true" data-icon="inline-start" />
              New Item
            </Button>
          </div>
        </header>

        <main className="min-h-[calc(100svh-4.75rem)] p-6 md:p-8">
          <h2 className="text-2xl font-semibold">Main</h2>
        </main>
      </div>
    </div>
  );
}
