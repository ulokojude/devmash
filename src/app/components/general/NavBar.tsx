"use client";

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation";


const tabs = [
  { label: "Overview", href: "/ulokojude" },
  { label: "Repositories", href: "/ulokojude/repos", count: 44 },
  { label: "Follows", href: "/ulokojude/repos" },
  // { label: "Projects", href: "/ulokojude/projects" },
  // { label: "Packages", href: "/ulokojude/packages" },
  // { label: "Stars", href: "/follow?username=ulokojude&tab=followers", count: 9 },
];

export default function Navbar() {
  const pathname = usePathname();
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-neutral-800 bg-[#0d1117] text-white">
      <div className="w-full px-3 sm:px-5">
        {/* Top bar: wordmark flush left */}
        <div className="flex h-14 items-center gap-3">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-white hover:text-neutral-300"
          >
            DevMash
          </Link>
          <span className="text-sm font-semibold text-neutral-300">
            ulokojude
          </span>
        </div>

        {/* Bottom tabs: 5 options flush left, scrollable on small screens */}
        <nav
          aria-label="Profile navigation"
          className="-mb-px flex items-center gap-1 overflow-x-auto no-scrollbar sm:gap-2"
        >
          {tabs.map((tab) => {
            const baseHref = tab.href.split("?")[0];
            const isActive = pathname === baseHref;

            return (
              <Link
                key={tab.label}
                href={tab.href}
                className={`flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2.5 text-sm whitespace-nowrap transition ${
                  isActive
                    ? "border-[#f78166] font-semibold text-white"
                    : "border-transparent text-neutral-400 hover:border-neutral-700 hover:text-neutral-200"
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === "number" && (
                  <span className="rounded-full bg-neutral-800 px-2 py-0.5 text-xs font-medium text-neutral-300">
                    {tab.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

