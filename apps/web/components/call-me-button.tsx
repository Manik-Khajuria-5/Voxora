"use client";

import { Phone } from "lucide-react";
import { useState } from "react";
import { FormError } from "./field";
import { Button } from "./ui/button";

const failureMessage: Record<string, string> = {
  phone_not_verified: "Verify your phone number in settings first.",
  agent_unavailable: "The assistant is not available right now.",
  call_failed: "We could not place the call. Check the number in settings.",
};

export function CallMeButton({ phoneNumber }: { phoneNumber: string }) {
  const [state, setState] = useState<"idle" | "calling" | "placed">("idle");
  const [error, setError] = useState<string | null>(null);

  async function callMe() {
    setState("calling");
    setError(null);
    const response = await fetch("/api/calls/outbound", { method: "POST" });
    if (response.ok) {
      setState("placed");
      return;
    }
    const body = (await response.json().catch(() => ({}))) as { error?: string };
    setError(failureMessage[body.error ?? ""] ?? "Something went wrong.");
    setState("idle");
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <Button type="button" variant="outline" onClick={callMe} disabled={state === "calling"}>
        <Phone aria-hidden />
        {state === "calling" ? "Calling…" : `Call me at ${phoneNumber}`}
      </Button>
      {state === "placed" && (
        <p className="text-sm text-muted-foreground">Your phone should ring now.</p>
      )}
      <FormError>{error}</FormError>
    </div>
  );
}
