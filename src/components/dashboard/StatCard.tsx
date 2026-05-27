"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export function StatCard({
  label,
  value,
  hint,
  accent = "accent",
}: {
  label: string;
  value: string;
  hint: string;
  accent?: "accent" | "accent-2";
}) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.18 }}
      className={cn(
        "rounded-2xl border border-border bg-surface p-5 shadow-[var(--shadow)]",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium tracking-wide text-muted">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
            {value}
          </p>
          <p className="mt-2 text-sm text-muted">{hint}</p>
        </div>
        <div
          className={cn(
            "h-10 w-10 rounded-xl border border-border bg-surface-2",
            "shadow-[var(--shadow)] shadow-black/0",
          )}
        >
          <div
            className="h-full w-full rounded-xl"
            style={{
              background:
                accent === "accent"
                  ? "radial-gradient(90% 90% at 30% 25%, rgba(225,29,72,0.28), transparent 62%)"
                  : "radial-gradient(90% 90% at 30% 25%, rgba(79,70,229,0.28), transparent 62%)",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

