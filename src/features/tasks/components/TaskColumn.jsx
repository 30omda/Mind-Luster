"use client";

import { memo, useMemo } from "react";
import { useDroppable } from "@dnd-kit/core";
import { getColumnLabel } from "../utils/taskHelpers";
import { TaskCard } from "./TaskCard";
import { Pagination } from "./Pagination";
import { EmptyState } from "@/shared/components/EmptyState";
import { Loader } from "@/shared/components/Loader";
import { useTasks } from "../hooks";

export const TaskColumn = memo(function TaskColumn({ column, search }) {
  const { setNodeRef, isOver } = useDroppable({ id: column });
  const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useTasks({ column, search });

  const tasks = useMemo(() => {
    const all = data?.pages?.flatMap((p) => p.data ?? []) ?? [];
    const seen = new Set();
    return all.filter((task) => {
      const id = task.id;
      if (id == null) return true;
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    });
  }, [data?.pages]);

  return (
    <div
      ref={setNodeRef}
      className={`flex min-h-[200px] flex-1 flex-col rounded-lg border-2 border-dashed p-4 transition-colors ${
        isOver ? "border-primary bg-primary/5" : "border-muted"
      }`}
    >
      <h3 className="mb-4 font-semibold">{getColumnLabel(column)}</h3>

      {isLoading ? (
        <div className="flex flex-1 items-center justify-center">
          <Loader />
        </div>
      ) : tasks.length === 0 ? (
        <EmptyState message="No tasks" className="flex-1" />
      ) : (
        <div className="flex flex-1 flex-col gap-2">
          {tasks.map((task, index) => (
            <TaskCard key={task.id != null ? `${column}-${task.id}` : `${column}-task-${index}`} task={task} />
          ))}
          <Pagination
            key={`${column}-pagination`}
            hasNextPage={hasNextPage}
            isFetchingNextPage={isFetchingNextPage}
            fetchNextPage={fetchNextPage}
          />
        </div>
      )}
    </div>
  );
});
