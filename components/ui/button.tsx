import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  appearance?: "primary" | "secondary" | "custom";
  children: React.ReactNode;
  isFullLength?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  className?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      appearance = "primary",
      children,
      isFullLength = false,
      onClick,
      disabled = false,
      className,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "h-12 rounded-lg font-medium text-sm transition-all duration-200 focus:outline-none  relative z-10";
    const widthStyles = isFullLength ? "w-full" : "px-8";

    const appearanceStyles = {
      primary: cn(
        "bg-PrimaryBlue500 text-Gray700 hover:bg-opacity-90  disabled:bg-PrimaryBlue800 disabled:cursor-not-allowed disabled:opacity-60 rounded-full"
      ),
      secondary: cn(
        "bg-Gray600 text-Gray50 hover:bg-opacity-90 disabled:bg-Gray600 disabled:cursor-not-allowed disabled:opacity-50 rounded-full"
      ),
      custom: cn(
        // Gradient border button
        "relative p-[2px] overflow-hidden rounded-full"
      ),
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          widthStyles,
          appearanceStyles[appearance],
          className
        )}
        onClick={onClick}
        disabled={disabled}
        {...props}
      >
        {appearance === "custom" ? (
          <span className="block rounded-full bg-[#05060A] px-6 py-2 text-white">
            {children}
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
