import Link from "next/link";
import { EmailAuthForm } from "../email-auth-form";
import { GoogleButton } from "../google-button";

const technologies = ["Deepgram", "Cartesia", "Twilio", "E2B"];

export function Hero({ googleEnabled }: { googleEnabled: boolean }) {
  return (
    <section className="px-6 pt-20 pb-16 lg:pt-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <div className="motion-safe:animate-rise space-y-7">
          <h1 className="text-balance text-5xl leading-[1.15] font-medium tracking-tight sm:text-6xl">
            Voice AI That <span className="block text-primary">Remembers You</span>
          </h1>
          <p className="max-w-md text-lg text-muted-foreground">
            Voxora is a real-time voice AI platform for browser and phone. Speak naturally,
            interrupt at any time and pick up where you left off.
          </p>
        </div>
        <div className="motion-safe:animate-rise">
          <div className="surface-glass space-y-5 rounded-3xl border border-white p-6 shadow-xl shadow-deep/10 sm:p-10">
            <h2 className="text-lg font-medium text-primary">Start your first conversation</h2>
            {googleEnabled && (
              <>
                <GoogleButton />
                <p className="text-center text-sm text-muted-foreground">or use your email</p>
              </>
            )}
            <EmailAuthForm mode="signup" />
            <p className="text-center text-sm text-muted-foreground">
              Prefer your phone?{" "}
              <Link href="/signup" className="font-medium text-primary hover:underline">
                See all sign-up options
              </Link>
            </p>
          </div>
        </div>
      </div>
      <div className="mt-20 space-y-8 text-center">
        <p className="text-sm text-muted-foreground">Built with</p>
        <ul className="flex flex-wrap items-center justify-center gap-x-14 gap-y-5 text-xl font-semibold tracking-tight text-deep/55">
          {technologies.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
