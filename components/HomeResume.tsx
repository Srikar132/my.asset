import { focusRing } from "@/components/ds/styles";
import { RESUME_URL } from "@/data/resume";

/** The résumé's own place on the home page: one quiet line with a dog-eared sheet. */
export default function HomeResume() {
  if (!RESUME_URL) return null;

  return (
    <section id="resume" className="flex w-full justify-center px-4 pt-24 sm:px-8 lg:pt-32">
      <a
        href={RESUME_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`group flex items-center gap-5 rounded-2xl p-3 ${focusRing}`}
      >
        {/* Paper with a folded top-right corner. */}
        <span
          aria-hidden="true"
          className="relative block h-16 w-12 shrink-0 -rotate-6 transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:rotate-0 group-focus-visible:-translate-y-1.5 group-focus-visible:rotate-0 motion-reduce:transition-none"
        >
          <span className="absolute inset-0 flex flex-col justify-end gap-1.5 rounded-md bg-panel p-2 [clip-path:polygon(0_0,70%_0,100%_22%,100%_100%,0_100%)]">
            <span className="h-1 w-full rounded-full bg-on-panel/20" />
            <span className="h-1 w-full rounded-full bg-on-panel/20" />
            <span className="h-1 w-2/3 rounded-full bg-on-panel/20" />
          </span>
          <span className="absolute top-0 right-0 h-[22%] w-[30%] rounded-bl-md bg-brand" />
        </span>

        <span className="flex flex-col items-start">
          <span className="font-(family-name:--font-mono) text-xs tracking-[0.18em] text-muted uppercase">
            Prefer paper?
          </span>
          <span className="text-2xl font-bold tracking-tight text-fg underline decoration-transparent decoration-2 underline-offset-8 transition-colors group-hover:decoration-brand normal-case sm:text-3xl">
            Read my résumé ↗
          </span>
        </span>
      </a>
    </section>
  );
}
