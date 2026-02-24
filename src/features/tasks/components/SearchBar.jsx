"use client";

import { useCallback } from "react";
import { Search } from "lucide-react";
import { Input } from "@/shared/components/ui/input";
import { useTaskStore } from "../store/useTaskStore";

export function SearchBar() {
  const search = useTaskStore((s) => s.search);
  const setSearch = useTaskStore((s) => s.setSearch);

  const handleChange = useCallback(
    (e) => setSearch(e.target.value),
    [setSearch]
  );

  return (
    <div className="relative w-full max-w-sm">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        placeholder="Search tasks..."
        value={search}
        onChange={handleChange}
        className="pl-9"
      />
    </div>
  );
}
