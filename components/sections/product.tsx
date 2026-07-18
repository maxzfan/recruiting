import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { features } from "@/lib/content";

export function Product() {
  return (
    <section id="product" className="scroll-mt-16 border-y bg-card">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Core product"
            title="One platform. Five straight answers."
            lede="RecruitIQ turns recruiting into a structured, data-driven process — decision-making, execution, and money in one place."
          />
        </Reveal>
        <div className="mt-12 divide-y">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 80}>
              <div className="group grid gap-3 py-8 md:grid-cols-[6rem_1.1fr_1.4fr] md:items-baseline md:gap-4">
                <span className="font-mono text-sm text-primary/50">
                  0{i + 1}
                </span>
                <h3 className="flex items-center gap-3 font-heading text-2xl">
                  <feature.icon
                    aria-hidden
                    className="size-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5"
                  />
                  {feature.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  {feature.blurb}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
