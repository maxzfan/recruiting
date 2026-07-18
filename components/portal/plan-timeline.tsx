import { CircleCheck, CircleDot } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { timeline } from "@/lib/portal";

export function PlanTimeline() {
  return (
    <Card className="gap-0 divide-y py-0">
      <CardHeader className="flex items-center justify-between py-4">
        <h2 className="font-heading text-base leading-snug font-medium">
          Season timeline
        </h2>
        <Badge variant="secondary">First 90 days</Badge>
      </CardHeader>
      <ul className="divide-y">
        {timeline.map((step) => (
          <li
            key={step.action}
            className="flex items-baseline gap-4 px-4 py-4"
          >
            <span className="w-16 shrink-0 font-mono text-xs text-muted-foreground">
              {step.when}
            </span>
            {step.status === "done" ? (
              <CircleCheck
                aria-hidden
                className="size-4 shrink-0 self-center text-primary"
              />
            ) : step.status === "current" ? (
              <CircleDot
                aria-hidden
                className="size-4 shrink-0 self-center text-primary"
              />
            ) : (
              <span
                aria-hidden
                className="size-4 shrink-0 self-center rounded-full border border-border"
              />
            )}
            <span
              className={
                step.status === "upcoming" ? "text-muted-foreground" : ""
              }
            >
              {step.action}
            </span>
            {step.status === "current" && (
              <Badge className="ml-auto shrink-0 bg-accent text-accent-foreground">
                Now
              </Badge>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
