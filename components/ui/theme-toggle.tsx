
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";




interface ThemeToggleProps {
  className?: string;
  theme: string | null | undefined;
  setTheme: (theme: string) => void;
}

export function ThemeToggle({ className, theme, setTheme }: ThemeToggleProps) {
  // Avoid SSR/client markup mismatch by waiting until mount
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const variant = theme === "dark" ? "dark" : "light";

  return (
    <div
      className={cn("custom-switch", className, variant)}
      onClick={toggleTheme}
    >
      <div className={`switch-sliding-bg ${variant === "dark" ? "dark" : ""}`} />
      <div className={`switch-icon ${variant === "dark" ? "dark" : ""}`}>
        <Moon className="w-5 h-5" strokeWidth={1.9} />
      </div>
      <div className={`switch-icon  ${variant === "dark" ? "dark" : ""}`}>
        <Sun className="w-5 h-5 text-white" strokeWidth={1.9} />
      </div>
    </div>
  );
}

