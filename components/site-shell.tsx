import type { ReactNode } from "react";
import { MobileTabBar, type TabItem } from "@/components/mobile-tab-bar";

export function SiteShell({
  sidebar,
  tabs,
  children,
}: {
  sidebar: ReactNode;
  tabs?: TabItem[];
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[400px_minmax(0,1fr)]">
      <aside className="bg-sulfur text-navy">
        <div className="flex flex-col justify-between gap-10 p-6 lg:sticky lg:top-0 lg:h-dvh lg:p-10">
          {sidebar}
        </div>
      </aside>
      <main
        id="main"
        className="min-w-0 px-4 py-10 pb-28 lg:px-16 lg:py-14 lg:pb-20"
      >
        {children}
      </main>
      {tabs ? <MobileTabBar items={tabs} /> : null}
    </div>
  );
}
