import { CircleCheck, Clock } from "lucide-react";

import { Card, CardHeader } from "@/components/ui/card";
import { weekTasks } from "@/lib/portal";

export function WeekTasks() {
  const open = weekTasks.filter((task) => !task.done).length;

  return (
    <Card className="gap-0 divide-y py-0">
      <CardHeader className="flex items-center justify-between py-4">
        <h2 className="font-heading text-base leading-snug font-medium">
          This week
        </h2>
        <span className="text-xs text-muted-foreground">{open} open</span>
      </CardHeader>
      <ul className="divide-y">
        {weekTasks.map((task) => (
          <li key={task.text} className="flex items-start gap-2.5 px-4 py-3.5">
            {task.done ? (
              <CircleCheck
                aria-hidden
                className="mt-0.5 size-4 shrink-0 text-primary"
              />
            ) : (
              <Clock
                aria-hidden
                className="mt-0.5 size-4 shrink-0 text-muted-foreground"
              />
            )}
            <span className={task.done ? "text-muted-foreground line-through" : ""}>
              {task.text}
            </span>
            {task.due && (
              <span className="ml-auto shrink-0 font-mono text-xs text-muted-foreground">
                {task.due}
              </span>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
