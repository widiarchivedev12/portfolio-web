import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectSidebar } from "@/components/project-sidebar";
import { SiteShell } from "@/components/site-shell";
import {
  getAdjacentPortfolios,
  getPortfolioBySlug,
  PORTFOLIOS,
} from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return PORTFOLIOS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [
        { url: project.image, width: 1200, height: 630, alt: project.title },
      ],
    },
  };
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentPortfolios(slug);
  const fit =
    project.imageFit === "contain" ? "object-contain" : "object-cover";

  return (
    <SiteShell sidebar={<ProjectSidebar project={project} />}>
      <p className="max-w-220 text-[28px] leading-[1.2] font-medium tracking-[-0.015em] text-balance lg:text-[40px]">
        {project.description}
      </p>

      <section aria-label="Project screenshots" className="mt-16">
        {project.images.map((src, i) => (
          <figure key={src} className={cn(i > 0 && "mt-16")}>
            <figcaption className="type-label flex justify-between gap-4 border-b border-foreground pb-3.5">
              <span>
                Screen {i + 1} of {project.images.length}
              </span>
            </figcaption>
            <div className="relative mt-6 aspect-16/10 overflow-hidden rounded-sm border border-border bg-muted">
              <Image
                src={src}
                alt={`${project.title} screenshot ${i + 1}`}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className={cn("object-top", fit)}
                preload={i === 0}
              />
            </div>
          </figure>
        ))}
      </section>

      <nav
        aria-label="More projects"
        className="mt-24 flex flex-wrap justify-between gap-6 border-t border-foreground pt-7"
      >
        <Link
          href={`/portfolio/${previous.slug}`}
          className="decoration-sulfur decoration-[0.14em] underline-offset-[0.1em] hover:underline"
        >
          <span className="type-label block text-muted-foreground">
            ← Previous
          </span>
          <span className="type-display text-4xl leading-none lg:text-5xl">
            {previous.title}
          </span>
        </Link>
        <Link
          href={`/portfolio/${next.slug}`}
          className="text-right decoration-sulfur decoration-[0.14em] underline-offset-[0.1em] hover:underline"
        >
          <span className="type-label block text-muted-foreground">Next →</span>
          <span className="type-display text-4xl leading-none lg:text-5xl">
            {next.title}
          </span>
        </Link>
      </nav>
    </SiteShell>
  );
}
