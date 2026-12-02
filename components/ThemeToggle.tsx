"use client";

import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <div>
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="Theme w-[32px] h-[32px]"
      >
        <img src="/Images/Sun.png" alt="Sun" />
      </button>
    </div>
  );
}
