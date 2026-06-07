"use client";

import * as React from "react";
import { KeyRound, Mail } from "lucide-react";
import { resetPassword, confirmResetPassword } from "aws-amplify/auth";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { InputField } from "@/components/ui/InputField";
import { OtpInput } from "@/components/auth/OtpInput";
import { cn } from "@/lib/cn";
import { toVietnameseAuthError } from "@/lib/amplifyErrors";

type Step = "request" | "confirm";

export function ForgotPasswordForm({
  initialEmail,
  onBackToLogin,
}: {
  initialEmail: string;
  onBackToLogin: (message?: string) => void;
}) {
  const [step, setStep] = React.useState<Step>("request");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const [email, setEmail] = React.useState(initialEmail);
  const [code, setCode] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [confirmNewPassword, setConfirmNewPassword] = React.useState("");

  const submitRequest = async () => {
    setError(null);
    setBusy(true);
    try {
      const res = await resetPassword({ username: email });
      if (res.nextStep.resetPasswordStep === "CONFIRM_RESET_PASSWORD_WITH_CODE") {
        setStep("confirm");
      } else {
        setStep("confirm");
      }
    } catch (e) {
      setError(toVietnameseAuthError(e));
    } finally {
      setBusy(false);
    }
  };

  const submitConfirm = async () => {
    setError(null);
    setBusy(true);
    try {
      if (newPassword !== confirmNewPassword) {
        setError("Mật khẩu xác nhận không khớp.");
        return;
      }
      if (code.length !== 6) {
        setError("Vui lòng nhập đủ mã 6 chữ số.");
        return;
      }

      await confirmResetPassword({
        username: email,
        confirmationCode: code,
        newPassword,
      });

      onBackToLogin("Đổi mật khẩu thành công. Bạn có thể đăng nhập lại.");
    } catch (e) {
      setError(toVietnameseAuthError(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-(--shadow)">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Quên mật khẩu
          </h2>
          <p className="text-sm text-muted">
            {step === "request"
              ? "Nhập email để nhận mã xác thực."
              : "Nhập mã 6 số và đặt mật khẩu mới."}
          </p>
        </div>
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-2">
          {step === "request" ? (
            <Mail className="h-5 w-5 text-foreground" />
          ) : (
            <KeyRound className="h-5 w-5 text-foreground" />
          )}
        </div>
      </div>

      <div className="mt-6">
        <AnimatePresence mode="wait" initial={false}>
          {step === "request" ? (
            <motion.div
              key="request"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <InputField
                label="Email"
                name="forgot-email"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="you@company.com"
                autoComplete="email"
              />

              {error ? <p className="text-sm text-accent">{error}</p> : null}

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onBackToLogin()}
                  className={cn(
                    "text-sm text-muted transition hover:text-foreground",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 -mx-1",
                  )}
                >
                  Quay lại Đăng nhập
                </button>
                <Button type="button" onClick={submitRequest} isLoading={busy}>
                  Gửi mã
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-4"
            >
              <div className="space-y-2">
                <p className="text-xs font-medium tracking-wide text-muted">
                  Mã xác thực (6 số)
                </p>
                <OtpInput value={code} onChange={setCode} label="Mã 6 chữ số" />
              </div>

              <InputField
                label="Mật khẩu mới"
                name="new-password"
                type="password"
                value={newPassword}
                onChange={setNewPassword}
                placeholder="••••••••"
                autoComplete="new-password"
              />
              <InputField
                label="Xác nhận mật khẩu mới"
                name="confirm-new-password"
                type="password"
                value={confirmNewPassword}
                onChange={setConfirmNewPassword}
                placeholder="••••••••"
                autoComplete="new-password"
              />

              {error ? <p className="text-sm text-accent">{error}</p> : null}

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setStep("request");
                  }}
                  className={cn(
                    "text-sm text-muted transition hover:text-foreground",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 -mx-1",
                  )}
                >
                  Đổi email
                </button>
                <Button
                  type="button"
                  onClick={submitConfirm}
                  isLoading={busy}
                  disabled={code.length !== 6}
                >
                  Xác nhận
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

