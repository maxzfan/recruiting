import { Check } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { marketStats, pricing } from "@/lib/content";

export function Market() {
  return (
    <section id="pricing" className="scroll-mt-16">
      <div className="mx-auto grid w-full max-w-6xl items-start gap-16 px-6 py-24 sm:py-28 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="The opportunity"
              title="A multi-billion dollar market, navigated blind."
              lede="Recruiting guidance today is scattered across platforms, forums, and paid consultants. RecruitIQ replaces the guesswork with one subscription."
            />
          </Reveal>
          <div className="mt-14 grid gap-10 sm:grid-cols-3">
            {marketStats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 100}>
                <p className="font-heading text-3xl text-primary sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={150}>
          <Card className="border-primary/15 shadow-lg">
            <CardHeader>
              <Badge variant="secondary">Founding families</Badge>
              <CardTitle className="mt-3 font-heading text-5xl font-normal">
                {pricing.price}
                <span className="text-lg text-muted-foreground">
                  {pricing.cadence}
                </span>
              </CardTitle>
              <CardDescription>{pricing.range}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {pricing.includes.map((line) => (
                  <li key={line} className="flex items-start gap-3">
                    <Check
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-primary"
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild className="h-11 w-full text-base">
                <Link href="/portal">Get early access</Link>
              </Button>
            </CardFooter>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
