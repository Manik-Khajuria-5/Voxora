"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Field, FormError } from "./field";
import { Button } from "./ui/button";

export function PhoneLinkForm({ current }: { current: string | null }) {
  const router = useRouter();
  const [editing, setEditing] = useState(current === null);
  const [phone, setPhone] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function sendCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const result = await authClient.phoneNumber.sendOtp({ phoneNumber: phone });
    setPending(false);
    if (result.error) {
      setError(result.error.message ?? "Could not send code");
      return;
    }
    setCodeSent(true);
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = String(new FormData(event.currentTarget).get("code"));
    setPending(true);
    setError(null);
    const result = await authClient.phoneNumber.verify({
      phoneNumber: phone,
      code,
      updatePhoneNumber: true,
    });
    setPending(false);
    if (result.error) {
      setError(result.error.message ?? "Invalid code");
      return;
    }
    await authClient.getSession({ query: { disableCookieCache: true } });
    setCodeSent(false);
    setEditing(false);
    router.refresh();
  }

  if (!editing && current) {
    return (
      <div className="flex items-center justify-between rounded-lg border bg-muted px-4 py-3">
        <span className="font-medium">{current}</span>
        <Button type="button" variant="outline" size="sm" onClick={() => setEditing(true)}>
          Change
        </Button>
      </div>
    );
  }

  if (!codeSent) {
    return (
      <form onSubmit={sendCode} className="max-w-sm space-y-4">
        <Field
          label="Phone number"
          type="tel"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          value={phone}
          onChange={(event) => setPhone(event.target.value.replace(/[^\d+]/g, ""))}
          required
        />
        <FormError>{error}</FormError>
        <Button type="submit" size="lg" disabled={pending} className="w-full">
          Text me a code
        </Button>
      </form>
    );
  }

  return (
    <form onSubmit={verifyCode} className="max-w-sm space-y-4">
      <p className="text-sm text-muted-foreground">Enter the 6-digit code sent to {phone}.</p>
      <Field
        label="Code"
        name="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="\d{6}"
        maxLength={6}
        placeholder="123456"
        required
      />
      <FormError>{error}</FormError>
      <Button type="submit" size="lg" disabled={pending} className="w-full">
        Verify number
      </Button>
      <Button type="button" variant="link" onClick={() => setCodeSent(false)} className="w-full">
        Use a different number
      </Button>
    </form>
  );
}
