"use client";

import { useInfiniteQuery, keepPreviousData } from "@tanstack/react-query";
import { getTasks } from "../api/getTasks";

export const taskKeys = {
  all: ["tasks"],
  list: (column, search = "") => [...taskKeys.all, { column, search }],
  /** Predicate to invalidate only queries for the given column(s). */
  predicateForColumns: (columns) => (query) =>
    Array.isArray(query.queryKey) &&
    query.queryKey[0] === "tasks" &&
    columns.includes(query.queryKey[1]?.column),
};

/** Returns true if no active matching queries are fetching, paused, or pending. */
export function canRefetchActiveQueries(queryClient, filters) {
  const queries = queryClient.getQueryCache().findAll(filters);
  return queries.every((query) => {
    if (query.getObserversCount() === 0) return true;
    const state = query.state;
    return (
      state?.fetchStatus !== "fetching" &&
      state?.fetchStatus !== "paused" &&
      state?.status !== "pending"
    );
  });
}

export function useTasks({ column, search = "" }) {
  const trimmedSearch = (search ?? "").trim();
  return useInfiniteQuery({
    queryKey: taskKeys.list(column, trimmedSearch),
    queryFn: ({ pageParam = 1 }) =>
      getTasks({ column, page: pageParam, search: trimmedSearch }),
    getNextPageParam: (lastPage) => lastPage.nextPage,
    initialPageParam: 1,
    placeholderData: trimmedSearch ? undefined : keepPreviousData,
  });
}
