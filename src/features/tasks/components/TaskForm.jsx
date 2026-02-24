"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { useTaskStore } from "../store/useTaskStore";
import { useCreateTask, useUpdateTask } from "../hooks";
import { COLUMNS } from "../constants/columns";
import { useToast } from "@/shared/hooks/useToast";

export function TaskForm() {
  const { toast } = useToast();
  const isModalOpen = useTaskStore((s) => s.isModalOpen);
  const selectedTask = useTaskStore((s) => s.selectedTask);
  const closeModal = useTaskStore((s) => s.closeModal);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [column, setColumn] = useState(COLUMNS[0]);

  const createTask = useCreateTask();
  const updateTask = useUpdateTask();

  const isEdit = !!selectedTask;

  useEffect(() => {
    if (selectedTask) {
      setTitle(selectedTask.title ?? "");
      setDescription(selectedTask.description ?? "");
      setColumn(selectedTask.column ?? COLUMNS[0]);
    } else {
      setTitle("");
      setDescription("");
      setColumn(COLUMNS[0]);
    }
  }, [selectedTask]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (!title.trim()) {
        toast({ title: "Error", description: "Title is required", variant: "destructive" });
        return;
      }

      try {
        if (isEdit) {
          await updateTask.mutateAsync({
            id: selectedTask.id,
            title: title.trim(),
            description: description.trim(),
            column,
            previousColumn: selectedTask.column,
          });
          toast({ title: "Success", description: "Task updated" });
        } else {
          await createTask.mutateAsync({
            title: title.trim(),
            description: description.trim(),
            column,
          });
          toast({ title: "Success", description: "Task created" });
        }
        closeModal();
      } catch (err) {
        toast({
          title: "Error",
          description: err?.message ?? "Something went wrong",
          variant: "destructive",
        });
      }
    },
    [title, description, column, isEdit, selectedTask, updateTask, createTask, closeModal, toast]
  );

  return (
    <Dialog open={isModalOpen} onOpenChange={(open) => !open && closeModal()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Task" : "Create Task"}</DialogTitle>
          <DialogDescription className="sr-only">
            {isEdit ? "Edit task details" : "Add a new task to the board"}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium">Title</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title"
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Description</label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Task description"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Column</label>
            <select
              value={column}
              onChange={(e) => setColumn(e.target.value)}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm"
            >
              {COLUMNS.map((c) => (
                <option key={c} value={c}>
                  {c.replace("_", " ")}
                </option>
              ))}
            </select>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={closeModal}>
              Cancel
            </Button>
            <Button type="submit" disabled={createTask.isPending || updateTask.isPending}>
              {isEdit ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
