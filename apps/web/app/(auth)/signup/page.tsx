import Link from "next/link";
import { AuthCard } from "@/components/auth-card";
import { AuthOptions } from "@/components/auth-options";
import { isGoogleEnabled } from "@/lib/auth";

export default function SignupPage() {
  return (
    <AuthCard title="Create your account" subtitle="Your conversations will be saved here.">
      <AuthOptions mode="signup" googleEnabled={isGoogleEnabled} />
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary underline-offset-4 hover:underline">
          Sign in
        </Link>
      </p>
    </AuthCard>
  );
}
