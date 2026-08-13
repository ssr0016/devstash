import { ChevronDown, Folder, Layers3, Settings, Star } from "lucide-react";
import Link from "next/link";

import {
  getDashboardAccentStyle,
  renderItemTypeIcon,
} from "@/components/dashboard/dashboard-visuals";
import { cn } from "@/lib/utils";
import { mockDashboardData } from "@/src/lib/mock-data";

type DashboardData = typeof mockDashboardData;

interface ItemTypeNavigationProps {
  idPrefix: string;
  itemTypes: DashboardData["itemTypes"];
}

interface CollectionNavigationProps {
  collections: DashboardData["collections"];
  idPrefix: string;
  items: DashboardData["items"];
}

interface UserProfileProps {
  user: DashboardData["currentUser"];
}

interface DashboardSidebarProps {
  id: string;
  idPrefix?: string;
  variant?: "desktop" | "mobile";
}

function ItemTypeNavigation({ idPrefix, itemTypes }: ItemTypeNavigationProps) {
  return (
    <nav aria-labelledby={`${idPrefix}-item-types-heading`}>
      <p
        className="mb-3 flex items-center gap-2 text-sm font-medium text-muted-foreground"
        id={`${idPrefix}-item-types-heading`}
      >
        Types
        <ChevronDown aria-hidden="true" className="size-4" />
      </p>
      <ul className="grid gap-1">
        {itemTypes.map((itemType) => {
          const accent = getDashboardAccentStyle(itemType.color);

          return (
            <li key={itemType.id}>
              <Link
                className="flex min-h-10 items-center gap-3 rounded-md text-text-soft outline-none hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-3 focus-visible:ring-sidebar-ring/50"
                href={`/items/${itemType.id}s`}
                prefetch={false}
              >
                {renderItemTypeIcon(
                  itemType.icon,
                  cn("size-5", accent.text),
                )}
                <span>{itemType.name}</span>
                <span className="ml-auto text-sm text-muted-foreground">
                  {itemType.itemCount}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function CollectionNavigation({
  collections,
  idPrefix,
  items,
}: CollectionNavigationProps) {
  const favoriteCollections = collections.filter(
    (collection) => collection.isFavorite,
  );
  const recentCollections = collections
    .map((collection) => ({
      collection,
      lastUsedAt: items.reduce<string | null>((latest, item) => {
        if (item.collectionId !== collection.id) {
          return latest;
        }

        return latest === null || item.lastUsedAt > latest
          ? item.lastUsedAt
          : latest;
      }, null),
    }))
    .filter(
      (entry): entry is typeof entry & { lastUsedAt: string } =>
        entry.lastUsedAt !== null,
    )
    .sort((first, second) =>
      second.lastUsedAt.localeCompare(first.lastUsedAt),
    )
    .slice(0, 3)
    .map((entry) => entry.collection);

  return (
    <nav
      aria-labelledby={`${idPrefix}-collections-heading`}
      className="mt-6 border-t border-sidebar-border pt-6"
    >
      <p
        className="mb-3 flex items-center gap-2 text-sm font-medium text-muted-foreground"
        id={`${idPrefix}-collections-heading`}
      >
        Collections
        <ChevronDown aria-hidden="true" className="size-4" />
      </p>

      <p className="mt-5 mb-2 text-xs font-semibold tracking-[0.08em] text-text-faint uppercase">
        Favorites
      </p>
      <ul className="grid gap-1">
        {favoriteCollections.map((collection) => (
          <li key={collection.id}>
            <Link
              className="flex min-h-10 items-center gap-3 rounded-md text-text-soft outline-none hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-3 focus-visible:ring-sidebar-ring/50"
              href={`/collections/${collection.id}`}
              prefetch={false}
            >
              <Folder aria-hidden="true" className="size-5" />
              <span className="min-w-0 truncate">{collection.name}</span>
              <Star
                aria-label="Favorite"
                className="ml-auto size-4 fill-type-note text-type-note"
              />
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-5 mb-2 text-xs font-semibold tracking-[0.08em] text-text-faint uppercase">
        Most recent
      </p>
      <ul className="grid gap-1">
        {recentCollections.map((collection) => (
          <li key={collection.id}>
            <Link
              className="flex min-h-10 items-center gap-3 rounded-md text-text-soft outline-none hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-3 focus-visible:ring-sidebar-ring/50"
              href={`/collections/${collection.id}`}
              prefetch={false}
            >
              <Folder aria-hidden="true" className="size-5" />
              <span className="min-w-0 truncate">{collection.name}</span>
              <span className="ml-auto text-sm text-muted-foreground">
                {collection.itemCount}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function UserProfile({ user }: UserProfileProps) {
  return (
    <footer className="flex min-h-[var(--dashboard-topbar-height)] items-center gap-3 border-t border-sidebar-border px-4 py-3">
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center rounded-full bg-foreground font-semibold text-primary-foreground"
      >
        {user.initials}
      </span>
      <span className="min-w-0">
        <span className="block truncate font-medium text-foreground">
          {user.name}
        </span>
        <span className="block truncate text-sm text-muted-foreground">
          {user.email}
        </span>
      </span>
      <Settings
        aria-hidden="true"
        className="ml-auto size-5 shrink-0 text-muted-foreground"
      />
    </footer>
  );
}

export function DashboardSidebar({
  id,
  idPrefix = id,
  variant = "desktop",
}: DashboardSidebarProps) {
  const { collections, currentUser, items, itemTypes } = mockDashboardData;

  return (
    <aside
      aria-label="Workspace navigation"
      className={cn(
        "w-full flex-col bg-sidebar text-sidebar-foreground",
        variant === "desktop"
          ? "h-dvh max-w-[var(--dashboard-sidebar-width)] lg:flex"
          : "flex h-full",
      )}
      id={id}
    >
      <div className="flex min-h-[var(--dashboard-topbar-height)] items-center gap-3 px-4">
        <span className="grid size-11 place-items-center rounded-md bg-linear-to-br from-brand-blue to-brand-purple text-white">
          <Layers3 aria-hidden="true" className="size-6" />
        </span>
        <span className="text-[1.375rem] font-bold tracking-tight text-foreground">
          DevStash
        </span>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pt-5 pb-8 [scrollbar-color:var(--border-strong)_transparent] [scrollbar-width:thin]">
        <ItemTypeNavigation idPrefix={idPrefix} itemTypes={itemTypes} />
        <CollectionNavigation
          collections={collections}
          idPrefix={idPrefix}
          items={items}
        />
      </div>

      <UserProfile user={currentUser} />
    </aside>
  );
}
