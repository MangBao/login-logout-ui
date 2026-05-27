"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { InputField } from "@/components/ui/InputField";
import { useAuth } from "@/components/providers/AuthProvider";
import { cn } from "@/lib/cn";
import { useRouter } from "next/navigation";

type Mode = "login" | "register";

function CardShell({
  children,
  title,
  hint,
}: {
  children: React.ReactNode;
  title: string;
  hint: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-(--shadow)">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        <p className="text-sm text-muted">{hint}</p>
      </div>
      <div className="mt-6">{children}</div>
    </div>
  );
}

export function AuthCard() {
  const [mode, setMode] = React.useState<Mode>("login");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const [name, setName] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");

  const { login, register } = useAuth();
  const router = useRouter();

  const submitLogin = async () => {
    setError(null);
    setBusy(true);
    try {
      await login({ email, password });
      router.push("/dashboard");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Đăng nhập thất bại.");
    } finally {
      setBusy(false);
    }
  };

  const submitRegister = async () => {
    setError(null);
    setBusy(true);
    try {
      await register({ name, email, password, confirmPassword });
      router.push("/dashboard");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Đăng ký thất bại.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <AnimatePresence mode="wait" initial={false}>
        {mode === "login" ? (
          <motion.div
            key="login"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <CardShell
              title="Đăng nhập"
              hint="Chào mừng trở lại. Mọi thứ tối giản, chỉ những gì cần thiết."
            >
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  submitLogin();
                }}
              >
                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  placeholder="you@company.com"
                  autoComplete="email"
                />
                <InputField
                  label="Mật khẩu"
                  name="password"
                  type="password"
                  value={password}
                  onChange={setPassword}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />

                {error ? (
                  <p className="text-sm text-accent">{error}</p>
                ) : null}

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    className={cn(
                      "text-sm text-muted transition hover:text-foreground",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 -mx-1",
                    )}
                    onClick={() => setError("Chức năng quên mật khẩu sẽ tích hợp sau.")}
                  >
                    Quên mật khẩu?
                  </button>
                  <button
                    type="button"
                    className={cn(
                      "text-sm text-muted transition hover:text-foreground",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 -mx-1",
                    )}
                    onClick={() => {
                      setError(null);
                      setMode("register");
                    }}
                  >
                    Chuyển sang Đăng ký
                  </button>
                </div>

                <Button className="w-full" type="submit" isLoading={busy}>
                  <LogIn className="h-4 w-4" />
                  Đăng nhập
                </Button>
              </form>
            </CardShell>
          </motion.div>
        ) : (
          <motion.div
            key="register"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <CardShell
              title="Đăng ký"
              hint="Tạo tài khoản mới — tinh gọn, nhanh, và chuẩn mực."
            >
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  submitRegister();
                }}
              >
                <InputField
                  label="Họ và tên"
                  name="name"
                  value={name}
                  onChange={setName}
                  placeholder="Nguyễn Văn A"
                  autoComplete="name"
                />
                <InputField
                  label="Email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  placeholder="you@company.com"
                  autoComplete="email"
                />
                <InputField
                  label="Mật khẩu"
                  name="password"
                  type="password"
                  value={password}
                  onChange={setPassword}
                  placeholder="••••••••"
                  autoComplete="new-password"
                />
                <InputField
                  label="Xác nhận mật khẩu"
                  name="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  placeholder="••••••••"
                  autoComplete="new-password"
                />

                {error ? (
                  <p className="text-sm text-accent">{error}</p>
                ) : null}

                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    className={cn(
                      "text-sm text-muted transition hover:text-foreground",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 -mx-1",
                    )}
                    onClick={() => {
                      setError(null);
                      setMode("login");
                    }}
                  >
                    Quay lại Đăng nhập
                  </button>
                </div>

                <Button className="w-full" type="submit" isLoading={busy}>
                  <UserPlus className="h-4 w-4" />
                  Tạo tài khoản
                </Button>
              </form>
            </CardShell>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="rounded-2xl border border-border bg-surface/60 px-5 py-4 text-sm text-muted shadow-(--shadow)">
        <p>
          Placeholder Cognito config ở <code className="font-mono">src/lib/cognito.ts</code>.
        </p>
      </div>
    </div>
  );
}

