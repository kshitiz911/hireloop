import Link from "next/link";
import { TopBar } from "@/components/nav";
import { Button, Card, StatusChip, VerifiedTick, Spark, JobBadges, Bookmark } from "@/components/ds";
import { jobs } from "@/lib/data";

export default function Home() {
  const attention = [
    { status: "Interview", line: "Zeplin Labs moved you to Interview · Thu, 22 Nov, 4:00 PM", action: "Add to calendar", variant: "primary" as const, href: "/tracker" },
    { status: "Viewed", line: "Northwind Fintech viewed your application · 2h ago", action: null, variant: "primary" as const, href: "/tracker" },
    { status: "On hold", line: "Orbit HR: no update in 14 days · likely closed in 7 days", action: "Follow up", variant: "secondary" as const, href: "/tracker" },
  ];
  const picks = jobs.slice(0, 4);
  const closing = [
    { id: "campusly-ux-research", title: "UX Research Intern", company: "Campusly", when: "Closes tomorrow" },
    { id: "ledgerly-ds", title: "Design Systems Designer", company: "Ledgerly", when: "Closes in 3 days" },
  ];
  const news = [
    ["Design teams add \"AI product designer\" as a new role level", "Hireloop Digest · 2h"],
    ["Portfolio reviews: what hiring managers skim in 30 seconds", "Hireloop Digest · 5h"],
    ["Stipends for design interns in Bengaluru rise this quarter", "Hireloop Data · 1d"],
  ];

  return (
    <div className="min-h-screen">
      <TopBar side="applicant" />
      <div className="max-w-[1440px] mx-auto px-20 py-8 grid grid-cols-[1fr_360px] gap-6">
        <main className="space-y-6">
          <div>
            <h1 className="text-h1">
              Good evening, <span className="text-brand-700">Ananya</span>
            </h1>
            <p className="text-body text-ink-600 mt-1">3 of your applications moved this week. Here's what needs you.</p>
            <div className="flex flex-wrap gap-2 mt-4">
              <StatusChip status="Applied" label="Applied · 12" />
              <StatusChip status="Viewed" label="Viewed · 4" />
              <StatusChip status="Screening" label="Screening · 2" />
              <StatusChip status="Interview" label="Interview · 1" />
            </div>
          </div>

          <Card className="p-5 border-brand-200">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-h3">Needs your attention</h2>
              <Link href="/tracker" className="text-small text-ink-600 hover:underline">Open tracker</Link>
            </div>
            <div className="divide-y divide-ink-100">
              {attention.map((a, i) => (
                <div key={i} className="flex items-center gap-3 py-3">
                  <StatusChip status={a.status} />
                  <p className="flex-1 text-body">{a.line}</p>
                  {a.action && <Button size="sm" variant={a.variant} href={a.href}>{a.action}</Button>}
                </div>
              ))}
            </div>
          </Card>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-h3">Jobs for you · based on your profile</h2>
              <Link href="/jobs" className="text-small text-ink-600 hover:underline">See all 248</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {picks.map((j) => (
                <Card key={j.id} className="p-4 hover:border-ink-400 transition-colors h-full flex flex-col gap-3 relative">
                  <button type="button" className="absolute top-4 right-4" aria-label="Save job"><Bookmark /></button>
                  <Link href={`/jobs/${j.id}`} className="block space-y-3 pr-7">
                    <div>
                      <div className="text-body font-semibold">{j.title}</div>
                      <div className="flex items-center gap-1.5 text-small text-ink-600 mt-0.5">
                        <span className="w-4 h-4 rounded-sm bg-ink-100 flex items-center justify-center text-[9px] font-medium text-ink-600">{j.companyInit}</span>
                        {j.company} <VerifiedTick size={12} />
                      </div>
                    </div>
                    <JobBadges yoe={j.yoe} pay={j.pay} mode={j.mode} location={j.location} />
                  </Link>
                  <div className="mt-auto flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1.5 text-small text-ink-600">
                      <ApplicantsIcon /> {j.applied} applied
                    </div>
                    <Button size="sm" variant="brand" href={`/jobs/${j.id}/apply`}>Apply</Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <Card className="p-5">
            <h2 className="text-h3 mb-3">Closing soon</h2>
            <div className="divide-y divide-ink-100">
              {closing.map((c) => (
                <div key={c.id} className="flex items-center gap-3 py-3">
                  <div className="flex-1">
                    <div className="text-body font-medium">{c.title}</div>
                    <div className="text-small text-ink-600">{c.company}</div>
                  </div>
                  <span className="text-small text-warning-600 font-medium">{c.when}</span>
                  <Button size="sm" variant="secondary" href={`/jobs/${c.id}`}>View</Button>
                </div>
              ))}
            </div>
          </Card>
        </main>

        <aside className="space-y-4">
          <Card className="p-5 space-y-3" tinted>
            <h3 className="text-h3">Profile 80% complete</h3>
            <div className="h-1.5 rounded-full bg-brand-200 overflow-hidden">
              <div className="h-full bg-brand-700" style={{ width: "80%" }} />
            </div>
            <p className="text-small text-ink-600">Add a prompt card so recruiters get to know you faster.</p>
            <Button variant="brand" href="/profile" className="w-full">Add prompt card</Button>
          </Card>

          <Card className="p-5 space-y-3">
            <div className="flex items-center gap-2"><Spark /><h3 className="text-h3">AI &amp; hiring news</h3></div>
            {news.map(([t, m]) => (
              <div key={t} className="pt-3 border-t border-ink-100 first:border-t-0 first:pt-0">
                <div className="text-body font-medium leading-snug">{t}</div>
                <div className="text-small text-ink-400 mt-0.5">{m}</div>
              </div>
            ))}
          </Card>

          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-h3">From creators</h3>
              <span className="text-small text-ink-600">See all</span>
            </div>
            <div className="space-y-4">
              {[
                ["RS", "Rhea Shah", "Senior Product Designer", "How I got 3 interview calls with a 2-project portfolio", "5 min read · 1.2k saves"],
                ["VK", "Vikram K.", "Design Manager, hiring", "What I look for in an intern assignment (and what I skip)", "4 min read · 860 saves"],
              ].map(([ini, name, role, title, meta]) => (
                <div key={name} className="pt-3 border-t border-ink-100 first:border-t-0 first:pt-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-7 h-7 rounded-full bg-ink-100 flex items-center justify-center text-small text-ink-600 font-medium">{ini}</div>
                    <div>
                      <div className="text-small font-medium leading-tight">{name}</div>
                      <div className="text-small text-ink-600 leading-tight">{role}</div>
                    </div>
                  </div>
                  <div className="text-body font-medium leading-snug">{title}</div>
                  <div className="text-small text-ink-400 mt-0.5">{meta}</div>
                </div>
              ))}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function ApplicantsIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
