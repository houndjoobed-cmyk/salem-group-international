"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function AdminCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-none border border-border bg-card text-card-foreground shadow-xs",
        className
      )}
    >
      {children}
    </div>
  );
}

export function AdminButton({
  className,
  variant = "primary",
  size = "md",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "danger" | "outline" | "ghost";
  size?: "sm" | "md";
}) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all disabled:opacity-50 cursor-pointer",
        size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm",
        variant === "primary" &&
          "bg-sgi-blue text-white hover:bg-sgi-blue-deep shadow-xs",
        variant === "danger" &&
          "bg-sgi-red text-white hover:bg-red-700 shadow-xs",
        variant === "outline" &&
          "border border-border bg-background text-foreground hover:bg-muted",
        variant === "ghost" && "text-foreground hover:bg-muted",
        className
      )}
    />
  );
}

export function AdminInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
        className
      )}
    />
  );
}

export function AdminTextarea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring",
        className
      )}
    />
  );
}

export function AdminSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2.5 cursor-pointer"
    >
      <span
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors",
          checked ? "bg-sgi-blue" : "bg-muted-foreground/30"
        )}
      >
        <span
          className={cn(
            "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
            checked ? "translate-x-5" : "translate-x-0"
          )}
        />
      </span>
      {label && <span className="text-sm font-medium">{label}</span>}
    </button>
  );
}

export function LangTabs({
  active,
  onChange,
}: {
  active: "fr" | "en";
  onChange: (lang: "fr" | "en") => void;
}) {
  return (
    <div className="inline-flex rounded-xl border border-border bg-muted p-1 text-xs font-bold">
      <button
        type="button"
        onClick={() => onChange("fr")}
        className={cn(
          "rounded-lg px-3 py-1.5 transition-colors cursor-pointer",
          active === "fr"
            ? "bg-background text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Français (FR)
      </button>
      <button
        type="button"
        onClick={() => onChange("en")}
        className={cn(
          "rounded-lg px-3 py-1.5 transition-colors cursor-pointer",
          active === "en"
            ? "bg-background text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        English (EN)
      </button>
    </div>
  );
}
