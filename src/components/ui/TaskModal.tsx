"use client";

import { useState, useEffect } from "react";
import { useModalStore } from "@/features/ui/store/modalStore";
import { useTaskStore } from "@/features/tasks/store/taskStore";
import { TaskPriority } from "@/features/tasks/types/task.types";
export default function TaskModal() {
  const { isOpen, close, taskToEdit } = useModalStore();
  const { addTask, updateTask } = useTaskStore();

  const [order, setOrder] = useState(Number);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || "");
      setPriority(taskToEdit.priority);
    } else {
      setTitle("");
      setDescription("");
      setPriority("medium");
    }
  }, [taskToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!title) return;
    if (!title.trim()) return;

    if (taskToEdit) {
      updateTask(taskToEdit.id, { title, description, priority });
    } else {
      addTask(title, priority, order, description);
    }
    console.log(taskToEdit);
    close();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-20">
      <div className="bg-zinc-800 p-6 rounded-xl w-[400px]">
        <div className="grid grid-cols-6">
          <h2 className="col-span-4 text-lg text-white font-semibold mb-4">
            {taskToEdit ? "Редактировать задачу" : "Создать задачу"}
          </h2>
          <div className="flex flex-col col-span-2 flex  gap-2 px-2 mb-2">
            <span className="text-xs text-white font-semibold">Приоритет:</span>
            <select
              value={priority}
              onChange={(e) => {
                setPriority(e.target.value as TaskPriority);
                console.log(e.target.value);
              }}
              className="text-xs text-white font-semibold"
              id="TaskStatus"
              name="TaskStatus"
            >
              <option className="text-xs text-black font-semibold" value="low">
                Низкий
              </option>
              <option
                className="text-xs text-black font-semibold"
                value="medium"
              >
                Средний
              </option>
              <option className="text-xs text-black font-semibold" value="high">
                Высокий
              </option>
            </select>
          </div>
        </div>

        <input
          type="text"
          placeholder="Заголовок задачи"
          value={title || ""}
          onChange={(e) => setTitle(e.target.value)}
          className="p-2 border rounded w-full mb-4 dark:bg-zinc-700 text-white"
        />
        <textarea
          placeholder="Описание задачи (опционально)"
          value={description || ""}
          onChange={(e) => setDescription(e.target.value)}
          className="p-2 border rounded w-full dark:bg-zinc-700 text-white resize-none"
        />
        <div className="flex justify-between gap-2">
          <button
            onClick={() => {
              setTitle("");
              setDescription("");
              close();
            }}
            className="px-4 py-2 bg-red-500 text-white rounded-md"
          >
            Отменить
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-500 text-white rounded-md"
          >
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
}
