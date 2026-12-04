export type CareerKind = "work" | "education" | "award";

export type CareerEntry = {
  kind: CareerKind;
  title: string;
  org: string;
  /** Month the entry begins, formatted `YYYY-MM`. */
  start: string;
  /** Month the entry ends, formatted `YYYY-MM`. Omitted for one-month events. */
  end?: string;
  periodLabel: string;
  description: string;
};

export const CAREER: readonly CareerEntry[] = [
  {
    kind: "work",
    title: "Fullstack Developer",
    org: "Jupitr Agency · Bali",
    start: "2025-08",
    end: "2026-09",
    periodLabel: "Aug 2025 – Sep 2026",
    description:
      "Developed and maintained WordPress client websites including custom plugins and tools. Built an image optimization tool (compression and WebP conversion) integrated with WordPress; on one client site, over 26,000 images were converted and total media size dropped by roughly 34%. Conducted R&D for headless WordPress with Next.js, Faust.js, and Sanity.",
  },
  {
    kind: "work",
    title: "Fullstack Developer",
    org: "PT. Cahaya Solusindo · Banyuwangi, East Java",
    start: "2024-10",
    end: "2025-06",
    periodLabel: "Oct 2024 – Jun 2025",
    description:
      "Developed an IPTV app for Android and Android TV with interactive streaming features alongside an admin website. Contributed to an HRMS system and built an inventory management system and company profile website. Stack: Laravel, React, Next.js, Flutter.",
  },
  {
    kind: "award",
    title: "1st Place – Indoneris National IT Competition",
    org: "Mobile Programming · National Competition",
    start: "2023-12",
    periodLabel: "Dec 2023",
    description:
      "Achieved first place in the Mobile Programming category at the Indoneris National IT Competition.",
  },
  {
    kind: "work",
    title: "Mobile & Frontend Developer",
    org: "CV. Blambangan DEV · Banyuwangi, East Java",
    start: "2022-02",
    end: "2023-07",
    periodLabel: "Feb 2022 – Jul 2023",
    description:
      "Developed mobile applications and frontend interfaces for various client projects using Flutter, React, and Next.js.",
  },
  {
    kind: "education",
    title: "S1 Informatics Engineering",
    org: "STIKOM PGRI Banyuwangi",
    start: "2020-09",
    end: "2024-02",
    periodLabel: "Sep 2020 – Feb 2024",
    description:
      "Bachelor's degree in Informatics Engineering, building a strong foundation in software development, algorithms, and systems design.",
  },
];

export const CAREER_HIGHLIGHT = {
  value: "26,000+",
  text: "images converted to WebP on one client WordPress site at Jupitr Agency, cutting total media size by roughly 34%.",
} as const;
