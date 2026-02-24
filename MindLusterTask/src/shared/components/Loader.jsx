"use client";

import { cn } from "@/shared/lib/utils";

/**
 * Loading spinner component
 * @param {{ className?: string }} props
 */
export function Loader({ className }) {
  return (
    <div
      className={cn(
        "h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent",
        className
      )}
      role="status"
      aria-label="Loading"
    />
  );
}
