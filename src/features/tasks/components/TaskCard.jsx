"use client";

import { memo, useCallback } from "react";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { Pencil, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { getColumnLabel } from "../utils/taskHelpers";
import { useTaskStore } from "../store/useTaskStore";
import { useDeleteTask } from "../hooks";
import { useToast } from "@/shared/hooks/useToast";

export const TaskCard = memo(function TaskCard({ task }) {
  const { toast } = useToast();
  const openModal = useTaskStore((s) => s.openModal);
  const deleteTaskMutation = useDeleteTask();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: task.id,
    data: { task },
  });

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  const handleEdit = useCallback(() => {
    openModal(task);
  }, [openModal, task]);

  const handleDelete = useCallback(async () => {
    try {
      await deleteTaskMutation.mutateAsync({ taskId: task.id, column: task.column });
      toast({ title: "Success", description: "Task deleted" });
    } catch (err) {
      toast({
        title: "Error",
        description: err?.message ?? "Failed to delete",
        variant: "destructive",
      });
    }
  }, [task.id, deleteTaskMutation, toast]);

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`cursor-grab touch-none ${isDragging ? "opacity-50 shadow-lg" : ""}`}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 py-2">
        <Badge variant="secondary" className="w-fit">
          {getColumnLabel(task.column)}
        </Badge>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={(e) => {
              e.stopPropagation();
              handleEdit();
            }}
            aria-label="Edit task"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-destructive hover:text-destructive"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete();
            }}
            aria-label="Delete task"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <h4 className="font-medium text-sm">{task.title}</h4>
        {task.description && (
          <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
            {task.description}
          </p>
        )}
      </CardContent>
    </Card>
  );
});
