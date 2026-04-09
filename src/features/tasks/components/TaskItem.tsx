"use client";
import { useDraggable } from "@dnd-kit/core";
import { Task } from "../types/task.types";
import { useTaskStore } from "@/features/tasks/store/taskStore";
import { useModalStore } from "@/features/ui/store/modalStore";

export default function TaskItem({ task }: { task: Task }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: task.id,
    });

  const style = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined,
  };

  const { removeTask } = useTaskStore();
  const { open } = useModalStore();

  // Обёртка для drag, кроме кнопок
  const handlePointerDown: React.PointerEventHandler<HTMLLIElement> = (e) => {
    // Если цель — кнопка или картинка, не инициируем drag
    if ((e.target as HTMLElement).closest("button")) return;
    listeners?.onPointerDown?.(e as any); // вызываем drag
    
    task.order = e.index;
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      // onPointerDown={handlePointerDown}
      onPointerDown={handlePointerDown}
      {...attributes}
      className={`flex ${isDragging ? "cursor-grabbing" : "cursor-grab"} flex-col px-4 min-h-[100px] justify-between items-center p-2 bg-zinc-700 dark:bg-zinc-600 rounded-xl text-white`}
    >
      <div className="flex w-full">
        <div className="flex flex-col gap-3 w-full">
          <strong>{task.title}</strong>
          {task.description && (
            <p className="text-sm text-zinc-300">{task.description}</p>
          )}
        </div>
        <span>
          {task.priority == "high"
            ? "🔴"
            : task.priority == "medium"
              ? "🟡"
              : "🟢"}
        </span>
      </div>
      <div className="flex w-full">
        <div className="flex flex-col justify-end w-full mt-2 gap-1 ">
          <span className="text-xs text-zinc-400">
            Создано: {new Date(task.createdAt).toLocaleDateString()}
          </span>
          <span className="text-xs text-zinc-400">
            {task.updatedAt
              ? `Обновлено: ${new Date(task.updatedAt).toLocaleDateString()}`
              : null}
          </span>
        </div>
        <div className="flex justify-end w-full mt-2 gap-2 p-1">
          <button
            onClick={() => {
              open(task);
            }}
            className="cursor-pointer px-1.5 py-1 bg-amber-300 rounded-md text-white hover:bg-amber-400 transition-colors"
            data-no-dnd
          >
            ✏️
          </button>
          <button
            onClick={() => removeTask(task.id)}
            className="cursor-pointer bg-rose-500 rounded-md hover:bg-rose-600 hover:*:invert transition-colors"
            data-no-dnd
          >
            <img
              src="\image.png"
              alt="Delete"
              width={25}
              height={25}
              className="mx-1 my-0.1 transition-colors invert"
            />
          </button>
        </div>
      </div>
    </li>
  );
}
