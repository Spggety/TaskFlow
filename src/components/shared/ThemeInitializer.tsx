'use client';

import { useEffect } from 'react';
import { useThemeStore } from '@/features/ui/store/themeStore';

export default function ThemeInitializer() {
  const { setTheme } = useThemeStore();

  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme-storage');
      if (saved) {
        const parsed = JSON.parse(saved);
        setTheme(parsed.theme === 'dark' ? 'dark' : 'light');
      } else {
        setTheme('dark'); // по умолчанию
      }
    } catch (e) {
      setTheme('dark');
    }
  }, [setTheme]);

  return null; // ничего не рендерим
}