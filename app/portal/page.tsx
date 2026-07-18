import type { Metadata } from "next";

import { BudgetPanel } from "@/components/portal/budget-panel";
import { CampIntel } from "@/components/portal/camp-intel";
import { OutreachTracker } from "@/components/portal/outreach-tracker";
import { PlanTimeline } from "@/components/portal/plan-timeline";
import { PortalHeader } from "@/components/portal/portal-header";
import { TargetSchools } from "@/components/portal/target-schools";
import { WeekTasks } from "@/components/portal/week-tasks";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Emma's plan — RecruitIQ portal preview",
  description:
    "A sample RecruitIQ plan: Emma Johnson's recruiting timeline, target schools, camp intelligence, outreach, and season budget in one portal.",
};

export default function PortalPage() {
  return (
    <>
      <PortalHeader />
      <main className="flex-1 bg-background">
        <div className="mx-auto grid w-full max-w-6xl items-start gap-6 px-6 py-10 lg:grid-cols-[1.55fr_1fr]">
          <div className="grid gap-6">
            <Reveal>
              <PlanTimeline />
            </Reveal>
            <Reveal delay={100}>
              <TargetSchools />
            </Reveal>
            <Reveal delay={150}>
              <OutreachTracker />
            </Reveal>
          </div>
          <div className="grid gap-6">
            <Reveal delay={80}>
              <WeekTasks />
            </Reveal>
            <Reveal delay={160}>
              <CampIntel />
            </Reveal>
            <Reveal delay={240}>
              <BudgetPanel />
            </Reveal>
          </div>
        </div>
      </main>
      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-6 py-6 text-xs text-muted-foreground">
          <p>Sample data for demonstration only.</p>
          <p>{site.legal}</p>
        </div>
      </footer>
    </>
  );
}
