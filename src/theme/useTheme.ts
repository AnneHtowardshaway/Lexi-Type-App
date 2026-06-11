import { ref, watchEffect } from 'vue';
import { darkTokens, lightTokens, type ThemeTokens } from './tokens';

export type ThemeMode = 'dark' | 'light';

const themeMode = ref<ThemeMode>(
  (localStorage.getItem('lexitype-theme') as ThemeMode) || 'dark'
);

function applyTheme(mode: ThemeMode) {
  const tokens: ThemeTokens = mode === 'dark' ? darkTokens : lightTokens;
  const root = document.documentElement;

  // Apply all tokens as CSS custom properties
  Object.entries(tokens).forEach(([key, value]) => {
    const cssVar = `--color-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;
    root.style.setProperty(cssVar, value);
  });

  // Set class for conditional styling
  root.classList.toggle('dark', mode === 'dark');
  root.classList.toggle('light', mode === 'light');
}

// Apply on init
applyTheme(themeMode.value);

watchEffect(() => {
  applyTheme(themeMode.value);
  localStorage.setItem('lexitype-theme', themeMode.value);
});

export function useTheme() {
  function toggleTheme() {
    themeMode.value = themeMode.value === 'dark' ? 'light' : 'dark';
  }

  function setTheme(mode: ThemeMode) {
    themeMode.value = mode;
  }

  return {
    themeMode,
    toggleTheme,
    setTheme,
  };
}
