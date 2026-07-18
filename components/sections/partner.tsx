import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/content";

export function Partner() {
  return (
    <section
      id="partners"
      className="scroll-mt-16 bg-pitch text-pitch-foreground"
    >
      <div className="mx-auto w-full max-w-4xl px-6 py-24 text-center sm:py-32">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Partnership opportunity
          </p>
          <h2 className="mt-4 font-heading text-4xl text-balance sm:text-5xl">
            Help build the leading recruiting decision platform.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pitch-foreground/75">
            We&apos;re seeking partners for data, distribution, and early
            adoption — starting with soccer, expanding across sports.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button
              asChild
              className="h-11 bg-accent px-6 text-base text-accent-foreground hover:bg-accent/85"
            >
              <Link href={`mailto:${site.email}?subject=RecruitIQ partnership`}>
                Partner with us
                <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="h-11 px-5 text-base text-pitch-foreground/80 hover:bg-white/10 hover:text-pitch-foreground"
            >
              <Link href="/portal">Get early access</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
