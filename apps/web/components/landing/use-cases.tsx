"use client";

import {
  BookOpen,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Footprints,
  Languages,
  Lightbulb,
  MessagesSquare,
} from "lucide-react";
import { useRef } from "react";
import { Button } from "../ui/button";
import { SectionHeading } from "./section-heading";

const uses = [
  { icon: Lightbulb, title: "Think out loud", detail: "Talk an idea through until it makes sense" },
  {
    icon: MessagesSquare,
    title: "Rehearse",
    detail: "Practise an interview or a hard conversation",
  },
  { icon: BookOpen, title: "Learn", detail: "Ask follow-up questions until a topic clicks" },
  {
    icon: CalendarCheck,
    title: "Plan your day",
    detail: "Sort out priorities before you sit down",
  },
  { icon: Footprints, title: "Go hands-free", detail: "Call it while you walk, cook or commute" },
  { icon: Languages, title: "Practise speaking", detail: "Get comfortable saying things aloud" },
];

export function UseCases() {
  const list = useRef<HTMLUListElement>(null);

  function scroll(direction: 1 | -1) {
    list.current?.scrollBy({ left: direction * 320, behavior: "smooth" });
  }

  return (
    <section id="uses" className="scroll-mt-20 px-6 py-20">
      <div className="mx-auto max-w-6xl space-y-10">
        <SectionHeading lead="Useful in" accent="Everyday Moments" />
        <ul
          ref={list}
          className="flex snap-x gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {uses.map(({ icon: Icon, title, detail }) => (
            <li
              key={title}
              className="w-72 shrink-0 snap-start overflow-hidden rounded-2xl border bg-white sm:w-80"
            >
              <div className="surface-glass flex h-40 items-center justify-center text-primary">
                <Icon className="size-14" strokeWidth={1.1} aria-hidden />
              </div>
              <div className="space-y-2 p-6">
                <h3 className="text-lg font-medium">{title}</h3>
                <p className="text-sm text-muted-foreground">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="flex gap-3">
          <Button variant="outline" size="icon-lg" aria-label="Previous" onClick={() => scroll(-1)}>
            <ChevronLeft aria-hidden />
          </Button>
          <Button
            size="icon-lg"
            aria-label="Next"
            onClick={() => scroll(1)}
            className="bg-navy hover:bg-navy/85"
          >
            <ChevronRight aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  );
}
