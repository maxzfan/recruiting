import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";

import { DashboardPreview } from "@/components/dashboard-preview";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-pitch text-pitch-foreground"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-30%] size-[52rem] -translate-x-1/2 rounded-full border border-white/5" />
        <div className="absolute left-1/2 top-[-18%] size-[34rem] -translate-x-1/2 rounded-full border border-white/5" />
        <div className="absolute right-[-12%] top-[10%] size-[30rem] rounded-full bg-accent/10 blur-3xl" />
      </div>
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-6 py-24 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:py-32">
        <div>
          <p className="animate-rise text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            For college-bound athletes &amp; their families
          </p>
          <h1 className="animate-rise mt-6 font-heading text-5xl leading-[1.05] text-balance [--rise-delay:120ms] sm:text-6xl lg:text-7xl">
            Recruiting without the guesswork.
          </h1>
          <p className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-pitch-foreground/75 [--rise-delay:240ms]">
            RecruitIQ is the decision engine for youth sports recruiting — what
            to do, where to focus, and how to spend, in one plan built around
            your player.
          </p>
          <div className="animate-rise mt-10 flex flex-wrap items-center gap-4 [--rise-delay:360ms]">
            <Button
              asChild
              className="h-11 bg-accent px-6 text-base text-accent-foreground hover:bg-accent/85"
            >
              <Link href="/portal">
                Get early access
                <ArrowRight className="transition-transform group-hover/button:translate-x-0.5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="h-11 px-5 text-base text-pitch-foreground/80 hover:bg-white/10 hover:text-pitch-foreground"
            >
              <Link href="#case-study">
                See Emma&apos;s plan
                <ArrowDown className="transition-transform group-hover/button:translate-y-0.5" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="animate-rise [--rise-delay:300ms] lg:rotate-1">
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
