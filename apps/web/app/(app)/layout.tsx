import type { ReactNode } from "react";
import { AppNav } from "@/components/app-nav";
import { Brand } from "@/components/brand";
import { PillBar } from "@/components/pill-bar";
import { SessionKeeper } from "@/components/session-keeper";
import { SignOutButton } from "@/components/sign-out-button";
import { requireSession } from "@/lib/session";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const { user } = await requireSession();
  return (
    <div className="surface-mist min-h-dvh pt-3">
      <SessionKeeper />
      <PillBar>
        <Brand href="/talk" compact />
        <AppNav />
        <div className="flex items-center gap-3">
          <span className="hidden max-w-48 truncate text-sm text-muted-foreground lg:inline">
            {user.email}
          </span>
          <SignOutButton />
        </div>
      </PillBar>
      {children}
    </div>
  );
}
