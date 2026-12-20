import fs from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { FloatingNav, HeroPreview, Marquee, Strengths, SystemDiagram } from "@/components/ds/blocks";
import { WorkCard } from "@/components/ds/WorkCard";
import Prose, { slugify } from "@/components/ds/Prose";
import { ArrowCircle, Button, Eyebrow, Field, SectionHeading, Tag, focusRing } from "@/components/ds/primitives";
import projects from "@/data/projects";

export const metadata: Metadata = {
  title: "Design system — Srikar.dev",
  robots: { index: false, follow: false },
};

const SWATCHES = [
  { name: "Page", token: "--color-page", className: "bg-page text-fg border border-fg/25" },
  { name: "Card", token: "--color-card", className: "bg-card text-fg border border-fg/15" },
  { name: "Brand", token: "--color-brand", className: "bg-brand text-on-brand" },
  { name: "Flair", token: "--color-flair", className: "bg-flair text-on-flair" },
  { name: "Highlight", token: "--color-pop", className: "bg-card text-pop border border-fg/15" },
  { name: "Muted", token: "--color-muted", className: "bg-card text-muted border border-fg/15" },
];

// Appended to the real Nexus AI write-up so every Markdown element can be reviewed.
const STYLE_SAMPLE = `
## Markdown elements

The part below is a **style sample**, not project content. It shows [links](#case-study), \`inline code\`, quotes, tables and code blocks.

> Design the boundaries first. The features follow.

| Layer | Technology | Owns |
| --- | --- | --- |
| Interface | Next.js | Idea input and progress |
| API | FastAPI | Requests and async tasks |
| Orchestration | LangGraph | Agent workflow and shared state |

\`\`\`ts
// sample only
type RunState = {
  idea: string;
  step: "plan" | "build" | "review";
};
\`\`\`
`;

function Block({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-6 space-y-8 border-t border-fg/15 py-16">
      <Eyebrow>{title}</Eyebrow>
      {children}
    </section>
  );
}

export default async function DesignPage() {
  const writeUp = await fs.readFile(path.join(process.cwd(), "data", "works", "nexus-ai.md"), "utf8");
  const content = writeUp + STYLE_SAMPLE;
  const headings = [...content.matchAll(/^## (.+)$/gm)].map((match) => match[1].trim());
  const lockIn = projects[0];

  return (
    <main id="top" className="min-h-screen bg-page text-fg">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="space-y-4 py-16">
          <Eyebrow>Kitchen sink · for approval</Eyebrow>
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Design system</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            Every building block of the new look. Approve it here before it replaces the live pages.
          </p>
        </header>

        <Block title="01 · Color">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {SWATCHES.map(({ name, token, className }) => (
              <div key={name} className={`flex h-36 flex-col justify-end rounded-3xl p-4 ${className}`}>
                <p className="font-semibold">{name}</p>
                <p className="font-(family-name:--font-mono) text-xs">{token}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block title="02 · Type">
          <div className="space-y-5">
            <p className="text-6xl font-bold tracking-tight sm:text-8xl">Display 96</p>
            <p className="text-4xl font-bold tracking-tight">Section heading 36</p>
            <p className="text-2xl font-semibold">Card title 24</p>
            <p className="max-w-xl text-lg leading-8 text-fg/85">
              Body 18. One family for headings and text. Switch it with the bar at the bottom.
            </p>
            <Eyebrow>Label · DM Mono 12</Eyebrow>
          </div>
        </Block>

        <Block title="03 · Buttons, tags, arrows">
          <div className="flex flex-wrap items-center gap-4">
            <Button>Get started</Button>
            <Button variant="outline">Live demo</Button>
            <Button variant="ghost">Ghost</Button>
            <Button size="md">
              Small <ArrowUpRight aria-hidden="true" className="size-4" />
            </Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="flex flex-wrap items-center gap-4 rounded-[28px] bg-panel p-6">
            <Button variant="contrast">View all work</Button>
            <Tag tone="panel">Next.js</Tag>
            <Tag tone="highlight">Winner</Tag>
            <span className="group">
              <ArrowCircle tone="panel" />
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Tag>FastAPI</Tag>
            <Tag>LangGraph</Tag>
            <Tag tone="highlight">Hackathon winner</Tag>
            <span className="group">
              <ArrowCircle />
            </span>
          </div>
        </Block>

        <Block title="04 · Navigation">
          <FloatingNav />
        </Block>

        <Block title="05 · Hero">
          <div className="rounded-[28px] border border-fg/15">
            <HeroPreview />
          </div>
        </Block>
      </div>

      <Marquee items={["UI design", "System design", "Full stack", "Web apps", "Mobile apps"]} />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Block id="work" title="06 · Work cards">
          <SectionHeading
            eyebrow="Selected work"
            title="Things I shipped"
            action={
              <Button variant="outline" size="md" href="#work">
                All work
              </Button>
            }
          />
          <div className="grid gap-5 lg:grid-cols-2">
            <WorkCard
              name="NaLa Armoire"
              category="Client · Fashion store"
              image="/projects/nala-armoire/shot-1.webp"
              href="#work"
            />
            <WorkCard
              name="InfraInk"
              category="Publishing platform"
              image="/projects/infraink/shot-1.webp"
              imagePosition="left top"
              href="#work"
            />
            <WorkCard
              name="TreeKart"
              category="Client · Agri rental"
              image="/projects/treekart/shot-1.webp"
              href="#work"
            />
            <WorkCard
              name={lockIn.title}
              category={lockIn.category}
              image={lockIn.images[0]}
              frame="phones"
              phones={lockIn.images.slice(0, 3)}
              href="#work"
            />
          </div>
        </Block>

        <Block id="strengths" title="07 · Strengths">
          <Strengths />
        </Block>

        <Block id="case-study" title="08 · Case study page">
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Tag tone="highlight">Hackathon consolation prize</Tag>
              <Tag>AI agent platform</Tag>
            </div>
            <h2 className="text-5xl font-bold tracking-tight sm:text-7xl">Nexus AI</h2>
            <p className="max-w-2xl text-xl leading-relaxed text-muted">{projects[1].description}</p>
            <div className="flex flex-wrap gap-3">
              <Button href="https://github.com/Srikar132/nexus-ai">
                View code <ArrowUpRight aria-hidden="true" className="size-4" />
              </Button>
              <Button variant="outline" href="#case-study">
                Live demo
              </Button>
            </div>
          </div>

          <SystemDiagram
            caption="Long-running agent work stays separate from the web interface."
            layers={[
              { label: "Interface", name: "Next.js workspace", note: "Submit an idea, watch the workflow" },
              { label: "API", name: "FastAPI", note: "Requests and async tasks" },
              { label: "Orchestration", name: "LangGraph", note: "Multi-agent workflow and shared state", highlight: true },
            ]}
          />

          <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
            <nav aria-label="On this page" className="hidden lg:block">
              <div className="sticky top-8 space-y-1">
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
        </Block>

        <Block id="contact" title="09 · Form">
          <div className="max-w-xl space-y-5">
            <Field id="ds-name" label="Name" placeholder="Your name" autoComplete="name" />
            <Field id="ds-email" label="Email" type="email" placeholder="you@email.com" autoComplete="email" />
            <Field id="ds-message" label="Message" multiline placeholder="Tell me about your project" />
            <Button>Send message</Button>
          </div>
        </Block>

        <Block title="10 · Closing call to action">
          <div className="flex flex-col items-start gap-8 rounded-[28px] bg-brand p-8 text-on-brand sm:p-14">
            <h2 className="max-w-2xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
              Let&rsquo;s build something remarkable.
            </h2>
            <Button variant="contrast" href="/contact">
              Start a conversation
            </Button>
          </div>
        </Block>
      </div>
    </main>
  );
}
