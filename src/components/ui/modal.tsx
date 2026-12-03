"use client";

import React, { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "technical" | "portal";
}

/**
 * Top-layer accessible modal built on native `<dialog>` with `showModal()`,
 * declarative `closedby="any"` light-dismiss, and a pointer-coordinate fallback.
 */
export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  className,
  variant = "technical",
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpenRef = useRef(isOpen);
  const titleId = useId();
  isOpenRef.current = isOpen;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback light-dismiss for browsers without native `closedby` attribute support.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = dialog.open && isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (dialog.open && pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleNativeClose = () => {
    if (isOpenRef.current) {
      onClose();
    }
  };

  const isPortal = variant === "portal";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={handleNativeClose}
      {...({ closedby: "any" } as Record<string, string>)}
      className={cn(
        "m-auto w-[calc(100%-2rem)] max-w-lg max-h-[calc(100dvh-2rem)] bg-transparent p-0 border-0 shadow-none overflow-visible font-sans",
        className
      )}
    >
      <div
        className={cn(
          "relative w-full bg-white shadow-2xl overflow-y-auto max-h-[calc(100dvh-2rem)]",
          isPortal
            ? "rounded-2xl border border-slate-100 p-6"
            : cn(
                "border border-[#E2E2DA] p-6",
                "before:content-['+'] before:absolute before:-top-2.5 before:-left-2.5 before:text-xs before:font-mono before:text-[#999990] before:select-none",
                "after:content-['+'] after:absolute after:-bottom-2.5 after:-right-2.5 after:text-xs after:font-mono after:text-[#999990] after:select-none"
              )
        )}
      >
        <div
          className={cn(
            "flex items-start justify-between gap-4 pb-4 border-b",
            isPortal ? "border-slate-100" : "border-[#E2E2DA]"
          )}
        >
          <div>
            <h1
              id={titleId}
              className={cn(
                isPortal
                  ? "text-base font-bold tracking-tight text-[#111111]"
                  : "text-sm font-bold uppercase tracking-tight text-[#111111] font-mono"
              )}
            >
              {isPortal ? title : `// ${title}`}
            </h1>
            {description && (
              <p
                className={cn(
                  isPortal
                    ? "text-xs text-slate-500 mt-1 leading-relaxed"
                    : "text-xs font-mono text-[#777783] mt-1"
                )}
              >
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className={cn(
              "shrink-0 transition-colors cursor-pointer",
              isPortal
                ? "p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-[#F7F7FA]"
                : "p-1 text-[#777783] hover:text-[#111111] hover:bg-[#F6F6F3] border border-transparent hover:border-[#E2E2DA]"
            )}
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="pt-5">{children}</div>
      </div>
    </dialog>
  );
}
