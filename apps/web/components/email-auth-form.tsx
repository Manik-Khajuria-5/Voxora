"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { inputClass, primaryButtonClass } from "./auth-card";

function ResendVerification({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleResend() {
    setStatus("sending");
    setError(null);
    const result = await authClient.sendVerificationEmail({ email, callbackURL: "/" });
    if (result.error) {
      setStatus("idle");
      setError(result.error.message ?? "Could not send the email");
      return;
    }
    setStatus("sent");
  }

  return (
    <div className="space-y-2 text-sm">
      <button
        type="button"
        onClick={handleResend}
        disabled={status === "sending"}
        className="text-zinc-300 underline disabled:opacity-50"
      >
        {status === "sending" ? "Sending..." : "Resend verification email"}
      </button>
      {status === "sent" && (
        <p className="text-zinc-400">If this account needs verifying, a new link is on its way.</p>
      )}
      {error && <p className="text-red-400">{error}</p>}
    </div>
  );
}

export function EmailAuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    setPending(true);
    setError(null);
    setUnverifiedEmail(null);
    const result =
      mode === "signup"
        ? await authClient.signUp.email({
            email,
            password,
            name: String(form.get("name")),
            callbackURL: "/",
          })
        : await authClient.signIn.email({ email, password, callbackURL: "/" });
    setPending(false);
    if (result.error) {
      setError(result.error.message ?? "Something went wrong");
      if (result.error.code === "EMAIL_NOT_VERIFIED") setUnverifiedEmail(email);
      return;
    }
    if (mode === "signup") {
      setUnverifiedEmail(email);
      setCheckEmail(true);
      return;
    }
    router.push("/");
    router.refresh();
  }

  if (checkEmail) {
    return (
      <div className="space-y-3 rounded-md border border-zinc-800 p-4 text-sm text-zinc-300">
        <p>Check your inbox for a link to verify your email, then you will be signed in.</p>
        {unverifiedEmail && <ResendVerification email={unverifiedEmail} />}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {mode === "signup" && (
        <input name="name" placeholder="Name" required className={inputClass} />
      )}
      <input name="email" type="email" placeholder="Email" required className={inputClass} />
      <input
        name="password"
        type="password"
        placeholder="Password"
        minLength={8}
        required
        className={inputClass}
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
      {unverifiedEmail && <ResendVerification key={unverifiedEmail} email={unverifiedEmail} />}
      {mode === "login" && (
        <Link href="/forgot-password" className="block text-right text-xs text-zinc-400 underline">
          Forgot password?
        </Link>
      )}
      <button type="submit" disabled={pending} className={primaryButtonClass}>
        {mode === "signup" ? "Create account" : "Sign in"}
      </button>
    </form>
  );
}
