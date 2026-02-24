"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTask } from "../api/updateTask";
import { taskKeys, canRefetchActiveQueries } from "./useTasks";

function findTaskInPages(pages, taskId) {
  for (const page of pages ?? []) {
    const found = (page.data ?? []).find((t) => t.id === taskId);
    if (found) return found;
  }
  return null;
}

export function useUpdateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, column, title, description }) =>
      updateTask({ id, column, title, description }),
    onMutate: async (variables) => {
      await queryClient.cancelQueries({ queryKey: taskKeys.all });
      const previousQueries = queryClient.getQueriesData({ queryKey: taskKeys.all });
      const { id, previousColumn, column: newColumn, ...rest } = variables;
      const targetColumn = newColumn ?? variables.column;

      let existingTask = null;
      for (const [, data] of previousQueries) {
        existingTask = findTaskInPages(data?.pages, id);
        if (existingTask) break;
      }

      const sourceColumn = previousColumn ?? existingTask?.column ?? targetColumn;
      const updatedTask = {
        ...existingTask,
        id,
        column: targetColumn,
        title: rest.title ?? existingTask?.title,
        description: rest.description ?? existingTask?.description,
      };

      previousQueries.forEach(([queryKey]) => {
        const col = queryKey[1]?.column;
        if (!col) return;

        if (col === sourceColumn && col === targetColumn) {
          queryClient.setQueryData(queryKey, (oldData) => {
            if (!oldData?.pages) return oldData;
            return {
              ...oldData,
              pages: oldData.pages.map((page) => ({
                ...page,
                data: (page.data ?? []).map((task) =>
                  task.id === id ? updatedTask : task
                ),
              })),
            };
          });
        } else if (col === sourceColumn) {
          queryClient.setQueryData(queryKey, (oldData) => {
            if (!oldData?.pages) return oldData;
            return {
              ...oldData,
              pages: oldData.pages.map((page) => ({
                ...page,
                data: (page.data ?? []).filter((t) => t.id !== id),
              })),
            };
          });
        } else if (col === targetColumn) {
          queryClient.setQueryData(queryKey, (oldData) => {
            if (!oldData?.pages) return oldData;
            return {
              ...oldData,
              pages: oldData.pages.map((page, i) =>
                i === 0
                  ? {
                      ...page,
                      data: [updatedTask, ...(page.data ?? []).filter((t) => t.id !== id)],
                    }
                  : page
              ),
            };
          });
        }
      });

      return { previousQueries, sourceColumn, targetColumn };
    },
    onSuccess: (_data, _variables, context) => {
      const columns =
        context?.sourceColumn != null && context?.targetColumn != null
          ? [...new Set([context.sourceColumn, context.targetColumn])]
          : [];
      if (columns.length > 0) {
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
