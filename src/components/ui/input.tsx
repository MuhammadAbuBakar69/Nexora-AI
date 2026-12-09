"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, label, helperText, leftIcon, rightIcon, id, ...props }, ref) => {
    return (
        <div className="w-full space-y-1.5 font-sans">
          {label && (
              <label
                htmlFor={id}
                className="block text-xs font-semibold text-slate-700"
              >
                {label}
              </label>
        )}
              <div className="relative flex items-center">
                {leftIcon && (
                    <div className="absolute left-3.5 flex items-center pointer-events-none text-slate-400">
                      {leftIcon}
                    </div>
          )}
                    <input
                      id={id}
                      ref={ref}
                      className={cn(
                        "w-full h-10 rounded-xl bg-white border border-slate-200/90 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#111111] placeholder:text-slate-400 focus:outline-none focus:border-slate-400 focus:ring-2 focus:ring-slate-900/10 transition-all shadow-2xs",
                        leftIcon && "pl-10",
                        rightIcon && "pr-10",
                        error && "border-rose-400 bg-rose-50/40 focus:border-rose-500 focus:ring-rose-500/15",
                        className
                      )}
                      {...props}
                    />
                    {rightIcon && (
                        <div className="absolute right-3.5 flex items-center text-slate-400">
                          {rightIcon}
                        </div>
          )}
                      </div>
        {error ? (
          <p className="text-xs font-medium text-rose-600">{error}</p>
                    ) : helperText ? (
          <p className="text-xs text-slate-500">{helperText}</p>
                    ) : null}
                  </div>
                );
  }
                );

                Input.displayName = "Input";
