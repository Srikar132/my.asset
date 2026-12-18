import { ClosingCta } from "@/components/ds/blocks";
import EdgeTab from "@/components/works/EdgeTab";
import WorksGrid from "@/components/works/WorksGrid";
import { Button, Eyebrow } from "@/components/ds/primitives";
import type { WorkProject } from "@/lib/works";

export default function WorksExplorer({ works: allWorks }: { works: WorkProject[] }) {
  // UI shots live on their own page.
  const works = allWorks.filter((work) => work.type !== "ui");

  return (
    <main className="min-h-screen bg-page px-5 pt-32 pb-24 text-fg sm:px-8">
      <EdgeTab href="/works/ui" label="UI showcase" side="right" />

      <div className="mx-auto max-w-7xl space-y-16">
        <header className="space-y-5">
          <Eyebrow>Works · {String(works.length).padStart(2, "0")}</Eyebrow>
          <h1 className="text-5xl font-bold tracking-tight text-balance sm:text-7xl">Things I&rsquo;ve built.</h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            Hackathon products with full write-ups, and client sites that are live today.
          </p>
          {/* The edge tab is desktop only; phones get a plain link. */}
          <div className="md:hidden">
            <Button variant="outline" href="/works/ui">
              UI showcase
            </Button>
          </div>
        </header>

        <WorksGrid works={works} />

        <ClosingCta title="Have an idea worth building?" action="Start a conversation" href="/contact" />
      </div>
    </main>
  );
}
