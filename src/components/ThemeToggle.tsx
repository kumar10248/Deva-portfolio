"use client";

import { IconMoon, IconSun } from "@tabler/icons-react";

/**
 * The initial theme is set by the inline script in the root layout, before
 * first paint. The icon is chosen in CSS, so no React state is needed.
 */
export const ThemeToggle = () => {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Storage can be blocked. The theme still changes for this page view.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted transition-colors hover:text-foreground"
    >
      <IconMoon aria-hidden className="h-5 w-5 dark:hidden" stroke={1.75} />
      <IconSun aria-hidden className="hidden h-5 w-5 dark:block" stroke={1.75} />
    </button>
  );
};
