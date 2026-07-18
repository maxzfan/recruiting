import { CircleCheck, Clock } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const schools = [
  { name: "Westfield University", division: "D1", need: "High need · CB" },
  { name: "Carleton State", division: "D2", need: "Medium need · CB" },
  { name: "Bryn Hollow College", division: "D3", need: "High need · CB" },
];

const actions = [
  { icon: CircleCheck, text: "Film cut sent to Westfield staff", done: true },
  { icon: Clock, text: "Register: Coastal ID Camp — verified worth it", done: false },
];

export function DashboardPreview() {
  return (
    <Card className="gap-0 divide-y py-0 shadow-2xl">
      <div className="flex items-center gap-3 p-5">
        <Avatar>
          <AvatarFallback className="bg-primary text-primary-foreground">
            EJ
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium">Emma Johnson</p>
          <p className="text-xs text-muted-foreground">
            Center back · Class of 2028
          </p>
        </div>
        <Badge className="ml-auto bg-accent text-accent-foreground">
          On track
        </Badge>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold uppercase tracking-wider text-muted-foreground">
            Sophomore plan
          </span>
          <span className="font-mono">62% complete</span>
        </div>
        <Progress value={62} className="mt-3" />
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Target schools
        </p>
        <ul className="mt-3 space-y-2.5">
          {schools.map((school) => (
            <li key={school.name} className="flex items-center gap-2">
              <span className="font-medium">{school.name}</span>
              <Badge variant="outline">{school.division}</Badge>
              <span className="ml-auto text-xs text-muted-foreground">
                {school.need}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          This week
        </p>
        <ul className="mt-3 space-y-2.5">
          {actions.map((action) => (
            <li key={action.text} className="flex items-start gap-2.5">
              <action.icon
                aria-hidden
                className={`mt-0.5 size-4 shrink-0 ${action.done ? "text-primary" : "text-muted-foreground"}`}
              />
              <span>{action.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold uppercase tracking-wider text-muted-foreground">
            Season budget
          </span>
          <span className="font-mono">$1,840 of $3,000</span>
        </div>
        <Progress value={61} className="mt-3" />
      </div>
    </Card>
  );
}
