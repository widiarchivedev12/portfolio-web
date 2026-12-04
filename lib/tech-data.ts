export type TechCategory = { label: string; items: string[] };

export const TECH_CATEGORIES: readonly TechCategory[] = [
  {
    label: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Svelte",
      "Tailwind CSS",
      "Bootstrap",
      "HTML5",
      "CSS3",
      "Livewire",
      "Inertia.js",
    ],
  },
  { label: "Mobile", items: ["Flutter", "React Native"] },
  {
    label: "Backend",
    items: ["Laravel", "Express.js", "Python", "FastAPI", "Hono", "REST API"],
  },
  {
    label: "Database & ORM",
    items: [
      "PostgreSQL",
      "MySQL",
      "Supabase",
      "Firebase",
      "Prisma",
      "Drizzle ORM",
      "SQLite",
    ],
  },
  {
    label: "AI / LLM",
    items: ["Vercel AI SDK", "Groq", "Gemini", "pgvector", "RAG"],
  },
  { label: "CMS", items: ["WordPress", "Sanity", "Faust.js"] },
  { label: "Tools", items: ["Git", "Vercel", "Vitest", "Playwright"] },
];
