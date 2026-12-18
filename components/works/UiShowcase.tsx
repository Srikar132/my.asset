import { ClosingCta } from "@/components/ds/blocks";
import { Eyebrow } from "@/components/ds/primitives";
import { WorkCard } from "@/components/ds/WorkCard";
import EdgeTab from "@/components/works/EdgeTab";
import { workHref, type WorkProject } from "@/lib/works";

const SWATCHES = [
  { name: "Page", className: "bg-page" },
  { name: "Card", className: "bg-card" },
  { name: "Text", className: "bg-fg" },
  { name: "Accent", className: "bg-brand" },
];

const PRINCIPLES = [
  "One dark base and a single accent color",
  "Big radii and thin borders",
  "Picture first, words second",
  "Small, calm motion that respects reduced motion",
];

export default function UiShowcase({ works }: { works: WorkProject[] }) {
  return (
    <main className="min-h-screen bg-page px-5 pt-32 pb-24 text-fg sm:px-8">
      <EdgeTab href="/works" label="Projects" side="left" />

      <div className="mx-auto max-w-7xl space-y-16">
        <header className="space-y-5">
          <Eyebrow>UI showcase · {String(works.length).padStart(2, "0")}</Eyebrow>
          <h1 className="text-5xl font-bold tracking-tight text-balance sm:text-7xl">Interfaces I&rsquo;ve designed.</h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            Screens, components and motion studies. How I design, separate from what I ship.
          </p>
        </header>

        <section aria-label="Design language" className="grid gap-6 rounded-[28px] border border-fg/15 bg-card p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-5">
            <Eyebrow>My design language</Eyebrow>
            <div className="flex gap-3">
              {SWATCHES.map(({ name, className }) => (
                <div key={name} className="space-y-2 text-center">
                  <div className={`size-14 rounded-full border border-fg/25 ${className}`} />
                  <p className="text-xs text-muted">{name}</p>
                </div>
              ))}
            </div>
            <p className="text-5xl font-bold tracking-tight">Aa</p>
            <p className="text-sm text-muted">Space Grotesk</p>
          </div>
          <ul className="space-y-3 self-center text-lg">
            {PRINCIPLES.map((principle) => (
              <li key={principle} className="flex items-baseline gap-3 border-b border-fg/10 pb-3 last:border-0">
                <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-brand" />
                {principle}
              </li>
            ))}
          </ul>
        </section>

        {works.length ? (
          <div className="grid gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
            {works.map((work) => (
              <WorkCard
                key={work.slug}
                name={work.name}
                category={work.category}
                image={work.images[0]}
                video={work.video}
                href={workHref(work)}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-[28px] border border-dashed border-fg/25 p-10 text-center text-lg text-muted">
            Shots are on the way. Check back soon.
          </p>
        )}

        <ClosingCta title="Need an interface like this?" action="Start a conversation" href="/contact" />
      </div>
    </main>
  );
}
