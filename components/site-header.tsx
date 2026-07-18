import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/wordmark";
import { site } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-pitch/90 text-pitch-foreground backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link href="#top" aria-label={`${site.name} home`}>
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-pitch-foreground/70 transition-colors hover:text-pitch-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button
          asChild
          className="bg-accent text-accent-foreground hover:bg-accent/85"
        >
          <Link href="/portal">Get early access</Link>
        </Button>
      </div>
    </header>
  );
}
