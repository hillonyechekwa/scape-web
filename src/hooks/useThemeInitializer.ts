// src/hooks/useThemeInitializer.ts
import { useEffect } from 'react';
import { useThemeStore } from '../stores/themeStore';

export const useThemeInitializer = () => {
  const { applyTheme, selectedHero } = useThemeStore();
  
  useEffect(() => {
    // Apply theme on component mount
    applyTheme(selectedHero);
    
    // Optional: Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      // You can adjust theme based on system preference if needed
      console.log('System theme changed:', e.matches ? 'dark' : 'light');
    };
    
    mediaQuery.addEventListener('change', handleSystemThemeChange);
    
    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
    };
  }, [applyTheme, selectedHero]);
};