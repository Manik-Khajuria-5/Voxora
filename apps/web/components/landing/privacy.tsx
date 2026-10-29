import { ArrowUpRight, KeyRound, ShieldCheck, Trash2, UserCheck } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const promises = [
  {
    icon: KeyRound,
    title: "Single-use tickets",
    detail: "Each connection needs its own signed pass",
  },
  {
    icon: UserCheck,
    title: "Verified callers",
    detail: "Only your verified number reaches your history",
  },
  {
    icon: ShieldCheck,
    title: "Isolated sandboxes",
    detail: "In the cloud, each call runs in its own sandbox",
  },
  {
    icon: Trash2,
    title: "Easy to forget",
    detail: "Delete one memory, or all of them, at any time",
  },
];

export function Privacy() {
  return (
    <section id="privacy" className="scroll-mt-20 px-6 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          lead="Private by"
          accent="Design"
          className="text-left sm:text-left lg:max-w-xs"
        />
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {promises.map(({ icon: Icon, title, detail }) => (
            <li key={title} className="flex gap-4">
              <Icon className="mt-0.5 size-6 shrink-0 text-primary" strokeWidth={1.5} aria-hidden />
              <div className="space-y-1">
                <h3 className="font-medium">{title}</h3>
                <p className="text-sm text-muted-foreground">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ClosingCall() {
  return (
    <section className="px-6 pt-8 pb-24">
      <Reveal className="surface-call mx-auto flex max-w-6xl flex-col items-center gap-8 rounded-3xl px-6 py-16 text-center text-white">
        <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-5xl">
          Ready to say hello?
        </h2>
        <Button asChild size="lg" className="bg-white text-deep hover:bg-white/90">
          <Link href="/signup">
            Create an account <ArrowUpRight aria-hidden />
          </Link>
        </Button>
      </Reveal>
    </section>
  );
}
