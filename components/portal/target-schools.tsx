import { MailCheck, MailOpen, Minus, Send } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { overview, schools, type OutreachStatus, type SchoolFit } from "@/lib/portal";

const fitVariant: Record<SchoolFit, "default" | "secondary" | "outline"> = {
  Strong: "default",
  Match: "secondary",
  Stretch: "outline",
  Watch: "outline",
};

const statusIcon: Record<OutreachStatus, typeof Send> = {
  Replied: MailCheck,
  Opened: MailOpen,
  "Film sent": Send,
  "Not contacted": Minus,
};

export function TargetSchools() {
  return (
    <Card className="gap-0 divide-y py-0">
      <CardHeader className="flex items-center justify-between py-4">
        <h2 className="font-heading text-base leading-snug font-medium">
          Target schools
        </h2>
        <span className="text-xs text-muted-foreground">
          Top matches · sorted by fit
        </span>
      </CardHeader>
      <ul className="divide-y">
        {schools.map((school) => {
          const StatusIcon = statusIcon[school.status];
          return (
            <li
              key={school.name}
              className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3.5 transition-colors hover:bg-muted/60 sm:grid-cols-[1.4fr_auto_1fr] sm:gap-x-6"
            >
              <span className="flex items-center gap-2 font-medium">
                {school.name}
                <Badge variant="outline">{school.division}</Badge>
              </span>
              <Badge variant={fitVariant[school.fit]}>{school.fit} fit</Badge>
              <span className="col-span-2 flex items-center justify-between gap-2 text-xs text-muted-foreground sm:col-span-1">
                {school.need}
                <span className="flex items-center gap-1.5">
                  <StatusIcon
                    aria-hidden
                    className={`size-3.5 ${school.status === "Replied" ? "text-primary" : ""}`}
                  />
                  {school.status}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      <CardFooter className="justify-between text-xs text-muted-foreground">
        <span>
          {overview.targetPrograms - schools.length} more programs tracked
        </span>
        <span>Rosters refreshed weekly</span>
      </CardFooter>
    </Card>
  );
}
