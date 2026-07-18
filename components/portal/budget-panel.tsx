import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { budgetItems, overview } from "@/lib/portal";

export function BudgetPanel() {
  const remaining = overview.budgetTotal - overview.budgetSpent;
  const pct = Math.round((overview.budgetSpent / overview.budgetTotal) * 100);

  return (
    <Card className="gap-0 divide-y py-0">
      <CardHeader className="flex items-center justify-between py-4">
        <h2 className="font-heading text-base leading-snug font-medium">
          Season budget
        </h2>
        <span className="font-mono text-xs text-muted-foreground">
          ${overview.budgetSpent.toLocaleString()} of $
          {overview.budgetTotal.toLocaleString()}
        </span>
      </CardHeader>
      <CardContent className="py-4">
        <Progress value={pct} />
        <ul className="mt-4 space-y-2.5">
          {budgetItems.map((item) => (
            <li
              key={item.label}
              className="flex items-baseline justify-between gap-3"
            >
              <span>{item.label}</span>
              <span className="font-mono text-xs text-muted-foreground">
                ${item.amount.toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="justify-between">
        <span className="text-muted-foreground">Left for fall season</span>
        <span className="font-mono font-semibold text-primary">
          ${remaining.toLocaleString()}
        </span>
      </CardFooter>
    </Card>
  );
}
