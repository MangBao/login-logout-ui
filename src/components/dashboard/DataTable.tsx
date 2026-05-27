"use client";

import * as React from "react";

type Row = {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Member";
  status: "Active" | "Invited";
};

const rows: Row[] = [
  { id: "u_001", name: "Aiko Tanaka", email: "aiko@tokyo.dev", role: "Admin", status: "Active" },
  { id: "u_002", name: "Hiro Sato", email: "hiro@tokyo.dev", role: "Member", status: "Active" },
  { id: "u_003", name: "Mina Kato", email: "mina@tokyo.dev", role: "Member", status: "Invited" },
  { id: "u_004", name: "Ren Nakamura", email: "ren@tokyo.dev", role: "Member", status: "Active" },
];

function Badge({ tone, children }: { tone: "good" | "neutral"; children: React.ReactNode }) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium",
        "shadow-[var(--shadow)] shadow-black/0",
        tone === "good"
          ? "border-border bg-surface text-foreground"
          : "border-border bg-surface-2 text-muted",
      ].join(" ")}
    >
      {children}
    </span>
  );
}

export function DataTable() {
  return (
    <div className="rounded-2xl border border-border bg-surface shadow-[var(--shadow)]">
      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <div>
          <p className="text-sm font-semibold tracking-tight text-foreground">Danh sách người dùng</p>
          <p className="mt-1 text-xs text-muted">Bảng dữ liệu sạch sẽ, đường viền mảnh, spacing rộng.</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-y border-border bg-surface-2/40">
            <tr className="text-xs font-medium tracking-wide text-muted">
              <th className="px-5 py-3">Tên</th>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Vai trò</th>
              <th className="px-5 py-3">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-b border-border last:border-b-0">
                <td className="px-5 py-4 font-medium text-foreground">{r.name}</td>
                <td className="px-5 py-4 text-muted">{r.email}</td>
                <td className="px-5 py-4">
                  <Badge tone={r.role === "Admin" ? "good" : "neutral"}>{r.role}</Badge>
                </td>
                <td className="px-5 py-4">
                  <Badge tone={r.status === "Active" ? "good" : "neutral"}>{r.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

