import {
  CircleDashed,
  Code2,
  File,
  FileText,
  Image,
  Link,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { createElement, type ReactElement } from "react";

import type { mockDashboardData } from "@/src/lib/mock-data";

type ItemTypeIconName =
  (typeof mockDashboardData.itemTypes)[number]["icon"];
type ItemTypeColor = (typeof mockDashboardData.itemTypes)[number]["color"];
type CollectionAccent =
  (typeof mockDashboardData.collections)[number]["accentColor"];
type DashboardAccent = ItemTypeColor | CollectionAccent;

interface DashboardAccentStyle {
  border: string;
  softBackground: string;
  text: string;
}

const ITEM_TYPE_ICONS = {
  "code-2": Code2,
  file: File,
  "file-text": FileText,
  image: Image,
  link: Link,
  sparkles: Sparkles,
  terminal: Terminal,
} satisfies Record<ItemTypeIconName, LucideIcon>;

const ACCENT_STYLES = {
  blue: {
    border: "before:bg-type-snippet",
    softBackground: "bg-type-snippet/10",
    text: "text-type-snippet",
  },
  green: {
    border: "before:bg-type-link",
    softBackground: "bg-type-link/10",
    text: "text-type-link",
  },
  orange: {
    border: "before:bg-type-command",
    softBackground: "bg-type-command/10",
    text: "text-type-command",
  },
  pink: {
    border: "before:bg-type-image",
    softBackground: "bg-type-image/10",
    text: "text-type-image",
  },
  purple: {
    border: "before:bg-type-prompt",
    softBackground: "bg-type-prompt/10",
    text: "text-type-prompt",
  },
  slate: {
    border: "before:bg-type-file",
    softBackground: "bg-type-file/10",
    text: "text-type-file",
  },
  yellow: {
    border: "before:bg-type-note",
    softBackground: "bg-type-note/10",
    text: "text-type-note",
  },
} satisfies Record<DashboardAccent, DashboardAccentStyle>;

const FALLBACK_ACCENT_STYLE: DashboardAccentStyle = {
  border: "before:bg-muted-foreground",
  softBackground: "bg-muted-foreground/10",
  text: "text-muted-foreground",
};

function hasOwnKey<T extends object>(
  object: T,
  key: PropertyKey,
): key is keyof T {
  return Object.prototype.hasOwnProperty.call(object, key);
}

export function getDashboardAccentStyle(
  accent: string,
): DashboardAccentStyle {
  return hasOwnKey(ACCENT_STYLES, accent)
    ? ACCENT_STYLES[accent]
    : FALLBACK_ACCENT_STYLE;
}

export function getItemTypeIcon(icon: string): LucideIcon {
  return hasOwnKey(ITEM_TYPE_ICONS, icon)
    ? ITEM_TYPE_ICONS[icon]
    : CircleDashed;
}

export function renderItemTypeIcon(
  icon: string,
  className: string,
): ReactElement {
  return createElement(getItemTypeIcon(icon), {
    "aria-hidden": true,
    className,
  });
}
