import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export function Button({
  className,
  variant = "default",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
        {
          "bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 shadow-sm":
            variant === "primary",
          "bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90":
            variant === "default",
          "border border-[var(--border)] bg-transparent hover:bg-[var(--accent)]":
            variant === "outline",
          "bg-transparent hover:bg-[var(--accent)]": variant === "ghost",
          "bg-red-500 text-white hover:bg-red-600": variant === "danger",
        },
        {
          "h-9 px-3 text-sm": size === "sm",
          "h-10 px-4 text-sm": size === "md",
          "h-12 px-6 text-base": size === "lg",
        },
        className
      )}
      {...props}
    />
  );
}
