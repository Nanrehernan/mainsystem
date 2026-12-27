"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";

type Theme = "light" | "dark";

const STORAGE_KEY = "ms-theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    setTheme(current);
    setMounted(true);
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignora restricciones de almacenamiento privado
    }
  }

  const isDark = mounted && theme === "dark";
  const label = isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-ms-border bg-ms-surface px-2.5 text-ms-ink transition-all duration-150 hover:border-ms-accent hover:bg-ms-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ms-accent"
    >
      <BrandMark variant="color" height={18} className="shrink-0" />
      <span aria-hidden="true" className="h-3.5 w-px bg-ms-border" />
      {isDark ? (
        <Sun className="h-4 w-4 text-ms-accent-text" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-ms-brand" aria-hidden="true" />
      )}
    </button>
  );
}
