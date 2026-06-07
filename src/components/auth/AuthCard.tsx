"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogIn, UserPlus } from "lucide-react";
import { confirmSignUp, signIn, signUp } from "aws-amplify/auth";
import { Button } from "@/components/ui/Button";
import { InputField } from "@/components/ui/InputField";
import { useAuth } from "@/components/providers/AuthProvider";
import { ConfirmCodeForm } from "@/components/auth/ConfirmCodeForm";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { cn } from "@/lib/cn";
import { toVietnameseAuthError } from "@/lib/amplifyErrors";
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
  const [step, setStep] = React.useState<"form" | "confirm">("form");
  const [loginPanel, setLoginPanel] = React.useState<"form" | "forgot">("form");
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const [name, setName] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");

  const { refresh } = useAuth();
  const router = useRouter();

  const submitLogin = async () => {
    setError(null);
    setBusy(true);
    try {
      const res = await signIn({ username: email, password });
      if (!res.isSignedIn) {
        setError("Tài khoản cần bước xác thực bổ sung. Vui lòng thử lại sau.");
        return;
      }
      await refresh();
      router.push("/dashboard");
    } catch (e) {
      setError(toVietnameseAuthError(e));
    } finally {
      setBusy(false);
    }
  };

  const submitRegister = async () => {
    setError(null);
    setBusy(true);
    try {
      if (password !== confirmPassword) {
        setError("Mật khẩu xác nhận không khớp.");
        return;
      }

      const res = await signUp({
        username: email,
        password,
        options: {
          userAttributes: {
            name,
          },
        },
      });

      if (res.isSignUpComplete) {
        setMode("login");
        setStep("form");
        setError("Đăng ký thành công. Vui lòng đăng nhập.");
        return;
      }

      // Cognito bật email verification => chuyển sang bước nhập mã
      setStep("confirm");
    } catch (e) {
      setError(toVietnameseAuthError(e));
    } finally {
      setBusy(false);
    }
  };

  const submitConfirm = async (code: string) => {
    setError(null);
    setBusy(true);
    try {
      await confirmSignUp({ username: email, confirmationCode: code });
      setStep("form");
      setMode("login");
      setPassword("");
      setConfirmPassword("");
      setError("Xác thực thành công. Bạn có thể đăng nhập ngay.");
    } catch (e) {
      setError(toVietnameseAuthError(e));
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
            <AnimatePresence mode="wait" initial={false}>
              {loginPanel === "forgot" ? (
                <motion.div
                  key="forgot"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <ForgotPasswordForm
                    initialEmail={email}
                    onBackToLogin={(message) => {
                      setError(message ?? null);
                      setLoginPanel("form");
                    }}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="login-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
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

                      {error ? <p className="text-sm text-accent">{error}</p> : null}

                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          className={cn(
                            "text-sm text-muted transition hover:text-foreground",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1 -mx-1",
                          )}
                          onClick={() => {
                            setError(null);
                            setLoginPanel("forgot");
                          }}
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
                            setStep("form");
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
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="register"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {step === "confirm" ? (
                <motion.div
                  key="confirm"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <ConfirmCodeForm
                    email={email}
                    busy={busy}
                    error={error}
                    onConfirm={submitConfirm}
                    onBack={() => {
                      setError(null);
                      setStep("form");
                    }}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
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
                            setLoginPanel("form");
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
          </motion.div>
        )}
      </AnimatePresence>

      <div className="rounded-2xl border border-border bg-surface/60 px-5 py-4 text-sm text-muted shadow-(--shadow)">
        <p>
          Placeholder Cognito config ở <code className="font-mono">src/config/auth.ts</code>.
        </p>
      </div>
    </div>
  );
}

