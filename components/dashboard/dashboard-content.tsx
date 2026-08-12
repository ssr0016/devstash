import { MoreHorizontal, Pin, Star } from "lucide-react";

import {
  getDashboardAccentStyle,
  renderItemTypeIcon,
} from "@/components/dashboard/dashboard-visuals";
import { cn } from "@/lib/utils";
import { mockDashboardData } from "@/src/lib/mock-data";

type DashboardData = typeof mockDashboardData;
type Collection = DashboardData["collections"][number];
type DashboardItem = DashboardData["items"][number];
type ItemType = DashboardData["itemTypes"][number];

interface CollectionCardProps {
  collection: Collection;
  itemTypes: DashboardData["itemTypes"];
  showMenu: boolean;
}

interface PinnedItemRowProps {
  item: DashboardItem;
  itemType?: ItemType;
}

const ITEM_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

function CollectionCard({
  collection,
  itemTypes,
  showMenu,
}: CollectionCardProps) {
  const accent = getDashboardAccentStyle(collection.accentColor);
  const collectionTypes = collection.itemTypeIds.flatMap((typeId) => {
    const itemType = itemTypes.find((candidate) => candidate.id === typeId);
    return itemType ? [itemType] : [];
  });

  return (
    <article
      className={cn(
        "relative flex min-h-[var(--dashboard-card-height)] flex-col justify-center overflow-hidden rounded-lg border border-border-strong bg-card p-6 before:absolute before:inset-y-0 before:left-0 before:w-1",
        accent.border,
      )}
    >
      {showMenu ? (
        <MoreHorizontal
          aria-hidden="true"
          className="absolute top-5 right-5 size-5 text-muted-foreground"
        />
      ) : null}
      <h3 className="flex items-center gap-2 pr-7 text-lg font-semibold">
        {collection.name}
        {collection.isFavorite ? (
          <>
            <Star
              aria-hidden="true"
              className="size-4 fill-type-note text-type-note"
            />
            <span className="sr-only">Favorite</span>
          </>
        ) : null}
      </h3>
      <span className="mt-1 text-sm text-muted-foreground">
        {collection.itemCount} items
      </span>
      <p className="my-4 text-sm text-muted-foreground">
        {collection.description}
      </p>
      <div className="flex items-center gap-2">
        <span className="sr-only">
          Contains {collectionTypes.map((itemType) => itemType.name).join(", ")}
        </span>
        {collectionTypes.map((itemType) => {
          const itemAccent = getDashboardAccentStyle(itemType.color);

          return (
            <span key={itemType.id}>
              {renderItemTypeIcon(
                itemType.icon,
                cn("size-4", itemAccent.text),
              )}
            </span>
          );
        })}
      </div>
    </article>
  );
}

function PinnedItemRow({ item, itemType }: PinnedItemRowProps) {
  const accent = getDashboardAccentStyle(itemType?.color ?? "");

  return (
    <article
      className={cn(
        "relative grid min-h-16 grid-cols-[auto_minmax(0,1fr)] items-center gap-4 overflow-hidden rounded-lg border border-border-strong bg-card px-4 py-5 before:absolute before:inset-y-0 before:left-0 before:w-1 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:px-6",
        accent.border,
      )}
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

      <div className="min-w-0">
        <h3 className="flex flex-wrap items-center gap-2 font-semibold">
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
        </h3>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {item.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="sr-only">Tags:</span>
          {item.tags.map((tag) => (
            <span
              className="inline-flex min-h-7 items-center rounded-md border border-border bg-muted px-3 text-xs text-text-soft"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <time
        className="col-start-2 text-sm text-muted-foreground sm:col-start-auto"
        dateTime={item.lastUsedAt}
      >
        {ITEM_DATE_FORMATTER.format(new Date(item.lastUsedAt))}
      </time>
    </article>
  );
}

export function DashboardContent() {
  const { collections, items, itemTypes } = mockDashboardData;
  const pinnedItems = items.filter((item) => item.isPinned);

  return (
    <main className="mx-auto min-h-[calc(100svh-var(--dashboard-topbar-height))] w-full max-w-[var(--dashboard-content-max)] px-4 pt-10 pb-16 sm:px-6 lg:px-8">
      <header className="mb-12">
        <h1 className="text-[1.75rem] leading-tight font-bold">Dashboard</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Your developer knowledge hub
        </p>
      </header>

      <section aria-labelledby="dashboard-collections-heading">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2
            className="text-lg font-semibold text-text-soft"
            id="dashboard-collections-heading"
          >
            Collections
          </h2>
          <span className="text-sm text-muted-foreground">View all</span>
        </div>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {collections.map((collection, index) => (
            <li key={collection.id}>
              <CollectionCard
                collection={collection}
                itemTypes={itemTypes}
                showMenu={index === 0}
              />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="dashboard-pinned-heading" className="mt-10">
        <div className="mb-5 flex items-center gap-2">
          <h2
            className="flex items-center gap-2 text-lg font-semibold text-text-soft"
            id="dashboard-pinned-heading"
          >
            <Pin aria-hidden="true" className="size-5" />
            Pinned
          </h2>
        </div>
        <ul className="grid gap-3">
          {pinnedItems.map((item) => (
            <li key={item.id}>
              <PinnedItemRow
                item={item}
                itemType={itemTypes.find(
                  (itemType) => itemType.id === item.typeId,
                )}
              />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
