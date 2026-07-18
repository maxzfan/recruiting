import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  lede,
  dark = false,
  className,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p
        className={cn(
          "text-xs font-semibold uppercase tracking-[0.25em]",
          dark ? "text-accent" : "text-primary",
        )}
      >
        {eyebrow}
      </p>
      <h2 className="mt-4 font-heading text-4xl leading-tight text-balance sm:text-5xl">
        {title}
      </h2>
      {lede && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            dark ? "text-pitch-foreground/75" : "text-muted-foreground",
          )}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
