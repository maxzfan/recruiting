import { Card, CardHeader } from "@/components/ui/card";
import { outreach } from "@/lib/portal";

export function OutreachTracker() {
  return (
    <Card className="gap-0 divide-y py-0">
      <CardHeader className="flex items-center justify-between py-4">
        <h2 className="font-heading text-base leading-snug font-medium">
          Coach outreach
        </h2>
        <span className="text-xs text-muted-foreground">
          Templates ready for every follow-up
        </span>
      </CardHeader>
      <ul className="divide-y">
        {outreach.map((thread) => (
          <li
            key={thread.coach}
            className="grid gap-1 px-4 py-3.5 transition-colors hover:bg-muted/60 sm:grid-cols-2 sm:gap-x-6"
          >
            <div>
              <p className="font-medium">
                {thread.coach}
                <span className="font-normal text-muted-foreground">
                  {" "}
                  · {thread.school}
                </span>
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {thread.update}
              </p>
            </div>
            <div className="flex items-baseline justify-between gap-3 sm:justify-end">
              <span className="text-xs">
                Next: <span className="text-muted-foreground">{thread.next}</span>
              </span>
              <span className="shrink-0 font-mono text-xs text-muted-foreground">
                {thread.due}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
