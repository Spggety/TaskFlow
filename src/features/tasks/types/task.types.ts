export type TaskStatus = "todo" | "in_progress" | "done";

export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string;
  updatedAt?: string;
  order: number;
}
export interface TaskStore {
  tasks: Task[];
  addTask: (
    title: string,
    priority: TaskPriority,
    order: number,
    description?: string,
  ) => void;
  removeTask: (id: string) => void;
  updateTask: (
    id: string,
    updates: {
      title?: string;
      description?: string;
      status?: TaskStatus;
      priority?: TaskPriority;
      order?: number;
    },
  ) => void;
  setTasks: (tasks: Task[]) => void;
}
