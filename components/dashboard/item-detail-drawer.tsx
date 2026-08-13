import {
  CalendarDays,
  Copy,
  Folder,
  Pencil,
  Pin,
  Star,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import type { ReactNode } from "react";

import {
  getDashboardAccentStyle,
  renderItemTypeIcon,
} from "@/components/dashboard/dashboard-visuals";
import {
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { mockDashboardData } from "@/src/lib/mock-data";

type DashboardData = typeof mockDashboardData;
type DashboardItem = DashboardData["items"][number];
type ItemType = DashboardData["itemTypes"][number];
type Collection = DashboardData["collections"][number];

interface ItemDetailDrawerProps {
  collection?: Collection;
  item: DashboardItem;
  itemType?: ItemType;
}

interface StaticActionProps {
  children: ReactNode;
  className?: string;
  label: string;
}

const DETAIL_DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
  year: "numeric",
});

function StaticAction({
  children,
  className,
  label,
}: StaticActionProps) {
  return (
    <span
      aria-label={label}
      className={cn(
        "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md font-semibold text-text-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ItemDetailDrawer({
  collection,
  item,
  itemType,
}: ItemDetailDrawerProps) {
  const accent = getDashboardAccentStyle(itemType?.color ?? "");
  const content = item.content || "No content";
  const contentLines = content.split("\n");
  const description = item.description || "No description";
  const contentLabel = item.language
    ? `${item.language} source code`
    : "Item content";

  return (
    <SheetContent>
      <header className="sticky top-0 z-10 border-b border-border bg-background">
        <div className="flex items-start gap-4 px-5 pt-7 pb-5 sm:px-8">
          <span
            aria-hidden="true"
            className={cn(
              "grid size-[var(--dashboard-item-icon-size)] shrink-0 place-items-center rounded-md",
              accent.softBackground,
              accent.text,
            )}
          >
            {renderItemTypeIcon(itemType?.icon ?? "", "size-5")}
          </span>
          <div className="min-w-0">
            <SheetTitle className="truncate text-[1.375rem]">
              {item.title}
            </SheetTitle>
            <SheetDescription className="sr-only">
              Details for {item.title}
            </SheetDescription>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="inline-flex min-h-7 items-center rounded-md bg-muted px-3 text-sm text-text-soft">
                {itemType?.name ?? "Unknown type"}
              </span>
              {item.language ? (
                <span className="inline-flex min-h-7 items-center rounded-md border border-border px-3 text-sm text-text-soft">
                  {item.language}
                </span>
              ) : null}
            </div>
          </div>
          <SheetClose
            aria-label="Close item details"
            className="ml-auto grid size-10 shrink-0 place-items-center rounded-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <X aria-hidden="true" className="size-5" />
          </SheetClose>
        </div>

        <div
          aria-label="Item actions"
          className="flex items-center gap-5 overflow-x-auto px-5 pb-6 sm:px-8"
          role="group"
        >
          <StaticAction
            className={cn(item.isFavorite && "text-type-note")}
            label={item.isFavorite ? "Favorite" : "Not favorite"}
          >
            <Star
              aria-hidden="true"
              className={cn("size-5", item.isFavorite && "fill-current")}
            />
            Favorite
          </StaticAction>
          <StaticAction label={item.isPinned ? "Pinned" : "Not pinned"}>
            <Pin
              aria-hidden="true"
              className={cn("size-5", item.isPinned && "fill-current")}
            />
            Pin
          </StaticAction>
          <StaticAction label="Copy">
            <Copy aria-hidden="true" className="size-5" />
            Copy
          </StaticAction>
          <span className="flex-1" />
          <StaticAction label="Edit">
            <Pencil aria-hidden="true" className="size-5" />
            Edit
          </StaticAction>
          <StaticAction className="text-destructive" label="Delete">
            <Trash2 aria-hidden="true" className="size-5" />
          </StaticAction>
        </div>
      </header>

      <div className="px-5 py-8 sm:px-8">
        <section aria-labelledby={`${item.id}-description-heading`}>
          <h3
            className="mb-3 text-sm font-medium text-muted-foreground"
            id={`${item.id}-description-heading`}
          >
            Description
          </h3>
          <p className="text-lg text-text-soft">{description}</p>
        </section>

        <section
          aria-labelledby={`${item.id}-content-heading`}
          className="mt-8"
        >
          <h3
            className="mb-3 text-sm font-medium text-muted-foreground"
            id={`${item.id}-content-heading`}
          >
            Content
          </h3>
          <pre
            aria-label={contentLabel}
            className="h-[var(--dashboard-code-height)] overflow-auto rounded-md border border-type-snippet/25 bg-surface-code p-6 font-mono text-sm leading-[1.9] text-text-soft [tab-size:2]"
          >
            <code>
              {contentLines.map((line, index) => (
                <span className="block min-w-max whitespace-pre" key={index}>
                  <span
                    aria-hidden="true"
                    className="mr-4 inline-block w-8 text-right text-text-faint select-none"
                  >
                    {index + 1}
                  </span>
                  {line || " "}
                </span>
              ))}
            </code>
          </pre>
        </section>

        <hr className="my-8 border-border" />

        <section aria-labelledby={`${item.id}-tags-heading`}>
          <h3
            className="mb-3 flex items-center gap-2 text-sm font-medium text-muted-foreground"
            id={`${item.id}-tags-heading`}
          >
            <Tag aria-hidden="true" className="size-4" />
            Tags
          </h3>
          {item.tags.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <li
                  className="inline-flex min-h-7 items-center rounded-md border border-border bg-muted px-3 text-xs text-text-soft"
                  key={tag}
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No tags</p>
          )}
        </section>

        <section
          aria-labelledby={`${item.id}-collection-heading`}
          className="mt-8"
        >
          <h3
            className="mb-3 flex items-center gap-2 text-sm font-medium text-muted-foreground"
            id={`${item.id}-collection-heading`}
          >
            <Folder aria-hidden="true" className="size-4" />
            Collection
          </h3>
          <span className="inline-flex min-h-7 items-center rounded-md border border-border px-3 text-sm text-text-soft">
            {collection?.name ?? "No collection"}
          </span>
        </section>

        <section
          aria-labelledby={`${item.id}-details-heading`}
          className="mt-8"
        >
          <h3
            className="mb-3 flex items-center gap-2 text-sm font-medium text-muted-foreground"
            id={`${item.id}-details-heading`}
          >
            <CalendarDays aria-hidden="true" className="size-4" />
            Details
          </h3>
          <dl className="grid gap-3">
            <div className="flex items-center justify-between gap-6">
              <dt className="text-muted-foreground">Created</dt>
              <dd className="text-right text-text-soft">
                <time dateTime={item.createdAt}>
                  {DETAIL_DATE_FORMATTER.format(new Date(item.createdAt))}
                </time>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-6">
              <dt className="text-muted-foreground">Updated</dt>
              <dd className="text-right text-text-soft">
                <time dateTime={item.updatedAt}>
                  {DETAIL_DATE_FORMATTER.format(new Date(item.updatedAt))}
                </time>
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </SheetContent>
  );
}
