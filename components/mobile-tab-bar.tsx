import Link from "next/link";

export type TabItem = { href: string; label: string; external?: boolean };

export function MobileTabBar({ items }: { items: TabItem[] }) {
  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 bg-sulfur pb-[env(safe-area-inset-bottom)] text-navy lg:hidden"
    >
      {items.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          {...(item.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="type-label flex min-h-14 items-center justify-center hover:underline"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
