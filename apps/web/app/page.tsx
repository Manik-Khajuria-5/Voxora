import { redirect } from "next/navigation";
import { FactBand } from "@/components/landing/fact-band";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { ClosingCall, Privacy } from "@/components/landing/privacy";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { Steps } from "@/components/landing/steps";
import { UseCases } from "@/components/landing/use-cases";
import { dailyMinuteLimit } from "@/lib/limits";
import { getSession } from "@/lib/session";

export default async function LandingPage() {
  if (await getSession()) redirect("/talk");
  return (
    <>
      <div className="relative isolate pt-3">
        <div aria-hidden className="surface-mist absolute inset-x-0 top-0 -z-10 h-[75rem]" />
        <SiteHeader />
        <main>
          <Hero />
          <FactBand dailyMinutes={dailyMinuteLimit()} />
          <Features />
          <Steps />
          <UseCases />
          <Privacy />
          <ClosingCall />
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
