"use client";

import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import type { PortfolioItem } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

function fitClass(item: PortfolioItem) {
  return item.imageFit === "contain" ? "object-contain" : "object-cover";
}

export function WorkIndex({ items }: { items: readonly PortfolioItem[] }) {
  const [active, setActive] = React.useState(0);
  const current = items[active];

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px]">
      <ul>
        {items.map((item, i) => (
          <li key={item.slug}>
            <Link
              href={`/portfolio/${item.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={cn(
                "grid min-h-11 grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-4 border-b border-border px-0 py-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:px-3 lg:py-5",
                i === active && "lg:bg-sulfur lg:text-navy",
              )}
            >
              <span className="relative block h-[54px] w-[72px] overflow-hidden rounded-sm border border-border bg-muted lg:hidden">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="72px"
                  className={cn("object-top", fitClass(item))}
                />
              </span>
              <span className="type-display text-3xl leading-none wrap-break-word sm:text-5xl lg:text-[56px] lg:leading-[0.95]">
                {item.title}
              </span>
              <span className="type-label hidden sm:inline">{item.kind}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="sticky top-8 hidden self-start lg:block">
        <div
          key={current.slug}
          className="animate-in fade-in duration-150 motion-reduce:animate-none"
        >
          <div className="relative aspect-4/3 overflow-hidden rounded-sm border border-border bg-muted">
            <Image
              src={current.image}
              alt={`${current.title} screenshot`}
              fill
              sizes="380px"
              className={cn("object-top", fitClass(current))}
            />
          </div>
          <p className="type-display mt-5 text-4xl leading-none">
            {current.title}
          </p>
          <p className="mt-2.5 text-base text-pretty">{current.summary}</p>
          <p className="mt-3.5 font-mono text-[13px] text-muted-foreground">
            {current.tech.join(" · ")}
          </p>
        </div>
      </div>
    </div>
  );
}
