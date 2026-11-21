import Link from "next/link";
import { TopBar } from "@/components/nav";
import { Card, VerifiedTick, JobBadges, Button, FilterChip, Bookmark } from "@/components/ds";
import { jobs } from "@/lib/data";

export default function JobsListing() {
  return (
    <div className="min-h-screen">
      <TopBar side="applicant" />
      <div className="max-w-[1440px] mx-auto px-20 py-8 grid grid-cols-[260px_1fr] gap-6">
        <aside className="bg-white border border-ink-200 rounded-lg p-5 h-fit sticky top-20 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-h3">Filters</h3>
            <span className="text-small text-ink-600">Clear all</span>
          </div>
          <div>
            <div className="text-small text-ink-600 mb-2">Role</div>
            <select className="w-full h-9 rounded-md border border-ink-200 bg-white px-3 text-body">
              <option>Product / UX Design</option>
            </select>
          </div>
          <div>
            <div className="text-small text-ink-600 mb-2">Experience</div>
            <select className="w-full h-9 rounded-md border border-ink-200 bg-white px-3 text-body">
              <option>0–2 yrs</option>
            </select>
          </div>
          <div>
            <div className="text-small text-ink-600 mb-2">Pay</div>
            <div className="h-1 rounded-full bg-ink-200 relative mt-3">
              <div className="h-full rounded-full bg-brand-700 mx-6" />
              <div className="absolute top-1/2 -translate-y-1/2 left-5 w-4 h-4 bg-white border-[1.5px] border-brand-700 rounded-full" />
              <div className="absolute top-1/2 -translate-y-1/2 right-5 w-4 h-4 bg-white border-[1.5px] border-brand-700 rounded-full" />
            </div>
            <div className="flex justify-between text-small text-ink-600 mt-2">
              <span>₹10k/mo</span><span>₹40k/mo</span>
            </div>
          </div>
          <div>
            <div className="text-small text-ink-600 mb-2">Work mode</div>
            <div className="space-y-2">
              {[["Remote", true], ["Hybrid", true], ["On-site", false]].map(([l, on]) => (
                <label key={l as string} className="flex items-center gap-2 text-body cursor-pointer">
                  <span className={`w-4 h-4 rounded flex items-center justify-center ${on ? "bg-brand-700" : "border border-ink-400"}`}>
                    {on && <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 5 L4 8 L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </span>
                  {l}
                </label>
              ))}
            </div>
          </div>
          <div>
            <div className="text-small text-ink-600 mb-2">Posted within</div>
            <div className="flex gap-1.5">
              <FilterChip>24h</FilterChip><FilterChip selected>7 days</FilterChip><FilterChip>30 days</FilterChip>
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-ink-100">
            <span className="text-body">Hide applied jobs</span>
            <div className="w-9 h-5 rounded-full bg-brand-700 p-0.5"><div className="w-4 h-4 rounded-full bg-white ml-auto" /></div>
          </div>
        </aside>

        <section>
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <h1 className="text-h1">Product design jobs</h1>
              <p className="text-body text-ink-600 mt-1">248 jobs from verified companies · every job shows experience, pay, mode and location</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-small text-ink-600">Sort</span>
              <select className="h-9 rounded-md border border-ink-200 bg-white px-3 text-body">
                <option>Most relevant</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-5 items-center">
            {["Product / UX Design", "0–2 yrs", "₹10k–40k/mo", "Remote", "Hybrid", "Last 7 days"].map((f) => (
              <FilterChip key={f} selected>{f}</FilterChip>
            ))}
            <span className="text-small text-ink-900 underline cursor-pointer">Clear all</span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {jobs.map((j) => (
              <Card key={j.id} className="p-4 hover:border-ink-400 transition-colors h-full flex flex-col gap-3 relative">
                <button type="button" className="absolute top-4 right-4" aria-label="Save job"><Bookmark /></button>
                <Link href={`/jobs/${j.id}`} className="block space-y-2 pr-7">
                  <div className="text-body font-semibold leading-tight">{j.title}</div>
                  <div className="flex items-center gap-1.5 text-small text-ink-600">
                    <span className="w-4 h-4 rounded-sm bg-ink-100 flex items-center justify-center text-[9px] font-medium text-ink-600">{j.companyInit}</span>
                    {j.company} <VerifiedTick size={12} />
                  </div>
                  <div className="pt-1"><JobBadges yoe={j.yoe} pay={j.pay} mode={j.mode} location={j.location} /></div>
                </Link>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="flex items-center gap-1.5 text-small text-ink-600">
                    <ApplicantsIcon /> {j.applied} applied
                  </div>
                  <Button size="sm" variant="brand" href={`/jobs/${j.id}/apply`}>Apply</Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-2">
            <span className="flex-1 text-small text-ink-600">Showing 1–9 of 248</span>
            <Button size="sm" variant="ghost">Previous</Button>
            <Button size="sm" variant="brand">1</Button>
            <Button size="sm" variant="ghost">2</Button>
            <Button size="sm" variant="ghost">3</Button>
            <span className="text-small text-ink-400">…</span>
            <Button size="sm" variant="ghost">28</Button>
            <Button size="sm" variant="secondary">Next</Button>
          </div>
        </section>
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
