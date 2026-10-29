import Link from "next/link";
import { Brand } from "../brand";

const groups = [
  {
    title: "Product",
    links: [
      { href: "#features", label: "Features" },
      { href: "#how-it-works", label: "How it works" },
      { href: "#uses", label: "Uses" },
      { href: "#privacy", label: "Privacy" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/login", label: "Sign in" },
      { href: "/signup", label: "Create an account" },
      { href: "/forgot-password", label: "Reset password" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="rounded-t-[2rem] bg-muted px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-10 sm:flex-row">
        <div className="max-w-60 space-y-4">
          <Brand />
          <p className="text-sm text-muted-foreground">
            Real-time voice AI that remembers you, in the browser or over the phone.
          </p>
        </div>
        <div className="flex gap-16 sm:gap-24">
          {groups.map((group) => (
            <div key={group.title} className="space-y-4">
              <p className="text-sm text-muted-foreground">{group.title}</p>
              <ul className="space-y-3 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
