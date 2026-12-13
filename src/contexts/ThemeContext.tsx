"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  ReactNode,
} from "react";

type ThemeMode = "geek" | "regular";

interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  isGeek: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = "portfolio-theme";

// The server always renders this theme, so crawlers get real headings and
// text in the HTML. A visitor's saved theme is applied right after hydration.
// Keep it in sync with data-theme on <html> and themeInitScript in layout.tsx.
const DEFAULT_THEME: ThemeMode = "regular";

const isThemeMode = (value: string | null): value is ThemeMode =>
  value === "geek" || value === "regular";

// Query string first (shareable links), then the saved choice.
function readInitialTheme(): ThemeMode {
  const modeParam = new URLSearchParams(window.location.search).get("mode");
  if (isThemeMode(modeParam)) return modeParam;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isThemeMode(stored)) return stored;
  } catch {
    // Storage can be blocked; fall through to the default.
  }
  return DEFAULT_THEME;
}

let currentTheme: ThemeMode | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): ThemeMode {
  if (currentTheme === null) currentTheme = readInitialTheme();
  return currentTheme;
}

const getServerSnapshot = (): ThemeMode => DEFAULT_THEME;

function setTheme(theme: ThemeMode) {
  currentTheme = theme;
  listeners.forEach((listener) => listener());
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Persist to localStorage, update document attribute, and update URL
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Storage can be blocked; the theme still works for this visit.
    }
    document.documentElement.setAttribute("data-theme", theme);

    const url = new URL(window.location.href);
    url.searchParams.set("mode", theme);
    window.history.replaceState(window.history.state, "", url.toString());
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "geek" ? "regular" : "geek");

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        isGeek: theme === "geek",
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
