"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

interface ThemeToggleProps {
  className?: string;
  theme?: "light" | "dark";
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div
      className={`custom-switch ${className} ${theme === "dark" ? "dark" : ""}`}
      onClick={toggleTheme}
    >
      <div
        className="switch-sliding-bg"
        style={{ left: theme === "dark" ? "5px" : "43px" }}
      ></div>
      <div className="switch-icon">
        <Sun className="w-5 h-5 " strokeWidth={1.9} />
      </div>
      <div className="switch-icon">
        <Moon className="w-5 h-5" strokeWidth={1.9} />
      </div>
    </div>
  );
}
