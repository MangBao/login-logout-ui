"use client";

import * as React from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/cn";

export function AuthLayout({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="relative flex min-h-[100dvh] w-full items-stretch bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-surface-2/60 to-transparent" />

      <div className="absolute right-5 top-5 z-20">
        <ThemeToggle />
      </div>

      <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-stretch gap-8 px-5 py-8 md:grid-cols-2 md:py-12">
        <aside
          className={cn(
            "relative hidden overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow)]",
            "md:block",
          )}
        >
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_30%_20%,rgba(225,29,72,0.20),transparent_60%)] dark:bg-[radial-gradient(80%_60%_at_30%_20%,rgba(251,113,133,0.18),transparent_60%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_70%_70%,rgba(79,70,229,0.18),transparent_58%)] dark:bg-[radial-gradient(70%_55%_at_70%_70%,rgba(129,140,248,0.16),transparent_58%)]" />
            <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,var(--foreground)_1px,transparent_1px),linear-gradient(to_bottom,var(--foreground)_1px,transparent_1px)] [background-size:44px_44px]" />
          </div>
          <div className="relative flex h-full flex-col justify-between p-10">
            <div>
              <p className="text-xs font-medium tracking-[0.26em] text-muted">
                TOKYO LIFE
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
                {title}
              </h1>
              <p className="mt-3 max-w-md text-sm leading-6 text-muted">
                {subtitle}
              </p>
            </div>

            <div className="space-y-4">
              <div className="h-px w-full bg-border" />
              <p className="text-xs text-muted">
                Minimal. Calm. Precise spacing. Subtle shadows.
              </p>
            </div>
          </div>
        </aside>

        <main className="flex items-center justify-center">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </div>
  );
}

