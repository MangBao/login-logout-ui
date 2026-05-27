"use client";

import * as React from "react";
import { LogOut, UserCircle2 } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/providers/AuthProvider";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export function Topbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const onLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="flex items-center justify-between gap-4 border-b border-border bg-background/70 px-5 py-4 backdrop-blur">
      <div>
        <p className="text-sm font-semibold tracking-tight text-foreground">
          Tổng quan
        </p>
        <p className="text-xs text-muted">
          Một dashboard tối giản, sạch sẽ, đúng chuẩn Tokyo Life.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle className="hidden sm:inline-flex" />

        <motion.div
          whileHover={{ y: -1 }}
          transition={{ duration: 0.16 }}
          className="hidden items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-sm text-muted shadow-(--shadow) sm:flex"
        >
          <UserCircle2 className="h-5 w-5 text-foreground" />
          <div className="leading-tight">
            <p className="text-xs font-medium text-foreground">{user?.name ?? "User"}</p>
            <p className="text-[11px] text-muted">{user?.email ?? "—"}</p>
          </div>
        </motion.div>

        <Button variant="secondary" onClick={onLogout}>
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}

