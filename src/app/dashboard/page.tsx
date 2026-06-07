"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "aws-amplify/auth";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";
import { StatCard } from "@/components/dashboard/StatCard";
import { DataTable } from "@/components/dashboard/DataTable";

export default function DashboardPage() {
  const router = useRouter();
  const [checking, setChecking] = React.useState(true);
  const [authorized, setAuthorized] = React.useState(false);

  React.useEffect(() => {
    let alive = true;
    (async () => {
      setChecking(true);
      try {
        await getCurrentUser();
        if (!alive) return;
        setAuthorized(true);
      } catch {
        if (!alive) return;
        setAuthorized(false);
        router.replace("/login");
      } finally {
        if (!alive) return;
        setChecking(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [router]);

  if (checking) {
    return (
      <div className="flex min-h-dvh w-full items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 shadow-(--shadow)"
        >
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-border border-t-foreground/70" />
          <span className="text-sm text-muted">Đang kiểm tra phiên đăng nhập…</span>
        </motion.div>
      </div>
    );
  }

  if (!authorized) return null;

  return (
    <div className="flex min-h-dvh w-full bg-background">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-5 py-6"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <StatCard
              label="Tăng trưởng"
              value="+12.4%"
              hint="So với tuần trước"
              accent="accent"
            />
            <StatCard
              label="Người dùng"
              value="1,284"
              hint="Đang hoạt động"
              accent="accent-2"
            />
            <StatCard
              label="Uptime"
              value="99.98%"
              hint="30 ngày gần nhất"
              accent="accent"
            />
          </div>

          <DataTable />
        </motion.div>
      </div>
    </div>
  );
}

