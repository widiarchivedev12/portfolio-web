# Portfolio Rebrand "Belerang" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the portfolio's look and layout with the "Belerang" identity: navy plus sulfur yellow, a sticky left sidebar, a hover-preview work index, a to-scale experience timeline, and a stack matrix.

**Architecture:** Keep routes (`/`, `/portfolio/[slug]`), metadata, JSON-LD, Analytics and `next-themes` untouched. Add new focused components (`SiteShell`, sidebars, `WorkIndex`, `ExperienceTimeline`, `StackMatrix`) and data modules, compose them into both pages, then delete the old section components and unused dependencies.

**Tech Stack:** Next.js 16.2.7 (App Router), React 19.2, Tailwind v4 (CSS config), shadcn `radix-lyra`, next-themes, Biome, Bun.

**Spec:** `docs/superpowers/specs/2026-12-04-portfolio-rebrand-design.md`

## Global Constraints

- Read `node_modules/next/dist/docs/01-app/03-api-reference/02-components/font.md` and `.../image.md` before writing code that uses `next/font` or `next/image` (`AGENTS.md`: this Next.js has breaking changes).
- Routes stay `/` and `/portfolio/[slug]`; `generateStaticParams` and `generateMetadata` behavior is unchanged. Metadata, JSON-LD, `SITE_URL`, Vercel Analytics are not edited. OG image stays `/bg.webp` (owner decision).
- Palette, constant in both themes: sulfur `#E8DC3A`, navy `#0C1620`. Light: paper `#EDEFEA`, ink `#0C1620`, mute `#55616D`, line `#C7CDC6`, tint `#E2E6DF`, signal (accent text and focus) `#0C1620`. Dark: paper `#09111A`, ink `#E6EBE3`, mute `#98A5B2`, line `#22303F`, tint `#111C28`, signal `#E8DC3A`.
- Yellow is never text color on light backgrounds. No blue anywhere.
- Fonts: Bricolage Grotesque (headings, weight 800, `font-variation-settings: 'wdth' 75`, tracking `-0.035em`), Instrument Sans (body, replaces DM Sans), JetBrains Mono (labels and data, uppercase, `0.08em` tracking).
- Light/dark via `next-themes` class strategy, as today. The sidebar is sulfur with navy text in both themes.
- Desktop shell at `lg` (1024px) and up: sidebar 400px, `sticky top-0 h-dvh`. Below `lg`: sidebar is a static block above content; home page gets a fixed bottom tab bar with safe-area padding.
- Content is visible at rest: no scroll-triggered opacity animation. Only motion: preview crossfade and hover underline, both disabled under `prefers-reduced-motion`.
- Detail page screenshot label is the generic `Screen N of M`.
- No new test runner. Verification is `bunx tsc --noEmit`, Biome on touched files, `bun run build`, one-off `bun -e` assertions for pure functions, and a visual pass at 1440, 820, 390px in light and dark.
- Package manager is Bun. Lint/format is Biome, not ESLint/Prettier.

## Review Focus

1. Project with one image and only a live site (`banana88trans`): detail page shows `Screen 1 of 1` and a single "Visit Live Site" button, no empty gallery or GitHub button. (Task 6 visual check.)
2. Single-month award entry (`2023-12`, no end): its bar must still be visible, width at least 1.4% of the axis. (Task 2 assertion.)
3. Portrait screenshot (`stockers`, `imageFit: "contain"`) in the index preview and on the detail page is letterboxed, not cropped. (Task 6 visual check.)
4. Keyboard only: Tab through the work index moves the preview exactly like hover does, and the active row is distinguishable without color alone. (Task 6 check.)
5. First and last project: Previous/Next wrap around instead of rendering a missing link. (Task 2 assertion.)
6. Long titles ("Banana88 Trans" at 56px) and the 112px detail title wrap inside their column at 390px with no horizontal page scroll. (Task 6 check.)

---

### Task 1: Branch, tokens, fonts, utilities

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx` (font imports and `<html>` className only)

**Interfaces:**
- Produces: Tailwind colors `sulfur`, `navy`, `signal` (via `--color-sulfur`, `--color-navy`, `--color-signal`); shadcn variables remapped to the palette (`--primary` = sulfur, `--primary-foreground` = navy); utilities `type-display` and `type-label`; CSS variables `--font-heading`, `--font-sans`, `--font-mono` set on `<html>`.

- [ ] **Step 1: Branch and baseline.** Run `git switch -c rebrand-belerang`, then `git add docs && git commit -m "docs: add rebrand design and plan"`. Run `bun run lint` on the untouched tree and note which files already fail, so later failures can be attributed.
- [ ] **Step 2: Read the Next.js font docs** (path in Global Constraints), specifically the `axes` and `variable` options.
- [ ] **Step 3: Swap fonts in `app/layout.tsx`.** Replace `Manrope`/`DM_Sans` with `Bricolage_Grotesque({ variable: "--font-heading", subsets: ["latin"], axes: ["wdth", "opsz"], display: "swap" })`, `Instrument_Sans({ variable: "--font-sans", ... })`, `JetBrains_Mono({ variable: "--font-mono", ... })`, and put all three `.variable` classes on `<html>`. Do not pass `weight` for the variable fonts. If the build rejects `axes` for Bricolage, drop `axes` and set `weight: "800"` (spec fallback) and record that in the commit message.
- [ ] **Step 4: Rewrite tokens in `app/globals.css`.** In `:root` and `.dark`, set `--background`, `--foreground`, `--card`, `--popover`, `--muted`, `--muted-foreground`, `--border`, `--input`, `--primary`, `--primary-foreground`, `--secondary`, `--accent`, `--ring` from the Global Constraints palette (hex values). Add `--sulfur`, `--navy`, `--signal`, expose them in `@theme inline` as `--color-sulfur`, `--color-navy`, `--color-signal`, and add `--font-mono: var(--font-mono)` mapping alongside the existing font entries. Remap `--chart-*` and `--sidebar-*` to neutral palette values (or remove) so nothing references the old emerald. Point `--ring` at signal.
- [ ] **Step 4b: Add utilities** with Tailwind v4 `@utility`: `type-display` (heading font, `font-variation-settings: "wdth" 75`, weight 800, `letter-spacing: -0.035em`) and `type-label` (mono font, `0.75rem`, uppercase, `0.08em` tracking). Keep the existing `html { scroll-behavior: smooth }`.
- [ ] **Step 5: Verify.** Run `bunx biome check --write app/globals.css app/layout.tsx`, then `bun run build`.
  Expected: build succeeds, fonts download without an `axes` error, and `grep -rn "emerald\|165\.612" app/globals.css` returns nothing.
- [ ] **Step 6: Commit** `git add app && git commit -m "feat: add Belerang tokens, fonts and type utilities"`.

---

### Task 2: Data layer (portfolio fields, career, tech, timeline geometry)

**Files:**
- Modify: `lib/portfolio-data.ts`
- Create: `lib/career-data.ts`
- Create: `lib/timeline.ts`
- Create: `lib/tech-data.ts`

**Interfaces:**
- Produces from `lib/portfolio-data.ts`: `PortfolioItem` gains `kind: string` and `summary: string`; `PORTFOLIOS` reordered to pasalin, patungin, rujukin, job-hunt-hub, fiokana, stockers, banana88trans; `getAdjacentPortfolios(slug: string): { previous: PortfolioItem; next: PortfolioItem }` wrapping around the ends.
- Produces from `lib/career-data.ts`: `type CareerKind = "work" | "education" | "award"`; `type CareerEntry = { kind: CareerKind; title: string; org: string; start: string; end?: string; periodLabel: string; description: string }` (`start`/`end` are `YYYY-MM`); `CAREER: readonly CareerEntry[]` in order Jupitr, Cahaya Solusindo, 1st-place award, Blambangan DEV, S1 education; `CAREER_HIGHLIGHT: { value: string; text: string }`.
- Produces from `lib/timeline.ts`: `timelineGeometry(entries: readonly CareerEntry[]): { ticks: { year: number; leftPct: number }[]; bars: { leftPct: number; widthPct: number }[] }`; `bars` is index-aligned with `entries`.
- Produces from `lib/tech-data.ts`: `type TechCategory = { label: string; items: string[] }`; `TECH_CATEGORIES: readonly TechCategory[]`.

- [ ] **Step 1: Write the assertion script first** at the scratchpad (not in the repo), `bun -e` one-liner below, and run it to confirm it fails with a module-not-found error:

```bash
bun -e 'import { timelineGeometry } from "./lib/timeline"; import { CAREER } from "./lib/career-data"; import { PORTFOLIOS, getAdjacentPortfolios } from "./lib/portfolio-data"; const g = timelineGeometry(CAREER); const a = getAdjacentPortfolios(PORTFOLIOS[0].slug); const z = getAdjacentPortfolios(PORTFOLIOS[PORTFOLIOS.length-1].slug); console.log(JSON.stringify({ ticks: g.ticks.map(t=>t.year), first: g.ticks[0].leftPct.toFixed(2), jupitr: [g.bars[0].leftPct.toFixed(2), g.bars[0].widthPct.toFixed(2)], award: g.bars[2].widthPct, prevOfFirst: a.previous.slug, nextOfLast: z.next.slug, order: PORTFOLIOS.map(p=>p.slug) }))'
```

- [ ] **Step 2: Implement `lib/career-data.ts`.** Entries and dates: Jupitr Agency `2025-08`→`2026-09`; PT. Cahaya Solusindo `2024-10`→`2025-06`; Indoneris award `2023-12` (no `end`); CV. Blambangan DEV `2022-02`→`2023-07`; S1 Informatics Engineering `2020-09`→`2024-02`. Titles, organizations, `periodLabel` and descriptions are copied verbatim from the `CAREER` array in `components/career-section.tsx`. `CAREER_HIGHLIGHT` = `{ value: "26,000+", text: "images converted to WebP on one client WordPress site at Jupitr Agency, cutting total media size by roughly 34%." }`.
- [ ] **Step 3: Implement `timelineGeometry` in `lib/timeline.ts`.** Month index = `year * 12 + (month - 1)`. Axis start = earliest `start`; axis end = latest `end ?? start`; span = end − start in months. `leftPct = (monthIndex(start) − axisStart) / span * 100`; `widthPct = max((monthIndex(end ?? start) − monthIndex(start)) / span * 100, 1.4)`. Ticks: one per January strictly inside the axis, `leftPct` measured the same way.
- [ ] **Step 4: Implement `lib/tech-data.ts`** by moving the category labels and item names verbatim from `TECH_CATEGORIES` in `components/tech-stack-section.tsx`, dropping every `iconPath`.
- [ ] **Step 5: Extend `lib/portfolio-data.ts`.** Add `kind` and `summary` to the type and to every entry using the Appendix table in the spec (`kind`/`summary` columns), reorder `PORTFOLIOS`, and implement `getAdjacentPortfolios` with modulo wrap-around. Leave `description`, `images`, `tech`, links and `imageFit` untouched.
- [ ] **Step 6: Run the script from Step 1.**
  Expected: `ticks` `[2021,2022,2023,2024,2025,2026]`; `first` `"5.56"`; `jupitr` `["81.94","18.06"]`; `award` `1.4`; `prevOfFirst` `"banana88trans"`; `nextOfLast` `"pasalin"`; `order` as listed in Interfaces.
- [ ] **Step 7: Verify types and lint.** `bunx tsc --noEmit` passes for the new files (old components still reference the old `TECH_CATEGORIES` locally and are unaffected); `bunx biome check --write lib/`.
- [ ] **Step 8: Commit** `git add lib && git commit -m "feat: add career, tech and timeline data modules and project kind/summary"`.

---

### Task 3: WorkIndex with hover and focus preview

**Files:**
- Create: `components/work-index.tsx`

**Interfaces:**
- Consumes: `PortfolioItem` from `lib/portfolio-data.ts`.
- Produces: `export function WorkIndex({ items }: { items: readonly PortfolioItem[] })`, a client component (`"use client"`).

- [ ] **Step 1: Implement `WorkIndex`.** Local state `active` (index, default `0`). Layout: below `lg` a single column; at `lg` a two-column grid `minmax(0,1fr) 380px`, gap 48px.
  - Left: one `next/link` `Link` to `/portfolio/${slug}` per item, `border-b border-border`, `grid-cols-[1fr_auto]`. Title uses `type-display`, `text-[56px] leading-[0.95]` (smaller below `sm`, e.g. `text-4xl`); `kind` uses `type-label`. Below `lg` each row also shows a 72×54 thumbnail (`next/image`, `object-cover`, honoring `imageFit`). `onMouseEnter` and `onFocus` set `active` to the row's index.
  - Active row: `bg-sulfur text-navy`; inactive: transparent. Row padding `py-5 px-3`.
  - Right (`hidden lg:block`, `sticky top-8`): a 4:3 frame (`bg-muted border border-border rounded-sm overflow-hidden`) containing the active item's `next/image` with `fill`, `sizes="380px"`, `object-top`, and `object-cover` or `object-contain` per `imageFit`; below it the title (`type-display text-4xl`), `summary` (16px), and `tech.join(" · ")` in `font-mono text-[13px] text-muted-foreground`.
  - Preview crossfade: give the preview wrapper `key={items[active].slug}` and classes `animate-in fade-in duration-150 motion-reduce:animate-none` (from `tw-animate-css`). First item image gets `priority`.
- [ ] **Step 2: Verify.** `bunx tsc --noEmit` and `bunx biome check --write components/work-index.tsx` pass. (Behavior is checked visually in Task 6, once the page is composed.)
- [ ] **Step 3: Commit** `git add components/work-index.tsx && git commit -m "feat: add WorkIndex with hover and focus preview"`.

---

### Task 4: ExperienceTimeline and StackMatrix

**Files:**
- Create: `components/experience-timeline.tsx`
- Create: `components/stack-matrix.tsx`

**Interfaces:**
- Consumes: `CareerEntry`, `CAREER_HIGHLIGHT` (`lib/career-data.ts`); `timelineGeometry` (`lib/timeline.ts`); `TechCategory` (`lib/tech-data.ts`).
- Produces: `export function ExperienceTimeline({ entries }: { entries: readonly CareerEntry[] })` and `export function StackMatrix({ categories }: { categories: readonly TechCategory[] })`, both server components.

- [ ] **Step 1: Implement `ExperienceTimeline`.** Call `timelineGeometry(entries)` once. Render a year-label row (labels absolutely positioned at each tick's `leftPct`, mono 12px, `text-muted-foreground`) aligned with the track column, then one row per entry: `lg:grid-cols-[230px_minmax(0,1fr)]`, `gap-7`, `py-5`, `border-b border-border`. Left cell: kind (`type-label text-muted-foreground`), title (`type-display text-[28px] leading-none`), organization (15px, muted). Right cell: a 30px-high `relative` track (`aria-hidden`) holding one 1px `bg-border` vertical line per tick and one absolutely positioned bar (`top-[3px] bottom-[3px]`, `left`/`width` from `bars[i]`, `border-[1.5px] border-foreground rounded-[2px]`); bar fill by kind: work `bg-sulfur`, education `bg-muted`, award `bg-foreground`. Under the track: `periodLabel` (mono 12px, muted) and `description` (16px, `max-w-[640px]`, `text-pretty`). Below the list: `CAREER_HIGHLIGHT.value` in `type-display text-7xl` next to `CAREER_HIGHLIGHT.text`.
- [ ] **Step 2: Implement `StackMatrix`.** A grid of 4 columns at `lg`, 2 below (`gap-x-8 gap-y-10`). Each category: `border-t-[3px] border-foreground pt-3`, label in `type-label`, items as a `ul` (no bullets, `gap-1.5`, 17px). Append one extra cell with `border-t-[3px] border-sulfur`, label `Lately`, text `Headless WordPress with Faust.js and Sanity, and RAG pipelines on pgvector.`
- [ ] **Step 3: Verify.** `bunx tsc --noEmit` and `bunx biome check --write components/experience-timeline.tsx components/stack-matrix.tsx` pass.
- [ ] **Step 4: Commit** `git add components && git commit -m "feat: add ExperienceTimeline and StackMatrix"`.

---

### Task 5: SiteShell, sidebars, mobile tab bar

**Files:**
- Create: `components/site-shell.tsx`
- Create: `components/home-sidebar.tsx`
- Create: `components/project-sidebar.tsx`
- Create: `components/mobile-tab-bar.tsx`
- Modify: `components/toggle-mode.tsx` (accept a `className` prop merged with `cn`)

**Interfaces:**
- Consumes: `PortfolioItem`; `ToggleMode`.
- Produces: `type TabItem = { href: string; label: string; external?: boolean }`; `export function SiteShell({ sidebar, tabs, children }: { sidebar: React.ReactNode; tabs?: TabItem[]; children: React.ReactNode })`; `export function HomeSidebar()`; `export function ProjectSidebar({ project }: { project: PortfolioItem })`; `export function MobileTabBar({ items }: { items: TabItem[] })`; `ToggleMode({ className?: string })`.

- [ ] **Step 1: `SiteShell`.** Root `min-h-dvh lg:grid lg:grid-cols-[400px_minmax(0,1fr)]`. `<aside className="bg-sulfur text-navy">` wrapping `<div className="lg:sticky lg:top-0 lg:h-dvh p-6 lg:p-10 flex flex-col justify-between gap-10">{sidebar}</div>`. `<main id="main" className="min-w-0 px-4 py-10 lg:px-16 lg:py-14 pb-28 lg:pb-20">`. Render `MobileTabBar` only when `tabs` is given.
- [ ] **Step 2: `MobileTabBar`.** `nav` with `aria-label="Sections"`, `fixed inset-x-0 bottom-0 z-40 lg:hidden`, `bg-sulfur text-navy`, 4-column grid, each item a link at least 56px tall with `type-label`, bottom padding `env(safe-area-inset-bottom)`. External items open in a new tab with `rel="noopener noreferrer"`.
- [ ] **Step 3: `HomeSidebar`.** Top group: wordmark link to `/` ("Widi" / "Diky" on two lines, `type-display`, `text-[88px] lg:text-[132px] leading-[0.82]`), then `Fullstack & mobile developer in Banyuwangi, East Java.` (20px, medium weight), then `8°13′S 114°22′E` in `type-label`. Middle group (visible at `lg` only): vertical nav in `type-display text-[44px] leading-none` with links `#work` Work, `#experience` Experience, `#stack` Stack; hover underline `decoration-[0.12em] underline-offset-[0.1em]`. Bottom group: 56px avatar (`/avatar.webp`, rounded-full), `ToggleMode` styled as a 44px circle with a navy border and navy icon, GitHub link (outlined) and LinkedIn link (navy fill, sulfur text) to the URLs already in `components/footer.tsx`, and `© {year} Widi Diky` in 11px mono.
- [ ] **Step 4: `ProjectSidebar`.** Top: link `← Widi Diky / Work` to `/#work` (`type-label`), then `project.kind` (`type-label`), then the title as `<h1>` in `type-display`, `text-6xl lg:text-[112px] leading-[0.85]`, `break-words`. Bottom: label `Stack`, chips from `project.tech` (`type-label`-less 13px mono, `border border-navy rounded-[3px] px-2.5 py-1.5`), then links in new tabs: `View on GitHub ↗` when `github` exists (navy fill, sulfur text) and `Visit Live Site ↗` when `site` exists (outlined; navy fill if there is no GitHub link).
- [ ] **Step 5: Verify.** `bunx tsc --noEmit` and `bunx biome check --write components/` on the five touched files pass.
- [ ] **Step 6: Commit** `git add components && git commit -m "feat: add SiteShell, sidebars and mobile tab bar"`.

---

### Task 6: Compose pages, update layout, visual verification

**Files:**
- Modify: `app/layout.tsx` (remove `Navbar`, `Footer` usage and imports)
- Modify: `app/page.tsx`
- Modify: `app/portfolio/[slug]/page.tsx`

**Interfaces:**
- Consumes: everything from Tasks 2–5.
- Produces: the finished pages.

- [ ] **Step 1: Layout.** In `app/layout.tsx` keep the JSON-LD `<script>`, `ThemeProvider` and `Analytics`; render `{children}` directly (no `Navbar`/`Footer`). Metadata and JSON-LD content are not edited.
- [ ] **Step 2: Home page.** `app/page.tsx` renders `<SiteShell sidebar={<HomeSidebar />} tabs={[{href:"#work",label:"Work"},{href:"#experience",label:"Career"},{href:"#stack",label:"Stack"},{href:"https://github.com/widiarchivedev12",label:"GitHub",external:true}]}>` with, in order:
  1. Intro `<section>`: paragraph (`text-[28px] lg:text-[40px] leading-[1.2] font-medium text-balance`) reading `Web, mobile and AI apps, built end to end. Working professionally since 2022, lately on RAG tools that cite their sources.`, then a mono 13px muted line `3 companies · S1 Informatika, STIKOM PGRI Banyuwangi · 1st place, Indoneris National IT Competition 2023`.
  2. `#work` section (`scroll-mt-8`, `mt-24`): header row with `type-label` `Selected work` on the left and `7 projects` (count from `PORTFOLIOS.length`, plus ` · hover to preview` only at `lg`) on the right, `border-b border-foreground pb-3.5`; then `<WorkIndex items={PORTFOLIOS} />`.
  3. `#experience` section: same header pattern, `Experience` and `Sep 2020 – Sep 2026`; then `<ExperienceTimeline entries={CAREER} />`.
  4. `#stack` section: header `Stack` and `What I reach for`; then `<StackMatrix categories={TECH_CATEGORIES} />`.
  5. Contact: `border-t border-foreground pt-8`, `type-label` `Contact`, two large `type-display` links (`text-6xl lg:text-[96px]`) `GitHub ↗` and `LinkedIn ↗` with a yellow underline on hover (`decoration-sulfur`).
- [ ] **Step 3: Detail page.** Rewrite `app/portfolio/[slug]/page.tsx` to use `<SiteShell sidebar={<ProjectSidebar project={project} />}>` (no tab bar). Content: description first sentence-block as the statement (`text-[28px] lg:text-[40px] leading-[1.2] font-medium text-balance`) using `project.description`; then for each of `project.images` a header row (`type-label`: `Screen N of M`, with `border-b border-foreground pb-3.5`) and a 16:10 frame with `next/image` (`fill`, `object-top`, `object-cover` or `object-contain` per `imageFit`, `priority` on the first), alt text `${title} screenshot N`; then a Previous/Next `nav` (`aria-label="More projects"`) built from `getAdjacentPortfolios(slug)`. Keep `generateStaticParams`, `generateMetadata`, `notFound()` exactly as they are.
- [ ] **Step 4: Verify build.** `bunx biome check --write app/` then `bun run build`.
  Expected: build succeeds and prerenders `/` plus one page per slug (7).
- [ ] **Step 5: Visual pass.** Start `bun run dev` (use the `run` skill, or `agent-browser` for screenshots). Check at 1440, 820 and 390px, each in light and dark (toggle with the sidebar button):
  - Home: sidebar is sulfur and sticks while content scrolls (≥1024); tab bar appears below 1024 and does not cover the Contact links; no horizontal page scroll; no clipped text; Work, Experience, Stack anchors scroll correctly.
  - Hover a Work row: preview updates with a short fade; **press Tab through the rows**: preview updates identically and the active row is visible by its filled background (Review Focus 4). `stockers` preview shows the whole portrait screenshot, uncropped (Review Focus 3).
  - Timeline: five bars at the right positions (Jupitr ends at the right edge, award is a thin marker, education is the longest and neutral), year lines at 2021–2026.
  - `/portfolio/banana88trans`: sidebar shows `Visit Live Site ↗` only; content shows exactly `Screen 1 of 1` and one image (Review Focus 1). `/portfolio/pasalin`: two screens, Previous shows Banana88 Trans, Next shows Patungin. `/portfolio/banana88trans` Next shows Pasalin (Review Focus 5).
  - 390px: "Banana88 Trans" in the index and `Banana88 Trans`/`Job Hunt Hub` detail titles wrap inside the viewport (Review Focus 6).
  - Light mode: no yellow text on paper anywhere; focus rings visible on links in both themes.
  Fix anything found, then re-check only the fixed item.
- [ ] **Step 6: Commit** `git add app && git commit -m "feat: compose Belerang home and project pages"`.

---

### Task 7: Remove old components and unused dependencies

**Files:**
- Delete: `components/about-section.tsx`, `components/career-section.tsx`, `components/hero-section.tsx`, `components/navbar.tsx`, `components/footer.tsx`, `components/portfolio-grid.tsx`, `components/portfolio-section.tsx`, `components/section-animate.tsx`, `components/tech-stack-section.tsx`, `components/ui/timeline-steps.tsx`
- Modify: `package.json`, `bun.lock`

- [ ] **Step 1: Confirm nothing references them.** Run Grep for each module name across `app/`, `components/`, `lib/`; expected: only the files being deleted reference each other. Also Grep for `dropdown-menu`, `card`, `button` imports to decide whether `components/ui/dropdown-menu.tsx` and `components/ui/card.tsx` are now unused; delete only those with zero importers (leave `button.tsx` and `toggle.tsx`).
- [ ] **Step 2: Delete the files** listed above plus any unused `ui/` files found in Step 1.
- [ ] **Step 3: Remove unused dependencies.** Grep `app components lib` for `framer-motion`, `simple-icons`, `TagCloud`, `@remixicon/react`, `radix-ui`. For each with zero imports run `bun remove <name>` (expected: `TagCloud` and `simple-icons`, and `framer-motion` if nothing imports it; keep `@remixicon/react` and `radix-ui` while `toggle-mode.tsx` and `ui/` use them).
- [ ] **Step 4: Final verification.** `bun run lint` (no new failures versus the Task 1 baseline), `bunx tsc --noEmit`, `bun run build` all succeed; rerun the Task 6 visual pass on `/` at 1440 and 390 in both themes to confirm nothing depended on a removed file.
- [ ] **Step 5: Commit** `git add -A && git commit -m "chore: remove old sections and unused dependencies"`.
