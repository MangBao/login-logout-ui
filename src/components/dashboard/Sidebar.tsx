"use client";

import * as React from "react";
import Link from "next/link";
import { LayoutGrid, Settings, Users } from "lucide-react";
import { cn } from "@/lib/cn";

type Item = {
  label: string;
  icon: React.ReactNode;
  href: string;
  active?: boolean;
};

export function Sidebar({ active = "/dashboard" }: { active?: string }) {
  const items: Item[] = [
    { label: "Tổng quan", icon: <LayoutGrid className="h-4 w-4" />, href: "/dashboard" },
    { label: "Người dùng", icon: <Users className="h-4 w-4" />, href: "/dashboard?tab=users" },
    { label: "Cài đặt", icon: <Settings className="h-4 w-4" />, href: "/dashboard?tab=settings" },
  ];

  return (
    <aside className="hidden w-64 flex-col border-r border-border bg-surface md:flex">
      <div className="px-6 py-5">
        <p className="text-xs font-medium tracking-[0.26em] text-muted">
          TOKYO LIFE
        </p>
        <p className="mt-2 text-sm font-semibold text-foreground">Dashboard</p>
      </div>
      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {items.map((it) => {
            const isActive = it.href === active;
            return (
              <li key={it.label}>
                <Link
                  href={it.href}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition",
                    "hover:bg-surface-2",
                    isActive
                      ? "bg-surface-2 text-foreground"
                      : "text-muted hover:text-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface",
                      "transition group-hover:scale-[1.02]",
                    )}
                  >
                    {it.icon}
                  </span>
                  <span className="font-medium">{it.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="px-6 py-5 text-xs text-muted">
        <div className="h-px w-full bg-border" />
        <p className="mt-4">Minimal spacing. Subtle shadow.</p>
      </div>
    </aside>
  );
}

