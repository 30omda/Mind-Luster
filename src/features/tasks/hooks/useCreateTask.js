"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTask } from "../api/createTask";
import { taskKeys, canRefetchActiveQueries } from "./useTasks";

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTask,
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: taskKeys.all });
      const previousQueries = queryClient.getQueriesData({ queryKey: taskKeys.all });
      const optimisticTask = {
        id: `temp-${Date.now()}`,
        title: variables.title ?? "",
        description: variables.description ?? "",
        column: variables.column,
      };

      previousQueries.forEach(([queryKey]) => {
        const col = queryKey[1]?.column;
        if (!col || col !== variables.column) return;

        queryClient.setQueryData(queryKey, (oldData) => {
          if (!oldData?.pages) return oldData;
          return {
            ...oldData,
            pages: oldData.pages.map((page, i) =>
              i === 0
                ? {
                    ...page,
                    data: [optimisticTask, ...(page.data ?? [])],
                    totalCount: (page.totalCount ?? (page.data ?? []).length) + 1,
                  }
                : page
            ),
          };
        });
      });

      return { previousQueries, optimisticId: optimisticTask.id };
    },
    onSuccess: (serverTask, variables, context) => {
      const optimisticId = context?.optimisticId;
      if (optimisticId && serverTask) {
        queryClient.setQueriesData({ queryKey: taskKeys.all }, (oldData) => {
          if (!oldData?.pages) return oldData;
          return {
            ...oldData,
            pages: oldData.pages.map((page) => ({
              ...page,
              data: (page.data ?? []).map((task) =>
                task.id === optimisticId ? serverTask : task
              ),
            })),
          };
        });
      }

      const columns = [variables.column];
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
