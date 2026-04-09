export const initTheme = () => {
  try {
    const savedTheme = localStorage.getItem('theme-storage');
    if (savedTheme) {
      const parsed = JSON.parse(savedTheme);
      if (parsed.theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } else {
      // если нет сохранённой темы — по умолчанию dark
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    console.error('Error reading theme from localStorage', e);
    document.documentElement.classList.add('dark');
  }
};