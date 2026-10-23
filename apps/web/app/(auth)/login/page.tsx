import Link from "next/link";
import { AuthCard } from "@/components/auth-card";
import { AuthOptions } from "@/components/auth-options";
import { isGoogleEnabled } from "@/lib/auth";

export default function LoginPage() {
  return (
    <AuthCard title="Welcome back" subtitle="Sign in to talk to your assistant.">
      <AuthOptions mode="login" googleEnabled={isGoogleEnabled} />
      <p className="text-center text-sm text-muted-foreground">
        New here?{" "}
        <Link
          href="/signup"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          Create an account
        </Link>
      </p>
    </AuthCard>
  );
}
