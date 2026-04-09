import { create } from 'zustand';
import { Task } from '@/features/tasks/types/task.types';

interface ModalStore {
  isOpen: boolean;
  taskToEdit?: Task;

  open: (task?: Task) => void;
  close: () => void;
}

export const useModalStore = create<ModalStore>((set) => ({
  isOpen: false,
  taskToEdit: undefined,

  open: (task) =>
    set({
      isOpen: true,
      taskToEdit: task,
    }),

  close: () =>
    set({
      isOpen: false,
      taskToEdit: undefined, // 🔥 ВАЖНО — сбрасываем
    }),
}));