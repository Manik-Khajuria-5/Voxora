import { redirect } from "next/navigation";
import { FactBand } from "@/components/landing/fact-band";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { dailyMinuteLimit } from "@/lib/limits";
import { getSession } from "@/lib/session";

export default async function LandingPage() {
  if (await getSession()) redirect("/talk");
  return (
    <>
      <div className="surface-mist pt-3 text-foreground">
        <SiteHeader />
        <main>
          <Hero />
          <FactBand dailyMinutes={dailyMinuteLimit()} />
          <Features />
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
