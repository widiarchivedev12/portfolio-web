import Link from "next/link";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { HomeSidebar } from "@/components/home-sidebar";
import { SiteShell } from "@/components/site-shell";
import { StackMatrix } from "@/components/stack-matrix";
import { WorkIndex } from "@/components/work-index";
import { CAREER } from "@/lib/career-data";
import { PORTFOLIOS } from "@/lib/portfolio-data";
import { TECH_CATEGORIES } from "@/lib/tech-data";

const TABS = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Career" },
  { href: "#stack", label: "Stack" },
  {
    href: "https://github.com/widiarchivedev12",
    label: "GitHub",
    external: true,
  },
];

function SectionHeader({
  title,
  note,
}: {
  title: string;
  note: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-foreground pb-3.5">
      <h2 className="type-label font-normal">{title}</h2>
      <p className="type-label text-muted-foreground">{note}</p>
    </div>
  );
}

export default function Home() {
  return (
    <SiteShell sidebar={<HomeSidebar />} tabs={TABS}>
      <section aria-label="Intro">
        <p className="max-w-220 text-[28px] leading-[1.2] font-medium tracking-[-0.015em] text-balance lg:text-[40px]">
          Web, mobile and AI apps, built end to end. Working professionally
          since 2022, lately on RAG tools that cite their sources.
        </p>
        <p className="mt-6 font-mono text-[13px] leading-[1.8] text-muted-foreground">
          3 companies · S1 Informatika, STIKOM PGRI Banyuwangi · 1st place,
          Indoneris National IT Competition 2023
        </p>
      </section>

      <section id="work" className="mt-24 scroll-mt-8">
        <SectionHeader
          title="Selected work"
          note={
            <>
              {PORTFOLIOS.length} projects
              <span className="hidden lg:inline"> · hover to preview</span>
            </>
          }
        />
        <div className="mt-2">
          <WorkIndex items={PORTFOLIOS} />
        </div>
      </section>

      <section id="experience" className="mt-28 scroll-mt-8">
        <SectionHeader title="Experience" note="Sep 2020 – Sep 2026" />
        <ExperienceTimeline entries={CAREER} />
      </section>

      <section id="stack" className="mt-28 scroll-mt-8">
        <SectionHeader title="Stack" note="What I reach for" />
        <StackMatrix categories={TECH_CATEGORIES} />
      </section>

      <section
        aria-label="Contact"
        className="mt-28 border-t border-foreground pt-8"
      >
        <p className="type-label text-muted-foreground">Contact</p>
        <div className="type-display mt-3 flex flex-wrap gap-x-10 gap-y-2 text-6xl leading-[0.95] lg:text-[96px]">
          <Link
            href="https://github.com/widiarchivedev12"
            target="_blank"
            rel="noopener noreferrer"
            className="decoration-sulfur decoration-[0.14em] underline-offset-[0.1em] hover:underline"
          >
            GitHub ↗
          </Link>
          <Link
            href="https://www.linkedin.com/in/wididiky/"
            target="_blank"
            rel="noopener noreferrer"
            className="decoration-sulfur decoration-[0.14em] underline-offset-[0.1em] hover:underline"
          >
            LinkedIn ↗
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
