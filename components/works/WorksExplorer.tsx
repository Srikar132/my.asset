import { ClosingCta } from "@/components/ds/blocks";
import WorksGrid from "@/components/works/WorksGrid";
import { Eyebrow } from "@/components/ds/primitives";
import type { WorkProject } from "@/lib/works";

export default function WorksExplorer({ works }: { works: WorkProject[] }) {
  return (
    <main className="min-h-screen bg-page px-5 pt-32 pb-24 text-fg sm:px-8">
      <div className="mx-auto max-w-7xl space-y-16">
        <header className="space-y-5">
          <Eyebrow>Works · {String(works.length).padStart(2, "0")}</Eyebrow>
          <h1 className="text-5xl font-bold tracking-tight text-balance sm:text-7xl">Things I&rsquo;ve built.</h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            Hackathon products with full write-ups, and client sites that are live today.
          </p>
        </header>

        <WorksGrid works={works} />

        <ClosingCta title="Have an idea worth building?" action="Start a conversation" href="/contact" />
      </div>
    </main>
  );
}
