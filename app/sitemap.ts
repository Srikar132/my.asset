import type { MetadataRoute } from "next";
import { works } from "@/lib/works";

const SITE = "https://srikar.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const caseStudies = works.filter((work) => work.contentPath).map((work) => `/works/${work.slug}`);
  return ["", "/works", "/contact", ...caseStudies].map((path) => ({ url: `${SITE}${path}` }));
}
