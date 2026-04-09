"use client";
import { create } from "zustand";
import { useEffect } from "react";
import { Task, TaskStore } from "../types/task.types";

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  addTask: (title, priority, order, description) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      status: "todo",
      priority,
      createdAt: new Date().toISOString(),
      updatedAt: undefined,
      order,
    };
    const updated = [...get().tasks, newTask];
    set({ tasks: updated });
    // Обновляем localStorage сразу после изменения состояния
    localStorage.setItem("tasks", JSON.stringify(updated));
  },
  removeTask: (id: string) => {
    const updated = get().tasks.filter((task) => task.id !== id);
    set({ tasks: updated });
    localStorage.setItem("tasks", JSON.stringify(updated));
  },
  updateTask: (id, updates) =>
    set((state) => {
      const updatedTasks = state.tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              ...updates,
              updatedAt: new Date().toISOString(),
            }
          : task,
      );

      localStorage.setItem("tasks", JSON.stringify(updatedTasks));

      return { tasks: updatedTasks };
    }),

  setTasks: (tasks) => set({ tasks }),
}));

// Восстановление задач при первом рендере
export const useTaskStoreInit = () => {
  useEffect(() => {
    try {
      const saved = localStorage.getItem("tasks");
      if (saved) {
        useTaskStore.getState().setTasks(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load tasks from localStorage", e);
    }
  }, []);
};
