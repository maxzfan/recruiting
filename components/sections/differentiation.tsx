import { Reveal } from "@/components/reveal";

export function Differentiation() {
  return (
    <section className="border-y bg-card">
      <div className="mx-auto w-full max-w-4xl px-6 py-20 text-center sm:py-24">
        <Reveal>
          <p className="font-heading text-3xl leading-snug text-balance sm:text-4xl">
            Exposure platforms list players.{" "}
            <span className="italic text-primary">
              RecruitIQ makes decisions.
            </span>
          </p>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            Existing platforms stop at exposure and listings. RecruitIQ
            combines decision-making, execution, and financial clarity in one
            place — so families act with confidence instead of paying for
            visibility.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
