"use client";

import { Pin, Star } from "lucide-react";
import { useState } from "react";

import { ItemDetailDrawer } from "@/components/dashboard/item-detail-drawer";
import {
  getDashboardAccentStyle,
  renderItemTypeIcon,
} from "@/components/dashboard/dashboard-visuals";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { mockDashboardData } from "@/src/lib/mock-data";

type DashboardData = typeof mockDashboardData;
type DashboardItem = DashboardData["items"][number];
type ItemType = DashboardData["itemTypes"][number];
type Collection = DashboardData["collections"][number];

interface DashboardPinnedItemsProps {
  collections: readonly Collection[];
  items: readonly DashboardItem[];
  itemTypes: readonly ItemType[];
}

interface PinnedItemTriggerProps {
  item: DashboardItem;
  itemType?: ItemType;
  onSelect: () => void;
}

const ITEM_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

function PinnedItemTrigger({
  item,
  itemType,
  onSelect,
}: PinnedItemTriggerProps) {
  const accent = getDashboardAccentStyle(itemType?.color ?? "");

  return (
    <SheetTrigger
      className={cn(
        "relative grid min-h-16 w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-4 overflow-hidden rounded-lg border border-border-strong bg-card px-4 py-5 text-left outline-none before:absolute before:inset-y-0 before:left-0 before:w-1 hover:border-muted-foreground hover:bg-surface-raised focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:px-6",
        accent.border,
      )}
      onClick={onSelect}
      type="button"
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid size-[var(--dashboard-item-icon-size)] place-items-center rounded-md",
          accent.softBackground,
          accent.text,
        )}
      >
        {renderItemTypeIcon(itemType?.icon ?? "", "size-5")}
      </span>

      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2 font-semibold">
          {item.title}
          <Pin aria-hidden="true" className="size-4" />
          <span className="sr-only">Pinned</span>
          {item.isFavorite ? (
            <>
              <Star
                aria-hidden="true"
                className="size-4 fill-type-note text-type-note"
              />
              <span className="sr-only">Favorite</span>
            </>
          ) : null}
        </span>
        <span className="mt-0.5 block text-sm text-muted-foreground">
          {item.description}
        </span>
        <span className="mt-3 flex flex-wrap gap-2">
          <span className="sr-only">Tags:</span>
          {item.tags.map((tag) => (
            <span
              className="inline-flex min-h-7 items-center rounded-md border border-border bg-muted px-3 text-xs text-text-soft"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </span>
      </span>

      <time
        className="col-start-2 text-sm text-muted-foreground sm:col-start-auto"
        dateTime={item.lastUsedAt}
      >
        {ITEM_DATE_FORMATTER.format(new Date(item.lastUsedAt))}
      </time>
    </SheetTrigger>
  );
}

export function DashboardPinnedItems({
  collections,
  items,
  itemTypes,
}: DashboardPinnedItemsProps) {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const selectedItem = items.find((item) => item.id === selectedItemId);
  const selectedItemType = itemTypes.find(
    (itemType) => itemType.id === selectedItem?.typeId,
  );
  const selectedCollection = collections.find(
    (collection) => collection.id === selectedItem?.collectionId,
  );
  return (
    <Sheet
      onOpenChange={(open) => {
        if (!open) {
          setSelectedItemId(null);
        }
      }}
      open={selectedItem !== undefined}
    >
      <ul className="grid gap-3">
        {items.map((item) => (
          <li key={item.id}>
            <PinnedItemTrigger
              item={item}
              itemType={itemTypes.find(
                (itemType) => itemType.id === item.typeId,
              )}
              onSelect={() => setSelectedItemId(item.id)}
            />
          </li>
        ))}
      </ul>

      {selectedItem ? (
        <ItemDetailDrawer
          collection={selectedCollection}
          item={selectedItem}
          itemType={selectedItemType}
        />
      ) : null}
    </Sheet>
  );
}
