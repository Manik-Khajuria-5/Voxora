import { redirect } from "next/navigation";
import { FactBand } from "@/components/landing/fact-band";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { ClosingCall, Privacy } from "@/components/landing/privacy";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { Steps } from "@/components/landing/steps";
import { UseCases } from "@/components/landing/use-cases";
import { isGoogleEnabled } from "@/lib/auth";
import { dailyMinuteLimit } from "@/lib/limits";
import { getSession } from "@/lib/session";

export default async function LandingPage() {
  if (await getSession()) redirect("/talk");
  return (
    <>
      <div className="surface-mist pt-3">
        <SiteHeader />
        <main>
          <Hero googleEnabled={isGoogleEnabled} />
          <FactBand dailyMinutes={dailyMinuteLimit()} />
          <Features />
          <div className="bg-white">
            <Steps />
            <UseCases />
            <Privacy />
            <ClosingCall />
          </div>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
