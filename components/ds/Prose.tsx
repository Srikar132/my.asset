import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

export function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const components: Components = {
  // The page header already owns the h1, so a Markdown "# Title" is dropped.
  h1: () => null,
  h2: ({ children }) => (
    <h2 id={slugify(String(children))} className="scroll-mt-8 pt-10 text-3xl font-bold tracking-tight text-fg">
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="pt-4 text-xl font-semibold text-fg">{children}</h3>,
  p: ({ children }) => <p className="text-lg leading-8 text-pretty text-fg/85">{children}</p>,
  a: ({ children, href }) => (
    <a href={href} className="font-medium text-fg underline decoration-pop decoration-2 underline-offset-4 hover:decoration-fg">
      {children}
    </a>
  ),
  strong: ({ children }) => <strong className="font-semibold text-fg">{children}</strong>,
  ul: ({ children }) => <ul className="list-disc space-y-2 pl-6 text-lg leading-8 text-fg/85 marker:text-pop">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal space-y-2 pl-6 text-lg leading-8 text-fg/85 marker:text-pop">{children}</ol>,
  blockquote: ({ children }) => (
    <blockquote className="rounded-3xl bg-panel px-7 py-6 [&_p]:text-xl [&_p]:font-medium [&_p]:text-on-panel">{children}</blockquote>
  ),
  pre: ({ children }) => (
    <pre className="overflow-x-auto rounded-2xl bg-panel p-5 text-sm leading-7 text-on-panel [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit">
      {children}
    </pre>
  ),
  code: ({ children }) => (
    <code className="rounded-md bg-fg/10 px-1.5 py-0.5 font-(family-name:--font-mono) text-[0.88em] text-fg">{children}</code>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto rounded-2xl border border-fg/15">
      <table className="w-full min-w-md text-left text-base">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="bg-fg/8 px-5 py-3 font-semibold text-fg">{children}</th>,
  td: ({ children }) => <td className="border-t border-fg/15 px-5 py-3 text-fg/85">{children}</td>,
  hr: () => <hr className="border-fg/15" />,
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" className="w-full rounded-3xl border border-fg/15" />
  ),
};

export default function Prose({ content }: { content: string }) {
  return (
    <div className="space-y-5">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
