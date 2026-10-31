import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { CallStage } from "./call-stage";

const technologies = ["Deepgram", "Cartesia", "Twilio", "E2B"];

export function Hero() {
  return (
    <section className="px-4 pt-16 pb-16 text-center sm:px-6 lg:pt-20">
      <div className="motion-safe:animate-rise mx-auto flex max-w-4xl flex-col items-center">
        <h1 className="text-balance text-5xl leading-[1.1] font-medium tracking-tight sm:text-6xl lg:text-7xl">
          Voice AI That <span className="block text-primary">Remembers You</span>
        </h1>
        <p className="mt-6 max-w-xl text-balance text-lg text-muted-foreground">
          Speak naturally, interrupt at any time and pick up where you left off, in your browser or
          over the phone.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link id="hero-signup" href="/signup">
            Get started <ArrowUpRight aria-hidden />
          </Link>
        </Button>
      </div>
      <div className="motion-safe:animate-rise mx-auto mt-14 max-w-6xl">
        <CallStage />
      </div>
      <div className="mt-16 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
        <p className="text-sm text-muted-foreground max-sm:w-full">Built with</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xl font-semibold tracking-tight text-deep/65">
          {technologies.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
