"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { Button } from "./ui/button";

export function GoogleButton() {
  const [pending, setPending] = useState(false);

  async function signInWithGoogle() {
    setPending(true);
    await authClient.signIn.social({ provider: "google", callbackURL: "/" });
    setPending(false);
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      onClick={signInWithGoogle}
      disabled={pending}
      className="w-full"
    >
      Continue with Google
    </Button>
  );
}
