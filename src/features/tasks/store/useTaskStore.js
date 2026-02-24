"use client";

import { create } from "zustand";

export const useTaskStore = create((set) => ({
  search: "",
  setSearch: (value) => set({ search: value ?? "" }),

  draggedTask: null,
  setDraggedTask: (task) => set({ draggedTask: task }),

  selectedTask: null,
  setSelectedTask: (task) => set({ selectedTask: task }),

  isModalOpen: false,
  openModal: (task = null) => set({ isModalOpen: true, selectedTask: task }),
  closeModal: () => set({ isModalOpen: false, selectedTask: null }),
}));
