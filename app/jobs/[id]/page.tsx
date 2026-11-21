import Link from "next/link";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/nav";
import { Button, Card, VerifiedTick, Spark, JobBadges, Bookmark, DotsMenu } from "@/components/ds";
import { jobs, zeplinInfo } from "@/lib/data";

export default async function JobPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = jobs.find((j) => j.id === id);
  if (!job) notFound();

  // horizontal 6-step tracker
  const steps = ["Applied", "Application review", "Portfolio call", "Assignment", "Founder chat", "Offer"];
  const similar = jobs.filter((j) => j.id !== job.id).slice(0, 2);
  const more = jobs.filter((j) => j.id !== job.id && j.company === "Zeplin Labs").slice(0, 2);

  return (
    <div className="min-h-screen">
      <TopBar side="applicant" />
      <div className="max-w-[1440px] mx-auto px-20 py-6">
        <div className="text-small text-ink-600 mb-4">
          <Link href="/jobs" className="hover:underline">Jobs</Link> / Product design / {job.title}
        </div>
        <div className="grid grid-cols-[1fr_360px] gap-6">
          <main className="space-y-4">
            <Card className="p-6 space-y-4 relative">
              <button className="absolute top-5 right-5" aria-label="More"><DotsMenu /></button>
              <div>
                <h1 className="text-h1">{job.title}</h1>
                <div className="mt-2 flex items-center gap-2 text-body text-ink-600">
                  <span className="w-5 h-5 rounded-sm bg-ink-100 flex items-center justify-center text-small font-medium">{job.companyInit}</span>
                  {job.company} <VerifiedTick />
                </div>
              </div>
              <JobBadges yoe={job.yoe} pay={job.pay} mode={job.mode} location={job.location} />
              <p className="text-small text-ink-600">6-month internship · Posted {job.posted} · Recruiter active today · {job.applied} applied</p>
              <div className="flex items-center gap-2 pt-2">
                <Button variant="brand" href={`/jobs/${job.id}/apply`}>Apply now</Button>
                <Button variant="secondary">Save</Button>
                <Button variant="secondary">Share</Button>
              </div>
            </Card>

            <Card className="p-5 bg-brand-100 border-brand-200 space-y-2">
              <div className="flex items-center gap-2"><Spark /><span className="text-small text-brand-700 font-medium">AI summary</span></div>
              <ul className="text-body text-ink-900 space-y-1.5 list-disc pl-5">
                <li>Own end-to-end flows for a B2B analytics dashboard, from research to hi-fi</li>
                <li>Must have: Figma, a portfolio with 2+ case studies, basic design systems</li>
                <li>Nice to have: prototyping in Framer or code, data-heavy UI experience</li>
                <li>3 rounds: portfolio review, 48-hour assignment, founder chat</li>
                <li>PPO possible after 6 months, based on performance</li>
              </ul>
            </Card>

            <Card className="p-6 space-y-5">
              {[
                { t: "What you'll do", bullets: ["Design new features for our analytics dashboard with the founding designer", "Turn customer interviews into flows, wireframes and hi-fi screens", "Contribute components to our design system in Figma", "Ship with engineers and review what goes live"] },
                { t: "Must-haves", bullets: ["Strong Figma skills, auto layout and components", "Portfolio with at least 2 case studies showing process", "Clear written communication"] },
                { t: "Nice-to-haves", bullets: ["Prototyping in Framer or front-end basics", "Experience with dashboards, tables or B2B tools"] },
                { t: "Perks", bullets: ["₹25k/month stipend · Remote, flexible hours", "Laptop provided · Certificate and PPO track"] },
              ].map((s) => (
                <div key={s.t}>
                  <div className="text-h3 mb-2">{s.t}</div>
                  <ul className="text-body text-ink-600 space-y-1 list-disc pl-5">
                    {s.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </Card>

            <Card className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-h3">Your application</h2>
                <span className="text-small text-success-700">Replies in ~3 days</span>
              </div>
              <p className="text-body text-ink-600 -mt-2">Not applied yet</p>
              <div className="flex items-start gap-0 pt-2">
                {steps.map((s, i) => (
                  <div key={s} className="flex-1 flex flex-col items-center relative">
                    {i > 0 && <div className="absolute left-0 top-3 right-1/2 h-px bg-ink-200" />}
                    {i < steps.length - 1 && <div className="absolute right-0 top-3 left-1/2 h-px bg-ink-200" />}
                    <div className="w-6 h-6 rounded-full border-[1.5px] border-ink-300 bg-white relative z-10" />
                    <div className="text-small text-ink-400 mt-2 text-center px-1">{s}</div>
                  </div>
                ))}
              </div>
              <p className="text-small text-ink-600 bg-ink-50 rounded-md px-3 py-2">Apply to start tracking. Every stage update from Zeplin shows up here live.</p>
            </Card>

            {more.length > 0 && (
              <section>
                <h2 className="text-h2 mb-3">More jobs at {job.company}</h2>
                <div className="grid grid-cols-2 gap-4">
                  {more.map((j) => (
                    <Card key={j.id} className="p-4 hover:border-ink-400 h-full flex flex-col gap-2 relative">
                      <button className="absolute top-4 right-4" aria-label="Save"><Bookmark /></button>
                      <Link href={`/jobs/${j.id}`} className="pr-7">
                        <div className="text-body font-semibold">{j.title}</div>
                        <div className="text-small text-ink-600 mb-2">{j.company}</div>
                        <JobBadges yoe={j.yoe} pay={j.pay} mode={j.mode} location={j.location} />
                      </Link>
                      <div className="mt-auto flex justify-end pt-2">
                        <Button size="sm" variant="brand" href={`/jobs/${j.id}/apply`}>Apply</Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="text-h2 mb-3">Similar jobs in product design</h2>
              <div className="grid grid-cols-2 gap-4">
                {similar.map((j) => (
                  <Card key={j.id} className="p-4 hover:border-ink-400 h-full flex flex-col gap-2 relative">
                    <button className="absolute top-4 right-4" aria-label="Save"><Bookmark /></button>
                    <Link href={`/jobs/${j.id}`} className="pr-7">
                      <div className="text-body font-semibold">{j.title}</div>
                      <div className="text-small text-ink-600 mb-2">{j.company}</div>
                      <JobBadges yoe={j.yoe} pay={j.pay} mode={j.mode} location={j.location} />
                    </Link>
                    <div className="mt-auto flex justify-end pt-2">
                      <Button size="sm" variant="brand" href={`/jobs/${j.id}/apply`}>Apply</Button>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          </main>

          <aside className="space-y-4">
            <Card className="p-5 space-y-3">
              <h3 className="text-h3">About {job.company}</h3>
              <p className="text-body text-ink-600">{zeplinInfo.about}</p>
              {[
                ["Size", zeplinInfo.size],
                ["Stage", zeplinInfo.stage],
                ["Verified", zeplinInfo.verified],
                ["Response time", `${zeplinInfo.avgResponseDays} · ${zeplinInfo.responseRate}`],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between text-small">
                  <span className="text-ink-600">{k}</span><span className="font-medium">{v}</span>
                </div>
              ))}
              <Button variant="secondary" className="w-full">View company</Button>
              <Button variant="brand" className="w-full">Message recruiter</Button>
            </Card>

            <Card className="p-5 space-y-2 border-brand-300 bg-brand-100">
              <div className="flex items-center gap-2 text-brand-700 font-medium text-body"><Spark /> Your match: Strong</div>
              <div className="text-small text-success-700">✓ Figma, design systems — in your profile</div>
              <div className="text-small text-success-700">✓ 2 case studies in portfolio</div>
              <div className="text-small text-warning-600">! No data-heavy UI project yet</div>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
