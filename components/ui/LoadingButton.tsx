"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  children: ReactNode;
  variant?: "primary" | "dark";
};

export default function LoadingButton({ loading = false, children, variant = "dark", className = "", disabled, ...props }: Props) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`inline-flex min-h-12 items-center justify-center gap-2 px-6 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-65 ${variant === "primary" ? "bg-[#f04f55] text-white hover:bg-[#dc4148]" : "bg-[#414141] text-white hover:bg-black"} ${className}`}
    >
      {loading && <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current/30 border-t-current" />}
      {loading ? "Please wait..." : children}
    </button>
  );
}
