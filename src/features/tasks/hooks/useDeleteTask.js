"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTask } from "../api/deleteTask";
import { taskKeys, canRefetchActiveQueries } from "./useTasks";

export function useDeleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId }) => deleteTask(taskId),
    onMutate: async ({ taskId, column }) => {
      await queryClient.cancelQueries({ queryKey: taskKeys.all });
      const previousQueries = queryClient.getQueriesData({ queryKey: taskKeys.all });
      queryClient.setQueriesData({ queryKey: taskKeys.all }, (old) => {
        if (!old?.pages) return old;
        return {
          ...old,
          pages: old.pages.map((page) => ({
            ...page,
            data: (page.data ?? []).filter((task) => task.id !== taskId),
          })),
        };
      });
      return { previousQueries, column };
    },
    onSuccess: (_data, variables, context) => {
      const column = variables?.column ?? context?.column;
      if (column) {
        const columns = [column];
        const filters = { predicate: taskKeys.predicateForColumns(columns) };
        queryClient.invalidateQueries({
          ...filters,
          refetchType: "inactive",
        });
        if (canRefetchActiveQueries(queryClient, filters)) {
          queryClient.refetchQueries({
            ...filters,
            type: "active",
            cancelRefetch: false,
          });
        }
      } else {
        const filters = { queryKey: taskKeys.all };
        queryClient.invalidateQueries({
          ...filters,
          refetchType: "inactive",
        });
        if (canRefetchActiveQueries(queryClient, filters)) {
          queryClient.refetchQueries({
            ...filters,
            type: "active",
            cancelRefetch: false,
          });
        }
      }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousQueries) {
        context.previousQueries.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
  });
}
