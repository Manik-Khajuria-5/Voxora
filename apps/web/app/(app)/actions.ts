"use server";

import { eq, schema } from "@voice-agent/db";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { getSession } from "@/lib/session";

export async function signOut() {
  const current = await getSession();
  if (current) {
    await db.delete(schema.session).where(eq(schema.session.token, current.session.token));
  }
  const jar = await cookies();
  const { authCookies } = await auth.$context;
  for (const cookie of [
    authCookies.sessionToken,
    authCookies.sessionData,
    authCookies.dontRememberToken,
  ]) {
    jar.set(cookie.name, "", { path: "/", secure: cookie.attributes.secure, maxAge: 0 });
  }
  redirect("/");
}
