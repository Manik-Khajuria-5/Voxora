import Link from "next/link";
import { Brand } from "../brand";
import { PillBar } from "../pill-bar";
import { Button } from "../ui/button";
import { HeaderSignup } from "./header-signup";

const links = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#uses", label: "Uses" },
  { href: "#privacy", label: "Privacy" },
];

export function SiteHeader() {
  return (
    <PillBar>
      <div className="flex flex-1">
        <Brand />
      </div>
      <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="hover:text-primary">
            {link.label}
          </a>
        ))}
      </nav>
      <div className="flex min-h-11 flex-1 items-center justify-end gap-1">
        <Button asChild variant="ghost" size="lg" className="px-4">
          <Link href="/login">Sign in</Link>
        </Button>
        <HeaderSignup />
      </div>
    </PillBar>
  );
}
