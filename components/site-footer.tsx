import { Wordmark } from "@/components/wordmark";
import { site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-pitch text-pitch-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-center sm:flex-row sm:text-left">
        <Wordmark />
        <p className="text-xs text-pitch-foreground/60">{site.legal}</p>
      </div>
    </footer>
  );
}
