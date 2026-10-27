import type { ReactNode } from "react";

export function AppPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">{title}</h1>
      {children}
    </main>
  );
}
