"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowCircle, Tag } from "./primitives";
import { focusRing } from "./styles";

type WorkCardProps = {
  name: string;
  category: string;
  href: string;
  /** Still image. Also the poster while a video has not started. */
  image: string;
  /** Short looping clip that plays while the card is hovered or focused. */
  video?: string;
  badge?: string;
  /** "phones" shows up to three app screens on a light panel instead of one image. */
  frame?: "browser" | "phones";
  phones?: string[];
  imagePosition?: "top" | "left top";
};

/** Thumbnail-first card: the picture does the talking, details live on the case study. */
export function WorkCard({
  name,
  category,
  href,
  image,
  video,
  badge,
  frame = "browser",
  phones = [],
  imagePosition = "top",
}: WorkCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const external = href.startsWith("http");

  const play = () => void videoRef.current?.play().catch(() => {});
  const stop = () => {
    const el = videoRef.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
  };

  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      className={`group block rounded-[28px] ${focusRing}`}
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-[28px] border border-fg/15 bg-card">
        {video ? (
          <video
            ref={videoRef}
            src={video}
            poster={image}
            muted
            loop
            playsInline
            preload="none"
            aria-label={`${name} preview`}
            className="absolute inset-0 size-full object-cover"
          />
        ) : frame === "phones" ? (
          <div className="flex size-full items-start justify-center gap-[4%] bg-card bg-[radial-gradient(ellipse_at_50%_0%,rgb(124_183_255/0.22),transparent_70%)] pt-[8%]">
            {phones.map((src, i) => (
              <div
                key={src}
                className={`relative aspect-9/19 w-[24%] overflow-hidden rounded-[18px] border-[3px] border-fg/25 bg-page shadow-2xl shadow-black/60 ${i === 1 ? "" : "mt-[6%]"}`}
              >
                <Image src={src} alt={`${name} app screen ${i + 1}`} fill sizes="120px" className="object-cover object-top" />
              </div>
            ))}
          </div>
        ) : (
          <Image
            src={image}
            alt={`${name} website`}
            fill
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
            style={{ objectPosition: imagePosition }}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        )}

        {badge && (
          <div className="absolute top-4 left-4">
            <Tag tone="highlight">{badge}</Tag>
          </div>
        )}
        <div className="absolute top-4 right-4 opacity-0 transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
          <ArrowCircle />
        </div>
      </div>

      <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
        <h3 className="truncate text-lg font-semibold tracking-tight text-fg">{name}</h3>
        <span className="shrink-0 text-sm text-muted">{category}</span>
      </div>
    </Link>
  );
}
