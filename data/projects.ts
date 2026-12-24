export interface Project {
    title: string;
    description: string;
    category: string;
    type: "website" | "app";
    images: string[];
    urls: {
        github: string;
        live: string;
    };
    techStack: string[];
    bgImage : string;
}

const projects : Project[] = [
  {
    title: "StayLit",
    description: "AI-powered digital wellness platform with system-level app blocking, real-time usage tracking, and intelligent productivity assistance.",
    category: "AI + ANDROID SYSTEM",
    type: "app",
    images: [
      "/projects/staylit/shot-1.webp",
      "/projects/staylit/shot-2.webp",
      "/projects/staylit/shot-3.webp",
      "/projects/staylit/shot-4.webp",
      "/projects/staylit/shot-5.webp"
    ],
    urls: {
      github: "https://github.com/Srikar132/lockin",
      live: ""
    },
    techStack: ["Flutter" , "Kotlin" , "Firebase"],
    bgImage : "/projects/staylit/shot-1.webp"
  },
  {
    title: "NEXUS AI",
    description: "LLM-driven agent platform that converts high-level ideas into structured codebases using multi-agent workflows and async task execution.",
    category: "AI AGENT PLATFORM",
    type: "website",
    images: [
      "https://res.cloudinary.com/diyxlznar/image/upload/v1773937858/IMG-20260319-WA0011_sagnkq.jpg",
      "https://res.cloudinary.com/diyxlznar/image/upload/v1773937857/IMG-20260319-WA0012_ytuqrb.jpg",
      "https://res.cloudinary.com/diyxlznar/image/upload/v1773937855/IMG-20260319-WA0016_yopd78.jpg",
      "https://res.cloudinary.com/diyxlznar/image/upload/v1773937855/IMG-20260319-WA0015_oavrxc.jpg",
      "https://res.cloudinary.com/diyxlznar/image/upload/v1773937856/IMG-20260319-WA0018_d0nuiz.jpg",
    ],
    urls: {
      github: "https://github.com/Srikar132/nexus-ai",
      live: ""
    },
    techStack: ["Next.js" , "FastAPI" , "LangGraph"],
    bgImage : "https://res.cloudinary.com/diyxlznar/image/upload/v1773937855/IMG-20260319-WA0016_yopd78.jpg"
  },
  {
    title: "HEAL VERSE",
    description: "AI-driven healthcare app for medication tracking, diet planning, and wellness routines with scalable backend APIs.",
    category: "HEALTHCARE AI",
    type: "app",
    images: [
        "/projects/healverse/shot-1.webp",
        "/projects/healverse/shot-2.webp",
        "/projects/healverse/shot-3.webp",
        "/projects/healverse/shot-4.webp"
    ],
    urls: {
      github: "https://github.com/Srikar132/healverse-server",
      live: ""
    },
    techStack: ["React Native" , "Spring Boot" , "AI"],
    bgImage : ""
  },
];

export default projects;