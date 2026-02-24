"use client";

import { memo } from "react";
import { Button } from "@/shared/components/ui/button";
import { Loader2 } from "lucide-react";

export const Pagination = memo(function Pagination({
  hasNextPage,
  isFetchingNextPage,
  fetchNextPage,
}) {
  if (!hasNextPage) return null;

  return (
    <div className="mt-2 flex justify-center">
      <Button
        variant="outline"
        size="sm"
        onClick={() => fetchNextPage()}
        disabled={isFetchingNextPage}
      >
        {isFetchingNextPage ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Loading...
          </>
        ) : (
          "Load More"
        )}
      </Button>
    </div>
  );
});
