import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Brand } from "../brand";
import { PillBar } from "../pill-bar";
import { Button } from "../ui/button";

const links = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#uses", label: "Uses" },
  { href: "#privacy", label: "Privacy" },
];

export function SiteHeader() {
  return (
    <PillBar>
      <Brand />
      <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="hover:text-primary">
            {link.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-1">
        <Button asChild variant="ghost" size="lg" className="px-4">
          <Link href="/login">Sign in</Link>
        </Button>
        <Button asChild size="lg" className="hidden sm:inline-flex">
          <Link href="/signup">
            Get started <ArrowUpRight aria-hidden />
          </Link>
        </Button>
      </div>
    </PillBar>
  );
}
