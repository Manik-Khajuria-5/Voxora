"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Field, FormError } from "./field";
import { PasswordField } from "./password-field";
import { Button } from "./ui/button";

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
      <Button
        type="button"
        variant="link"
        onClick={handleResend}
        disabled={status === "sending"}
        className="h-auto p-0"
      >
        {status === "sending" ? "Sending..." : "Resend verification email"}
      </Button>
      {status === "sent" && (
        <p className="text-muted-foreground">
          If this account needs verifying, a new link is on its way.
        </p>
      )}
      <FormError>{error}</FormError>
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
      <div className="space-y-3 rounded-lg border bg-white p-4 text-sm">
        <p>Check your inbox for a link to verify your email, then you will be signed in.</p>
        {unverifiedEmail && <ResendVerification email={unverifiedEmail} />}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {mode === "signup" && (
        <Field label="Name" name="name" autoComplete="name" placeholder="Your name" required />
      )}
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        required
      />
      <PasswordField
        label="Password"
        name="password"
        autoComplete={mode === "signup" ? "new-password" : "current-password"}
        placeholder="At least 8 characters"
        minLength={8}
        required
      />
      <FormError>{error}</FormError>
      {unverifiedEmail && <ResendVerification key={unverifiedEmail} email={unverifiedEmail} />}
      {mode === "login" && (
        <Link
          href="/forgot-password"
          className="block text-right text-sm text-primary hover:underline"
        >
          Forgot password?
        </Link>
      )}
      <Button type="submit" size="lg" disabled={pending} className="w-full">
        {mode === "signup" ? "Create account" : "Sign in"}
      </Button>
    </form>
  );
}
