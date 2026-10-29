import Link from "next/link";
import { AuthCard } from "@/components/auth-card";
import { AuthOptions } from "@/components/auth-options";
import { FormError } from "@/components/field";
import { isGoogleEnabled } from "@/lib/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <AuthCard title="Welcome back" subtitle="Sign in to talk to your assistant.">
      <FormError>{error ? "Google sign-in did not finish. Please try again." : null}</FormError>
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
