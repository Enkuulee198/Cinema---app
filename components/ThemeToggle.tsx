"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <div>
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="Theme flex justify-center items-center w-[32px] h-[32px]"
      >
        {theme === "dark" ? (
          <Sun size={20} className="text-yellow-500" />
        ) : (
          <Moon size={20} className="text-black" />
        )}
      </button>
    </div>
  );
}
