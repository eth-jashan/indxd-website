"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface FloatingInputProps {
  id: string;
  type?: "text" | "email";
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}

export function FloatingInput({
  id,
  type = "email",
  value,
  onChange,
  placeholder,
  error,
  disabled = false,
  className,
}: FloatingInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value.length > 0;
  const isActive = isFocused || hasValue;

  return (
    <div className={cn("relative flex-1", className)}>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        disabled={disabled}
        className={cn(
          "w-full px-5 pt-5 pb-3 rounded-xl text-[15px] outline-none transition-all duration-200",
          "bg-[var(--bg-card)] border text-[var(--text)]",
          isFocused
            ? "border-[var(--border-hover)] shadow-[0_0_0_3px_var(--border)]"
            : "border-[var(--border)]",
          error && "border-red-500",
          disabled && "opacity-50 cursor-not-allowed"
        )}
      />
      <label
        htmlFor={id}
        className={cn(
          "absolute left-5 pointer-events-none transition-all duration-200 text-[var(--text-muted)]",
          isActive
            ? "top-2 text-[11px] font-medium"
            : "top-1/2 -translate-y-1/2 text-[15px]"
        )}
      >
        {placeholder}
      </label>
      {error && (
        <p className="mt-2 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
