"use client";

import { cn } from "@/shared/lib/utils";

/**
 * Empty state placeholder component
 * @param {{ message?: string; className?: string; children?: import('react').ReactNode }} props
 */
export function EmptyState({ message = "No items to display", className, children }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center text-muted-foreground",
        className
      )}
    >
      {children ?? <p>{message}</p>}
    </div>
  );
}
