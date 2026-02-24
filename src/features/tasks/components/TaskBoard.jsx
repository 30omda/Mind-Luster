"use client";

import { useCallback } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
} from "@dnd-kit/core";
import { Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { SearchBar } from "./SearchBar";
import { TaskColumn } from "./TaskColumn";
import { TaskCard } from "./TaskCard";
import { TaskCardPreview } from "./TaskCardPreview";
import { TaskForm } from "./TaskForm";
import { COLUMNS } from "../constants/columns";
import { useTaskStore } from "../store/useTaskStore";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { useUpdateTask } from "../hooks";

export function TaskBoard() {
  const search = useTaskStore((s) => s.search);
  const debouncedSearch = useDebounce(search, 300);
  const draggedTask = useTaskStore((s) => s.draggedTask);
  const setDraggedTask = useTaskStore((s) => s.setDraggedTask);
  const openModal = useTaskStore((s) => s.openModal);
  const updateTask = useUpdateTask();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const handleDragStart = useCallback(
    (event) => {
      const { active } = event;
      setDraggedTask(active.data.current?.task ?? null);
    },
    [setDraggedTask]
  );

  const handleDragEnd = useCallback(
    async (event) => {
      const { active, over } = event;
      setDraggedTask(null);

      if (!over || active.id === over.id) return;

      const task = active.data.current?.task;
      let targetColumn = over.id;

      if (COLUMNS.includes(targetColumn)) {
      } else {
        const overTask = over.data.current?.task;
        targetColumn = overTask?.column ?? targetColumn;
      }

      if (!task || !COLUMNS.includes(targetColumn)) return;
      if (task.column === targetColumn) return;

      try {
        await updateTask.mutateAsync({
          id: task.id,
          column: targetColumn,
          previousColumn: task.column,
        });
      } catch (err) {}
    },
    [setDraggedTask, updateTask]
  );

  return (
    <div className="flex min-h-screen flex-col p-6">
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold">Kanban Task Dashboard</h1>
        <div className="flex items-center gap-2">
          <SearchBar />
          <Button onClick={() => openModal()}>
            <Plus className="mr-2 h-4 w-4" />
            Add Task
          </Button>
        </div>
      </header>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="flex flex-1 gap-4 overflow-x-auto">
          {COLUMNS.map((column) => (
            <TaskColumn
              key={column}
              column={column}
              search={debouncedSearch}
            />
          ))}
        </div>

        <DragOverlay>
          {draggedTask ? (
            <div className="w-64">
              <TaskCardPreview task={draggedTask} />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      <TaskForm />
    </div>
  );
}
