"use client";

import * as React from "react";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { OtpInput } from "@/components/auth/OtpInput";
import { cn } from "@/lib/cn";

export function ConfirmCodeForm({
  email,
  busy,
  error,
  onConfirm,
  onBack,
}: {
  email: string;
  busy: boolean;
  error: string | null;
  onConfirm: (code: string) => void;
  onBack: () => void;
}) {
  const [code, setCode] = React.useState("");

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-(--shadow)">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">
              Xác thực email
            </h2>
            <p className="text-sm text-muted">
              Nhập mã 6 chữ số đã gửi tới <span className="text-foreground">{email}</span>.
            </p>
          </div>
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-2">
            <ShieldCheck className="h-5 w-5 text-foreground" />
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <OtpInput
            value={code}
            onChange={setCode}
            label="Mã xác thực 6 chữ số"
          />

          {error ? <p className="text-sm text-accent">{error}</p> : null}

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              className={cn(
                "text-sm text-muted transition hover:text-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 -mx-1",
              )}
            >
              Quay lại
            </button>
            <Button
              type="button"
              isLoading={busy}
              onClick={() => onConfirm(code)}
              disabled={code.length !== 6}
            >
              Xác nhận
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

