import { PiggyBank } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { camps, campSavings } from "@/lib/portal";

export function CampIntel() {
  return (
    <Card className="gap-0 divide-y py-0">
      <CardHeader className="flex items-center justify-between py-4">
        <h2 className="font-heading text-base leading-snug font-medium">
          Camp intelligence
        </h2>
        <span className="text-xs text-muted-foreground">This season</span>
      </CardHeader>
      <ul className="divide-y">
        {camps.map((camp) => (
          <li key={camp.name} className="px-4 py-3.5">
            <div className="flex items-center gap-2">
              <span className="font-medium">{camp.name}</span>
              <span className="ml-auto font-mono text-xs text-muted-foreground">
                ${camp.price}
              </span>
              {camp.verdict === "Worth it" ? (
                <Badge className="bg-accent text-accent-foreground">
                  Worth it
                </Badge>
              ) : (
                <Badge variant="destructive">Skip</Badge>
              )}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{camp.reason}</p>
          </li>
        ))}
      </ul>
      <CardFooter className="justify-between">
        <span className="flex items-center gap-2 text-muted-foreground">
          <PiggyBank aria-hidden className="size-4" />
          Wasted spend avoided
        </span>
        <span className="font-mono font-semibold text-primary">
          ${campSavings}
        </span>
      </CardFooter>
    </Card>
  );
}
