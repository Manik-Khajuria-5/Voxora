import { Brain, LogIn, Mic } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const steps = [
  { icon: LogIn, title: "Sign in", detail: "Use your email address or phone number" },
  { icon: Mic, title: "Start talking", detail: "Press the button, or call from your phone" },
  { icon: Brain, title: "Pick up later", detail: "Come back any time and it knows the context" },
];

export function Steps() {
  return (
    <section id="how-it-works" className="scroll-mt-20 px-6 py-20">
      <div className="mx-auto max-w-5xl space-y-16">
        <SectionHeading lead="Talking in" accent="Three Steps" />
        <ol className="relative grid gap-12 sm:grid-cols-3">
          <span
            aria-hidden
            className="absolute top-8 right-[16.6%] left-[16.6%] hidden h-px bg-primary sm:block"
          />
          {steps.map(({ icon: Icon, title, detail }, index) => (
            <li key={title}>
              <Reveal delay={index * 0.1} className="flex flex-col items-center text-center">
                <span className="relative flex size-16 items-center justify-center rounded-full bg-primary text-white">
                  <Icon className="size-6" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="mt-6 text-lg font-medium">{title}</h3>
                <p className="mt-2 max-w-60 text-sm text-muted-foreground">{detail}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
