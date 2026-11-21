"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Logo, Avatar, Spark } from "./ds";

type Side = "applicant" | "recruiter";

const navs: Record<Side, { label: string; href: string }[]> = {
  applicant: [
    { label: "Home", href: "/home" },
    { label: "Jobs", href: "/jobs" },
    { label: "Tracker", href: "/tracker" },
    { label: "Messages", href: "/messages" },
    { label: "Career", href: "/career" },
  ],
  recruiter: [
    { label: "Home", href: "/recruiter" },
    { label: "Candidates", href: "/recruiter/candidates" },
    { label: "Tracker", href: "/recruiter/tracker" },
    { label: "Tests", href: "/recruiter/tests" },
    { label: "Messages", href: "/recruiter/messages" },
  ],
};

export function TopBar({ side = "applicant" }: { side?: Side }) {
  const path = usePathname();
  const links = navs[side];
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-ink-200">
      <div className="max-w-[1440px] mx-auto px-6 h-14 flex items-center gap-6">
        <Logo />
        <nav className="flex items-center gap-1">
          {links.map((l) => {
            const active = path === l.href || path.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`px-3 py-4 text-[14px] font-medium border-b-2 -mb-px ${
                  active
                    ? "text-ink-900 border-ink-900"
                    : "text-ink-600 border-transparent hover:text-ink-900"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex-1" />
        <input
          placeholder={side === "applicant" ? "Search roles, skills, companies" : "Search candidates, skills"}
          className="hidden md:block w-72 h-9 rounded-md border border-ink-200 bg-white px-3 text-body placeholder:text-ink-400 focus:outline-none focus:border-ink-900"
        />
        <Link href={side === "applicant" ? "/career" : "/recruiter/messages"} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-100 text-brand-700 text-small font-medium">
          <Spark size={12} /> Ask AI
        </Link>
        {side === "recruiter" && <Button variant="primary" size="sm" href="/recruiter/post">Post job</Button>}
        <Link href="/settings" className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-ink-100" aria-label="Settings">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>
        </Link>
        <Link href={side === "applicant" ? "/profile" : "/recruiter/profile"}>
          <Avatar initials="KK" />
        </Link>
      </div>
    </header>
  );
}
