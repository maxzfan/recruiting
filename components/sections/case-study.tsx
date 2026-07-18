import { Check } from "lucide-react";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { caseStudy } from "@/lib/content";

export function CaseStudy() {
  return (
    <section
      id="case-study"
      className="scroll-mt-16 bg-pitch text-pitch-foreground"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-16 px-6 py-24 sm:py-28 lg:grid-cols-2">
        <div>
          <Reveal>
            <SectionHeading
              dark
              eyebrow="Case study"
              title="The Johnsons find Emma's path."
              lede="Emma Johnson is a sophomore center back with college aspirations — and a family unsure where she fits or how to navigate recruiting. RecruitIQ gives them:"
            />
          </Reveal>
          <Reveal delay={120}>
            <ul className="mt-10 space-y-4">
              {caseStudy.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" />
                  <span className="text-pitch-foreground/85">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-md font-heading text-2xl leading-snug">
              Less money on hope. More on{" "}
              <span className="text-accent">
                high-probability opportunities.
              </span>
            </p>
          </Reveal>
        </div>
        <Reveal delay={200} className="lg:pl-8">
          <Card className="gap-0 divide-y py-0 shadow-2xl">
            <div className="flex items-center justify-between p-5">
              <p className="font-medium">Emma&apos;s first 90 days</p>
              <Badge className="bg-accent text-accent-foreground">
                Live plan
              </Badge>
            </div>
            <ul className="divide-y">
              {caseStudy.plan.map((step) => (
                <li
                  key={step.action}
                  className="flex items-baseline gap-4 px-5 py-4"
                >
                  <span className="w-16 shrink-0 font-mono text-xs text-muted-foreground">
                    {step.when}
                  </span>
                  <span>{step.action}</span>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between p-5">
              <span className="text-muted-foreground">
                Wasted spend avoided
              </span>
              <span className="font-mono font-semibold text-primary">
                $700+
              </span>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
