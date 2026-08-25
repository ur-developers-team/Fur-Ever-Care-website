import { useEffect } from 'react';

/**
 * Permanent FurEver Care Brand Theme: Premium Pink & Pure White.
 * Cleans up any legacy dark-mode artifacts across DOM & localStorage.
 */
export function useTheme() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark');
    root.setAttribute('data-theme', 'brand-pink');
    try {
      localStorage.removeItem('furEverTheme');
      localStorage.removeItem('furever_theme');
    } catch (e) {}
  }, []);

  return {
    theme: 'brand-pink',
    isDark: false
  };
}
