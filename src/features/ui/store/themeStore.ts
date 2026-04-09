import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Theme = 'light' | 'dark';

type ThemeStoreData = {
  theme: Theme;
};

type ThemeStore = ThemeStoreData & {
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
};

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      theme: 'dark',

      toggleTheme: () => {
        const newTheme = get().theme === 'dark' ? 'light' : 'dark';
        if (typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark', newTheme === 'dark');
        }
        set({ theme: newTheme });
      },

      setTheme: (theme: Theme) => {
        if (typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark', theme === 'dark');
        }
        set({ theme });
      },
    }),
    {
      name: 'theme-storage',
      // persist сохраняет только **данные** из ThemeStore, функции не сериализуются
      // Поэтому нам не нужно оборачивать localStorage вручную, стандартный storage работает
    }
  )
);