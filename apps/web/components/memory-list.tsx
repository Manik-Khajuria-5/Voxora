import { deleteAllMemories, deleteMemory } from "@/app/(app)/settings/actions";
import { formatDate } from "@/lib/format";
import { Button } from "./ui/button";

type Memory = { id: string; fact: string; updatedAt: Date };

export function MemoryList({ memories }: { memories: Memory[] }) {
  if (memories.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Nothing yet. Facts you share in conversations will show up here.
      </p>
    );
  }
  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col divide-y rounded-2xl border">
        {memories.map((memory) => (
          <li key={memory.id} className="flex items-start justify-between gap-4 px-4 py-3">
            <div className="space-y-1">
              <p className="text-sm">{memory.fact}</p>
              <p className="text-xs text-muted-foreground">{formatDate(memory.updatedAt)}</p>
            </div>
            <form action={deleteMemory}>
              <input type="hidden" name="id" value={memory.id} />
              <Button type="submit" variant="ghost" size="sm">
                Delete
              </Button>
            </form>
          </li>
        ))}
      </ul>
      <form action={deleteAllMemories}>
        <Button type="submit" variant="destructive">
          Forget everything
        </Button>
      </form>
    </div>
  );
}
