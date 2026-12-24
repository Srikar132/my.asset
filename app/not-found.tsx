import type { Metadata } from "next";
import { Button } from "@/components/ds/primitives";

export const metadata: Metadata = { title: "Page not found — Srikar.dev" };

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 px-5 text-center">
      <p className="text-[clamp(5rem,22vw,14rem)] leading-none font-bold tracking-tighter text-fg">
        <span aria-hidden="true" className="text-brand">{"{"}</span>404
        <span aria-hidden="true" className="text-brand">{"}"}</span>
      </p>
      <h1 className="max-w-md text-xl text-muted normal-case sm:text-2xl">This page does not exist.</h1>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href="/">Back home</Button>
        <Button href="/works" variant="outline">
          See the work
        </Button>
      </div>
    </main>
  );
}
