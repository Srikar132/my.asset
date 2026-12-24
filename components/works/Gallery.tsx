"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SizedImage } from "@/lib/imageSizes";

const GAP = 16;

type Tile = { src: string; x: number; y: number; w: number; h: number };

function layout(images: SizedImage[], width: number): { tiles: Tile[]; height: number } {
  const cols = width < 640 ? 2 : width < 1024 ? 3 : 4;
  const colW = (width - GAP * (cols - 1)) / cols;
  const heights = Array<number>(cols).fill(0);
  const tiles: Tile[] = [];

  // Hero spans two columns. Its height follows the image but is capped so tall phone shots stay reasonable.
  const [hero, ...rest] = images;
  const heroW = colW * 2 + GAP;
  // Portrait shots (phones): hero shows the whole screen, as tall as two stacked phone tiles so the rows line up.
  // Wide shots keep their own ratio.
  const heroH = hero.ratio < 1 ? (2 * colW) / hero.ratio + GAP : Math.min(heroW / hero.ratio, heroW * 1.1);
  tiles.push({ src: hero.src, x: 0, y: 0, w: heroW, h: heroH });
  heights[0] = heights[1] = heroH + GAP;

  // Everything else: masonry, each tile keeps its own aspect ratio, placed in the shortest column.
  for (const img of rest) {
    let c = 0;
    for (let i = 1; i < cols; i++) if (heights[i] < heights[c]) c = i;
    const h = colW / img.ratio;
    tiles.push({ src: img.src, x: c * (colW + GAP), y: heights[c], w: colW, h });
    heights[c] += h + GAP;
  }

  return { tiles, height: Math.max(...heights) - GAP };
}

export default function Gallery({ images, name }: { images: SizedImage[]; name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { tiles, height } = useMemo(
    () => (width > 0 && images.length ? layout(images, width) : { tiles: [], height: 0 }),
    [images, width],
  );

  return (
    <div ref={ref} className="relative w-full" style={{ height }}>
      {tiles.map((tile, i) => (
        <div
          key={tile.src}
          className="absolute overflow-hidden rounded-[22px]"
          style={{ left: tile.x, top: tile.y, width: tile.w, height: tile.h }}
        >
          <Image
            src={tile.src}
            alt={`${name} screenshot ${i + 1}`}
            fill
            sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
            className="object-cover object-top"
            priority={i === 0}
          />
        </div>
      ))}
    </div>
  );
}
