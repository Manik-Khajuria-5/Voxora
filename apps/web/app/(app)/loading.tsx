import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex justify-center py-32 text-primary">
      <Loader2 className="size-8 animate-spin" aria-label="Loading" />
    </main>
  );
}
