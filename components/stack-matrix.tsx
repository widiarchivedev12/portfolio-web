import type { TechCategory } from "@/lib/tech-data";

export function StackMatrix({
  categories,
}: {
  categories: readonly TechCategory[];
}) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
      {categories.map((category) => (
        <div
          key={category.label}
          className="border-t-[3px] border-foreground pt-3"
        >
          <p className="type-label mb-3">{category.label}</p>
          <ul className="flex flex-col gap-1.5 text-[17px]">
            {category.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
      <div className="border-t-[3px] border-sulfur pt-3">
        <p className="type-label mb-3">Lately</p>
        <p className="text-[17px] text-pretty">
          Headless WordPress with Faust.js and Sanity, and RAG pipelines on
          pgvector.
        </p>
      </div>
    </div>
  );
}
