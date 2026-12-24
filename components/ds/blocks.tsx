import { ArrowDown, Layers, PenTool, Workflow } from "lucide-react";
import { Button, Tag, focusRing } from "./primitives";

export function FloatingNav() {
  return (
    <nav
      aria-label="Preview navigation"
      className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-3 rounded-full border border-fg/15 bg-card/90 pr-2.5 pl-6 backdrop-blur-md"
    >
      <a href="#top" className={`flex h-11 items-center text-lg font-bold text-fg ${focusRing}`}>
        srikar<span className="text-pop">.dev</span>
      </a>
      <div className="hidden gap-1 sm:flex">
        {["Work", "Strengths", "Case study"].map((label) => (
          <a
            key={label}
            href={`#${label.toLowerCase().replace(" ", "-")}`}
            className={`flex h-11 items-center rounded-full px-4 text-sm font-medium text-muted transition-colors hover:bg-fg/8 hover:text-fg ${focusRing}`}
          >
            {label}
          </a>
        ))}
      </div>
      <Button size="md" href="#contact">
        Let&rsquo;s talk
      </Button>
    </nav>
  );
}

export function HeroPreview() {
  return (
    <div className="flex flex-col items-center gap-7 px-5 py-20 text-center sm:py-28">
      <Tag>
        <span aria-hidden="true" className="mr-2 size-2 rounded-full bg-flair" />
        Open to freelance and full-time
      </Tag>
      <h1 className="max-w-4xl text-5xl leading-[1.02] font-bold tracking-tight text-balance text-fg sm:text-7xl lg:text-8xl">
        I design the interface <span className="text-pop">and the system</span> behind it.
      </h1>
      <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted">
        Srikar Chinthala, full-stack developer. Clean UI on top, solid architecture underneath.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Button href="#work">See my work</Button>
        <Button variant="outline" href="#contact">
          Get in touch
        </Button>
      </div>
    </div>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {[...items, ...items].map((item, i) => (
        <li key={`${item}-${i}`} aria-hidden={i >= items.length} className="flex items-center gap-10 pr-10 text-2xl font-semibold whitespace-nowrap">
          {item}
          <span aria-hidden="true" className="size-2 rounded-full bg-on-flair/40" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="group overflow-hidden bg-flair py-6 text-on-flair">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

const STRENGTHS = [
  {
    icon: PenTool,
    title: "UI design",
    text: "Interfaces with a point of view: clear hierarchy, warm color, generous shape.",
    className: "bg-brand text-on-brand",
    muted: "text-on-brand/80",
  },
  {
    icon: Workflow,
    title: "System design",
    text: "Clear boundaries between services, async work kept off the UI, decisions written down.",
    className: "bg-panel text-on-panel",
    muted: "text-on-panel/75",
  },
  {
    icon: Layers,
    title: "Full stack",
    text: "Web, mobile and backend, from first screen to deployed API.",
    className: "border border-fg/15 bg-card text-fg",
    muted: "text-muted",
  },
];

export function Strengths() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {STRENGTHS.map(({ icon: Icon, title, text, className, muted }) => (
        <div key={title} className={`flex min-h-64 flex-col justify-between gap-10 rounded-[28px] p-8 ${className}`}>
          <Icon aria-hidden="true" className="size-9" strokeWidth={1.5} />
          <div className="space-y-3">
            <h3 className="text-3xl font-bold tracking-tight">{title}</h3>
            <p className={`leading-relaxed ${muted}`}>{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export type SystemLayer = { label: string; name: string; note: string; highlight?: boolean };

/** Vertical architecture diagram for case studies. */
export function SystemDiagram({ layers, caption }: { layers: SystemLayer[]; caption: string }) {
  return (
    <figure className="rounded-[28px] border border-fg/15 bg-card p-5 sm:p-8">
      <ol className="mx-auto flex max-w-md flex-col items-center">
        {layers.map((layer, i) => (
          <li key={layer.name} className="flex w-full flex-col items-center">
            {i > 0 && <ArrowDown aria-hidden="true" className="my-2 size-5 text-muted" />}
            <div
              className={`w-full rounded-2xl px-6 py-4 text-center ${layer.highlight ? "bg-flair text-on-flair" : "border border-fg/20 text-fg"}`}
            >
              <p className={`font-(family-name:--font-mono) text-xs uppercase tracking-[0.18em] ${layer.highlight ? "text-on-flair" : "text-muted"}`}>
                {layer.label}
              </p>
              <p className="mt-1 text-xl font-semibold">{layer.name}</p>
              <p className={`text-sm ${layer.highlight ? "text-on-flair" : "text-muted"}`}>{layer.note}</p>
            </div>
          </li>
        ))}
      </ol>
      {caption && <figcaption className="mt-6 text-center text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}

export function ClosingCta({ title, action, href }: { title: string; action: string; href: string }) {
  return (
    <div className="flex flex-col items-start gap-8 rounded-[28px] bg-brand p-8 text-on-brand sm:p-14">
      <h2 className="max-w-2xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">{title}</h2>
      <Button variant="contrast" href={href}>
        {action}
      </Button>
    </div>
  );
}
