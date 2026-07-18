import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { problemPoints } from "@/lib/content";

export function Problem() {
  return (
    <section id="problem" className="scroll-mt-16">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 sm:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="The problem"
            title="Families spend thousands on hope."
            lede="Camps, travel, showcases, recruiting services — the money goes out fast, and the information stays fragmented. Three questions decide everything, and nobody answers them straight."
          />
        </Reveal>
        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {problemPoints.map((point, i) => (
            <Reveal key={point.question} delay={i * 120}>
              <h3 className="font-heading text-2xl">{point.question}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {point.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
