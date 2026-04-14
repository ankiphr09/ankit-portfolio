"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type CommonProps = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
};

const variants: Record<NonNullable<CommonProps["variant"]>, string> = {
  primary:
    "bg-[color:var(--accent)] text-white shadow-sm shadow-indigo-500/10 hover:brightness-110 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100",
  secondary:
    "bg-zinc-100 text-zinc-950 shadow-sm hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800",
  ghost:
    "bg-transparent text-zinc-950 hover:bg-zinc-100 dark:text-zinc-50 dark:hover:bg-zinc-900"
};

const sizes: Record<NonNullable<CommonProps["size"]>, string> = {
  sm: "h-9 rounded-lg px-3 text-sm",
  md: "h-10 rounded-xl px-4 text-sm",
  lg: "h-11 rounded-xl px-5 text-base"
};

export function Button(props: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { variant = "primary", size = "md", className, ...rest } = props;
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:color-mix(in_oklab,var(--accent)_40%,transparent)] disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...rest}
    />
  );
}

export function ButtonLink(
  props: CommonProps & React.ComponentProps<typeof Link> & { external?: boolean }
) {
  const { variant = "primary", size = "md", className, external, ...rest } = props;
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:color-mix(in_oklab,var(--accent)_40%,transparent)]",
        variants[variant],
        sizes[size],
        className
      )}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      {...rest}
    />
  );
}

