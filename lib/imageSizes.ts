import path from "node:path";

export type SizedImage = { src: string; ratio: number };

const FALLBACK_RATIO = 4 / 3;

/** Width / height for each image. Local /public files are read with sharp; remote URLs fall back to 4:3. */
export async function getImageRatios(srcs: string[]): Promise<SizedImage[]> {
  let sharp: typeof import("sharp") | null = null;
  try {
    sharp = (await import("sharp")).default as unknown as typeof import("sharp");
  } catch {
    sharp = null;
  }

  return Promise.all(
    srcs.map(async (src) => {
      if (!sharp || !src.startsWith("/")) return { src, ratio: FALLBACK_RATIO };
      try {
        const meta = await sharp(path.join(process.cwd(), "public", src)).metadata();
        if (meta.width && meta.height) return { src, ratio: meta.width / meta.height };
      } catch {
        /* fall through */
      }
      return { src, ratio: FALLBACK_RATIO };
    }),
  );
}
