"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/AuthProvider";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";
import { StatCard } from "@/components/dashboard/StatCard";
import { DataTable } from "@/components/dashboard/DataTable";

export default function DashboardPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!isAuthenticated) router.replace("/");
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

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

