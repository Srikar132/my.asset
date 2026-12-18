import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { focusRing } from "@/components/ds/styles";

type EdgeTabProps = {
  href: string;
  label: string;
  /** Which screen edge the tab is attached to. Its attached side has no radius or border. */
  side: "left" | "right";
};

/** A tab fixed to the side of the screen. It sits half tucked in and slides out on hover. */
export default function EdgeTab({ href, label, side }: EdgeTabProps) {
  const right = side === "right";

  return (
    // The clipping wrapper keeps the tucked-in part from creating a horizontal scrollbar.
    <div className={`pointer-events-none fixed inset-y-0 z-40 hidden w-72 md:block overflow-hidden ${right ? "right-0" : "left-0"}`}>
      <Link
        href={href}
        className={`group pointer-events-auto absolute top-1/2 flex h-14 -translate-y-1/2 items-center gap-3 border border-fg/25 bg-card/90 text-sm font-semibold text-fg backdrop-blur-md transition-transform duration-300 ease-out hover:bg-card motion-reduce:transition-none ${focusRing} ${
          right
            ? "right-0 translate-x-3 rounded-l-2xl border-r-0 pr-6 pl-4 hover:translate-x-0 focus-visible:translate-x-0"
            : "left-0 -translate-x-3 rounded-r-2xl border-l-0 pr-4 pl-6 hover:translate-x-0 focus-visible:translate-x-0"
        }`}
      >
        {right && <ArrowLeft aria-hidden="true" className="size-4 text-pop" />}
        {label}
        {!right && <ArrowRight aria-hidden="true" className="size-4 text-pop" />}
      </Link>
    </div>
  );
}
