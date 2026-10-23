"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Field, FormError } from "./field";
import { Button } from "./ui/button";

export function PhoneAuthForm() {
  const router = useRouter();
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
    const result = await authClient.phoneNumber.verify({ phoneNumber: phone, code });
    setPending(false);
    if (result.error) {
      setError(result.error.message ?? "Invalid code");
      return;
    }
    router.push("/");
    router.refresh();
  }

  if (!codeSent) {
    return (
      <form onSubmit={sendCode} className="space-y-4">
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
    <form onSubmit={verifyCode} className="space-y-4">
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
        Verify and continue
      </Button>
      <Button type="button" variant="link" onClick={() => setCodeSent(false)} className="w-full">
        Use a different number
      </Button>
    </form>
  );
}
