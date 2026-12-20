import projects from "@/data/projects";

export type ArchitectureLayer = { label: string; name: string; note: string; highlight?: boolean };

export type WorkType = "product" | "client";

export type WorkProject = {
  slug: string;
  /** Groups works into filters: a product, client work, or a UI-only shot. */
  type: WorkType;
  name: string;
  description: string;
  category: string;
  techStack: string[];
  kind: "app" | "website";
  /** Screenshots. Apps show the first three as phones, websites show the first one. */
  images: string[];
  /** Short award or role line shown as a highlighted tag. */
  /** Optional short looping clip, played on hover instead of the still image. */
  video?: string;
  badge?: string;
  github?: string;
  live?: string;
  /** Markdown file in data/works. Without one the card links straight to `live`. */
  contentPath?: string;
  architecture?: ArchitectureLayer[];
  architectureCaption?: string;
};

const hackathon = (title: string) => projects.find((project) => project.title === title)!;

export const works: WorkProject[] = [
  {
    slug: "staylit",
    type: "product",
    name: "StayLit",
    description:
      "AI-powered digital wellness platform with system-level app blocking, real-time usage tracking, and intelligent productivity assistance.",
    category: "AI + Android system",
    techStack: ["Flutter", "Kotlin", "Firebase"],
    kind: "app",
    images: hackathon("StayLit").images,
    github: "https://github.com/Srikar132/lockin",
    contentPath: "staylit.md",
    architecture: [
      { label: "Interface", name: "Flutter app", note: "One cross-platform UI" },
      { label: "Native layer", name: "Kotlin", note: "App blocking and usage data on Android", highlight: true },
      { label: "Backend", name: "Firebase", note: "App data and supporting services" },
    ],
    architectureCaption: "User-facing screens stay in Flutter. OS-level controls live in the native Android layer.",
  },
  {
    slug: "nexus-ai",
    type: "product",
    name: "Nexus AI",
    description:
      "LLM-driven agent platform that converts high-level ideas into structured codebases using multi-agent workflows and async task execution.",
    category: "AI agent platform",
    techStack: ["Next.js", "FastAPI", "LangGraph"],
    kind: "website",
    images: hackathon("NEXUS AI").images,
    github: "https://github.com/Srikar132/nexus-ai",
    contentPath: "nexus-ai.md",
    architecture: [
      { label: "Interface", name: "Next.js workspace", note: "Submit an idea, watch the workflow" },
      { label: "API", name: "FastAPI", note: "Requests and async tasks" },
      { label: "Orchestration", name: "LangGraph", note: "Multi-agent workflow and shared state", highlight: true },
    ],
    architectureCaption: "Long-running agent work stays separate from the web interface.",
  },
  {
    slug: "heal-verse",
    type: "product",
    name: "Heal Verse",
    description:
      "AI-driven healthcare app for medication tracking, diet planning, and wellness routines with scalable backend APIs.",
    category: "Healthcare AI",
    techStack: ["React Native", "Spring Boot", "AI"],
    kind: "app",
    images: hackathon("HEAL VERSE").images,
    github: "https://github.com/Srikar132/healverse-server",
    contentPath: "heal-verse.md",
    architecture: [
      { label: "Client", name: "React Native", note: "Medication, diet and routine screens" },
      { label: "API", name: "Spring Boot", note: "Business logic and clear API boundaries", highlight: true },
      { label: "Intelligence", name: "AI services", note: "Kept behind the application layer" },
    ],
    architectureCaption: "AI is a feature inside the product, not the product itself.",
  },
  {
    slug: "infraink",
    type: "product",
    name: "InfraInk",
    description: "A blogging and publishing platform where writers share ideas and readers join the conversation.",
    category: "Publishing platform",
    techStack: ["Web design", "Development"],
    kind: "website",
    images: [
      "/projects/infraink/shot-1.webp",
      "/projects/infraink/shot-2.webp",
      "/projects/infraink/shot-3.webp",
      "/projects/infraink/shot-4.webp",
      "/projects/infraink/shot-5.webp",
    ],
    contentPath: "infraink.md",
  },
  {
    slug: "nala-armoire",
    type: "client",
    name: "NaLa Armoire",
    description: "A modern fashion and apparel storefront with a clean, conversion-focused shopping flow.",
    category: "Client · Fashion store",
    techStack: ["Web design", "Development"],
    kind: "website",
    images: ["/projects/nala-armoire/shot-1.webp"],
    live: "https://nalaarmoire.com",
  },
  {
    slug: "treekart",
    type: "client",
    name: "TreeKart",
    description: "A mango store and tree-rental marketplace connecting growers with buyers and renters.",
    category: "Client · Agri rental",
    techStack: ["Development"],
    kind: "website",
    images: ["/projects/treekart/shot-1.webp"],
    live: "https://treekart.in",
  },
];

export function getWork(slug: string) {
  return works.find((work) => work.slug === slug);
}

/** Where a work's card goes: its case study, or the live site when there is none. */
export function workHref(work: WorkProject) {
  return work.contentPath ? `/works/${work.slug}` : (work.live ?? "/works");
}
