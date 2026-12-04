import Image from "next/image";
import Link from "next/link";
import { ToggleMode } from "@/components/toggle-mode";

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
] as const;

export function HomeSidebar() {
  return (
    <>
      <div>
        <Link
          href="/"
          className="type-display block text-[88px] leading-[0.82] lg:text-[132px]"
        >
          Widi
          <br />
          Diky
        </Link>
        <p className="mt-7 text-xl leading-snug font-medium">
          Fullstack &amp; mobile developer in Banyuwangi, East Java.
        </p>
        <p className="type-label mt-3.5">8°13′S 114°22′E</p>
      </div>

      <nav
        aria-label="Sections"
        className="type-display hidden flex-col gap-1.5 text-[44px] leading-none lg:flex"
      >
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="underline-offset-[0.1em] decoration-[0.12em] hover:underline"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div>
        <div className="flex items-center justify-between gap-3">
          <Image
            src="/avatar.webp"
            alt="Portrait of Widi Diky"
            width={56}
            height={56}
            className="size-14 rounded-full bg-navy object-cover"
          />
          <ToggleMode className="size-11 rounded-full border border-navy text-navy hover:bg-navy/10! hover:text-navy aria-pressed:bg-transparent data-[state=on]:bg-transparent" />
        </div>
        <div className="type-label mt-5 flex gap-2">
          <Link
            href="https://github.com/widiarchivedev12"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[3px] border border-navy px-4 py-3"
          >
            GitHub
          </Link>
          <Link
            href="https://www.linkedin.com/in/wididiky/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[3px] bg-navy px-4 py-3 text-sulfur"
          >
            LinkedIn
          </Link>
        </div>
        <p className="mt-5 font-mono text-[11px]">
          © {new Date().getFullYear()} Widi Diky
        </p>
      </div>
    </>
  );
}
