"use client";

import { useDroppable } from "@dnd-kit/core";

import TaskItem from "@/features/tasks/components/TaskItem";
import { Task } from "../types/task.types";

export default function Column({
  id,
  title,
  tasks,
}: {
  id: string;
  title: string;
  tasks: Task[];
}) {
  const { setNodeRef } = useDroppable({
    id: id,
  });
  const filtered = tasks.filter((t) => t.status === id).sort((a, b) => a.order - b.order);
  return (
    <div ref={setNodeRef} className="flex  w-full flex-col gap-2">
      <h2 className="text-lg text-start font-bold">{title}</h2>
      {filtered.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
