'use client';

import * as React from 'react';

type Theme = 'light' | 'dark' | 'system';

type ThemeContextValue = {
  theme: Theme | undefined;
  setTheme: (t: Theme | ((prev: Theme | undefined) => Theme)) => void;
};

const ThemeContext = React.createContext<ThemeContextValue | undefined>(
  undefined,
);

function applyThemeClass(theme: Theme | undefined) {
  if (typeof document === 'undefined') return;
  const el = document.documentElement;
  const resolved =
    theme === 'system' || !theme
      ? window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : theme;
  if (resolved === 'dark') el.classList.add('dark');
  else el.classList.remove('dark');
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = React.useState<Theme | undefined>('system');
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem('theme') as Theme | null;
      const initial: Theme = (stored as Theme) || 'system';
      setThemeState(initial);
      applyThemeClass(initial);
    } catch (e) {
      setThemeState('system');
      applyThemeClass('system');
    }
  }, []);

  const setTheme = React.useCallback(
    (t: Theme | ((prev: Theme | undefined) => Theme)) => {
      setThemeState((prev) => {
        const next = typeof t === 'function' ? (t as any)(prev) : t;
        try {
          localStorage.setItem('theme', next);
        } catch { }
        applyThemeClass(next);
        return next;
      });
    },
    [],
  );

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = React.useContext(ThemeContext);
  if (!ctx) {
    return { theme: undefined, setTheme: (_: any) => { } } as ThemeContextValue;
  }
  return ctx;
}
