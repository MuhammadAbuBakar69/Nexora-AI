"use client";

import React, { forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "dark" | "violet";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
  href?: string;
  external?: boolean;
}

export const buttonVariants = ({
  variant = "primary",
  size = "md",
  className = "",
}: {
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
} = {}) => {
  const baseStyles =
  "inline-flex items-center justify-center rounded-full font-sans font-semibold select-none disabled:opacity-50 disabled:pointer-events-none transition-colors cursor-pointer";

  const sizeStyles = {
    sm: "text-xs px-3.5 py-1.5 h-8 gap-1.5 border",
    md: "text-xs px-4 py-2 h-9 gap-2 border",
    lg: "text-sm px-6 py-3 h-11 gap-2 border",
    icon: "w-9 h-9 p-0 border",
  };

  const variantStyles = {
    primary:
    "bg-[#111111] text-white border-[#111111] hover:bg-slate-800 hover:border-slate-800 shadow-2xs",
    violet:
    "bg-[#E35D3E] text-white border-[#E35D3E] hover:bg-[#cf5134] shadow-2xs",
    secondary:
    "bg-white text-[#111111] border-slate-200/90 hover:bg-slate-50 hover:border-slate-300 shadow-2xs",
    outline:
    "bg-white text-slate-700 border-slate-200/90 hover:bg-slate-50 hover:text-[#111111] hover:border-slate-300",
    ghost:
    "bg-transparent text-slate-600 border-transparent hover:bg-slate-100/80 hover:text-[#111111]",
    danger:
      "bg-rose-600 text-white border-rose-600 hover:bg-rose-700",
    dark:
    "bg-[#111111] text-white border-[#111111] hover:bg-black",
  };

  return cn(baseStyles, sizeStyles[size], variantStyles[variant], className);
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading,
      children,
      disabled,
      href,
      external,
      ...props
    },
    ref
  ) => {
    const combinedClasses = buttonVariants({ variant, size, className });

    // When an href is provided, render a direct, valid <a> tag rather than a nested <button>
    if (href) {
      if (external) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={combinedClasses}
          >
            {children}
          </a>
        );
      }
      return (
        <Link href={href} className={combinedClasses}>
          {children}
        </Link>
      );
    }

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={combinedClasses}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-3.5 w-3.5 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
