import { EmailAuthForm } from "./email-auth-form";
import { GoogleButton } from "./google-button";
import { PhoneAuthForm } from "./phone-auth-form";
import { PillTabsList, PillTabsTrigger } from "./ui/pill-tabs";
import { Tabs, TabsContent } from "./ui/tabs";

export function AuthOptions({
  mode,
  googleEnabled,
}: {
  mode: "login" | "signup";
  googleEnabled: boolean;
}) {
  return (
    <div className="space-y-5">
      {googleEnabled && (
        <>
          <GoogleButton />
          <div className="text-center text-xs uppercase text-muted-foreground">or</div>
        </>
      )}
      <Tabs defaultValue="email" className="gap-5">
        <PillTabsList>
          <PillTabsTrigger value="email">Email</PillTabsTrigger>
          <PillTabsTrigger value="phone">Phone</PillTabsTrigger>
        </PillTabsList>
        <TabsContent value="email">
          <EmailAuthForm mode={mode} />
        </TabsContent>
        <TabsContent value="phone">
          <PhoneAuthForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
