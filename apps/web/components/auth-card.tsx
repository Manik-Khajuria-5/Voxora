import type { ReactNode } from "react";
import { Brand } from "./brand";

export function AuthCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="surface-mist flex min-h-dvh flex-col items-center justify-center gap-8 px-4 py-12">
      <Brand />
      <div className="surface-glass w-full max-w-md space-y-6 rounded-3xl border border-white p-6 shadow-xl shadow-deep/10 sm:p-8">
        <div className="space-y-1 text-center">
          <h1 className="text-3xl font-medium tracking-tight">{title}</h1>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {children}
      </div>
    </main>
  );
}
