"use client";

import { Dialog } from "@base-ui/react/dialog";

import { cn } from "@/lib/utils";

function Sheet<Payload = unknown>(props: Dialog.Root.Props<Payload>) {
  return <Dialog.Root modal {...props} />;
}

function SheetTrigger<Payload = unknown>({
  className,
  ...props
}: Dialog.Trigger.Props<Payload>) {
  return (
    <Dialog.Trigger
      className={className}
      data-slot="sheet-trigger"
      {...props}
    />
  );
}

function SheetClose({ className, ...props }: Dialog.Close.Props) {
  return (
    <Dialog.Close className={className} data-slot="sheet-close" {...props} />
  );
}

function SheetTitle({ className, ...props }: Dialog.Title.Props) {
  return (
    <Dialog.Title
      className={cn("text-lg font-semibold", className)}
      data-slot="sheet-title"
      {...props}
    />
  );
}

function SheetDescription({ className, ...props }: Dialog.Description.Props) {
  return (
    <Dialog.Description
      className={cn("text-sm text-muted-foreground", className)}
      data-slot="sheet-description"
      {...props}
    />
  );
}

interface SheetContentProps extends Dialog.Popup.Props {
  overlayClassName?: string;
  side?: "left" | "right";
  viewportClassName?: string;
}

function SheetContent({
  children,
  className,
  overlayClassName,
  side = "right",
  viewportClassName,
  ...props
}: SheetContentProps) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop
        className={cn(
          "fixed inset-0 z-50 bg-overlay transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none",
          overlayClassName,
        )}
        data-slot="sheet-overlay"
      />
      <Dialog.Viewport
        className={cn(
          "fixed inset-0 z-50 flex overflow-hidden",
          side === "right" ? "justify-end" : "justify-start",
          viewportClassName,
        )}
        data-slot="sheet-viewport"
      >
        <Dialog.Popup
          aria-modal="true"
          className={cn(
            "h-dvh w-full overflow-y-auto bg-background shadow-drawer transition-transform duration-200 motion-reduce:transition-none",
            side === "right"
              ? "max-w-[var(--dashboard-drawer-width)] border-l border-border-strong data-ending-style:translate-x-full data-starting-style:translate-x-full max-sm:w-dvw max-sm:max-w-none max-sm:border-l-0"
              : "max-w-[min(var(--dashboard-mobile-sidebar-width),calc(100dvw-3rem))] border-r border-sidebar-border shadow-sidebar-drawer data-ending-style:-translate-x-full data-starting-style:-translate-x-full",
            className,
          )}
          data-slot="sheet-content"
          {...props}
        >
          {children}
        </Dialog.Popup>
      </Dialog.Viewport>
    </Dialog.Portal>
  );
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
};
