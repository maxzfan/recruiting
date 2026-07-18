import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Wordmark } from "@/components/wordmark";
import { overview, player } from "@/lib/portal";

export function PortalHeader() {
  const budgetPct = Math.round((overview.budgetSpent / overview.budgetTotal) * 100);

  return (
    <header className="bg-pitch text-pitch-foreground">
      <div className="bg-accent text-accent-foreground">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-2 text-xs font-medium">
          <p>
            You&apos;re previewing a sample RecruitIQ plan — every number below is
            demo data.
          </p>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1 underline-offset-4 hover:underline"
          >
            <ArrowLeft aria-hidden className="size-3" />
            Back to site
          </Link>
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl px-6 pt-6 pb-10">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="RecruitIQ home">
            <Wordmark />
          </Link>
          <Badge className="bg-white/10 text-pitch-foreground">
            Portal preview
          </Badge>
        </div>
        <div className="animate-rise mt-10 flex flex-wrap items-center gap-4">
          <Avatar size="lg">
            <AvatarFallback className="bg-accent text-accent-foreground font-medium">
              {player.initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="font-heading text-3xl leading-tight sm:text-4xl">
              {player.name}
            </h1>
            <p className="mt-1 text-sm text-pitch-foreground/70">
              {player.position} · {player.classYear}
            </p>
          </div>
          <Badge className="ml-auto bg-accent text-accent-foreground">
            {player.status}
          </Badge>
        </div>
        <dl className="animate-rise mt-10 grid gap-4 [--rise-delay:150ms] sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-pitch-foreground/60">
              {player.season}
            </dt>
            <dd className="mt-2 font-mono text-2xl">
              {overview.planProgress}%
            </dd>
            <Progress
              value={overview.planProgress}
              className="mt-3 bg-white/10 **:data-[slot=progress-indicator]:bg-accent"
            />
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-pitch-foreground/60">
              Target programs
            </dt>
            <dd className="mt-2 font-mono text-2xl">
              {overview.targetPrograms}
            </dd>
            <p className="mt-3 text-xs text-pitch-foreground/60">
              {overview.positionNote}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-pitch-foreground/60">
              Coach replies
            </dt>
            <dd className="mt-2 font-mono text-2xl">
              {overview.coachReplies}
              <span className="text-base text-pitch-foreground/60">
                {" "}
                of {overview.coachesContacted}
              </span>
            </dd>
            <p className="mt-3 text-xs text-pitch-foreground/60">
              first outreach wave
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-pitch-foreground/60">
              Season budget
            </dt>
            <dd className="mt-2 font-mono text-2xl">
              ${overview.budgetSpent.toLocaleString()}
              <span className="text-base text-pitch-foreground/60">
                {" "}
                of ${overview.budgetTotal.toLocaleString()}
              </span>
            </dd>
            <Progress
              value={budgetPct}
              className="mt-3 bg-white/10 **:data-[slot=progress-indicator]:bg-accent"
            />
          </div>
        </dl>
      </div>
    </header>
  );
}
