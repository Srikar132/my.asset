import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ClosingCta, SystemDiagram } from "@/components/ds/blocks";
import Prose, { slugify } from "@/components/ds/Prose";
import { Button, Eyebrow, Tag, focusRing } from "@/components/ds/primitives";
import Gallery from "@/components/works/Gallery";
import { getImageRatios } from "@/lib/imageSizes";
import type { WorkProject } from "@/lib/works";

export default async function WorkDetail({ work, content }: { work: WorkProject; content: string }) {
  const headings = [...content.matchAll(/^## (.+)$/gm)].map((match) => match[1].trim());

  return (
    <main className="min-h-screen bg-page px-5 pt-32 pb-24 text-fg sm:px-8">
      <div className="mx-auto max-w-6xl space-y-14">
        <header className="space-y-6">
          <Link
            href="/works"
            className={`inline-flex h-11 items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-fg ${focusRing}`}
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> All works
          </Link>

          <div className="flex flex-wrap gap-2">
            <Tag>{work.category}</Tag>
          </div>

          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">{work.name}</h1>
          <p className="max-w-2xl text-xl leading-relaxed text-muted">{work.description}</p>

          <div className="flex flex-wrap items-center gap-3">
            {work.github && (
              <Button href={work.github}>
                View code <ArrowUpRight aria-hidden="true" className="size-4" />
              </Button>
            )}
            {work.live && (
              <Button variant="outline" href={work.live}>
                Live site
              </Button>
            )}
          </div>

          <ul aria-label="Tech stack" className="flex flex-wrap gap-2 pt-2">
            {work.techStack.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>
        </header>

        {work.images.length > 0 && (
          <section aria-label="Screenshots">
            <Gallery images={await getImageRatios(work.images)} name={work.name} />
          </section>
        )}

        {work.architecture && (
          <section aria-label="Architecture" className="space-y-5">
            <Eyebrow>Architecture</Eyebrow>
            <SystemDiagram layers={work.architecture} caption={work.architectureCaption ?? ""} />
          </section>
        )}

        <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-28 space-y-1">
              <Eyebrow>On this page</Eyebrow>
              {headings.map((heading) => (
                <a
                  key={heading}
                  href={`#${slugify(heading)}`}
                  className={`flex min-h-11 items-center text-sm text-muted transition-colors hover:text-fg ${focusRing}`}
                >
                  {heading}
                </a>
              ))}
            </div>
          </nav>
          <article className="max-w-2xl">
            <Prose content={content} />
          </article>
        </div>

        <ClosingCta title="Like what you see?" action="Let's talk" href="/contact" />
      </div>
    </main>
  );
}
