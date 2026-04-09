"use client";

import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  useTaskStore,
  useTaskStoreInit,
} from "@/features/tasks/store/taskStore";
import { useModalStore } from "@/features/ui/store/modalStore";
import TaskModal from "@/components/ui/TaskModal";
import Column from "@/features/tasks/components/TaskColumn";

export default function Home() {
  const { tasks, updateTask, setTasks } = useTaskStore();
  const { open } = useModalStore();

  useTaskStoreInit();

  const todoTasks = tasks.filter((t) => t.status === "todo");
  const inProgressTasks = tasks.filter((t) => t.status === "in_progress");
  const doneTasks = tasks.filter((t) => t.status === "done");
  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over) return;
    const activeTask = tasks.find((t) => t.id === active.id);
    if (!activeTask) return;
    const taskId = active.id;
    if (over.id === "todo" || over.id === "in_progress" || over.id === "done") {
      updateTask(taskId, { status: over.id });
    }

    // 👇 если перетащили в другую колонку
    if (activeTask.status !== over.id) {
      setTasks(
        tasks.map((t) => (t.id === active.id ? { ...t, status: over.id } : t)),
      );
      return;
    }

    // 👇 если внутри одной колонки (перестановка)
    const columnTasks = tasks.filter((t) => t.status === activeTask.status);

    const oldIndex = columnTasks.findIndex((t) => t.id === active.id);
    const newIndex = columnTasks.findIndex((t) => t.id === over.id);

    if (oldIndex === newIndex) return;

    const newColumnTasks = [...columnTasks];
    const [moved] = newColumnTasks.splice(oldIndex, 1);
    newColumnTasks.splice(newIndex, 0, moved);

    const otherTasks = tasks.filter((t) => t.status !== activeTask.status);

    setTasks([...otherTasks, ...newColumnTasks]);
  };

  return (
    <>
      <button
        onClick={() => open()}
        className="mb-4 px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-500 transition-colors w-full cursor-pointer rounded-xl h-[100px] text-3xl font-bold"
      >
        Новая задача
      </button>
      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <ul className="flex gap-2">
          <Column id="todo" title="Новые задачи" tasks={todoTasks} />
          <Column id="in_progress" title="В процессе" tasks={inProgressTasks} />
          <Column id="done" title="Завершённые" tasks={doneTasks} />
        </ul>
      </DndContext>

      {/* Модалка рендерится один раз */}
      <TaskModal />
    </>
  );
}
