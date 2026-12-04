import Link from "next/link";
import type { PortfolioItem } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export function ProjectSidebar({ project }: { project: PortfolioItem }) {
  const primaryLink = "bg-navy text-sulfur";
  const secondaryLink = "border border-navy";

  return (
    <>
      <div>
        <Link href="/#work" className="type-label inline-block hover:underline">
          ← Widi Diky / Work
        </Link>
        <p className="type-label mt-10 lg:mt-14">{project.kind}</p>
        <h1 className="type-display mt-3 text-6xl leading-[0.85] wrap-break-word lg:text-[112px]">
          {project.title}
        </h1>
      </div>

      <div>
        <p className="type-label">Stack</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.map((item) => (
            <li
              key={item}
              className="rounded-[3px] border border-navy px-2.5 py-1.5 font-mono text-[13px]"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="type-label mt-7 flex flex-col gap-3">
          {project.github ? (
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("rounded-[3px] px-6 py-4 text-center", primaryLink)}
            >
              View on GitHub ↗
            </Link>
          ) : null}
          {project.site ? (
            <Link
              href={project.site}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "rounded-[3px] px-6 py-4 text-center",
                project.github ? secondaryLink : primaryLink,
              )}
            >
              Visit Live Site ↗
            </Link>
          ) : null}
        </div>
      </div>
    </>
  );
}
