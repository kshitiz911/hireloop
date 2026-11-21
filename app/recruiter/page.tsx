import Link from "next/link";
import { TopBar } from "@/components/nav";
import { Button, Card, VerifiedTick, Spark, JobBadges, FilterChip } from "@/components/ds";

export default function RecruiterHome() {
  const kpis = [
    ["4", "Open roles", "1 closes this week", "text-ink-600"],
    ["38", "New applicants", "+14 since Monday", "text-ink-600"],
    ["12", "Need action", "Untouched 7+ days", "text-warning-600"],
    ["2.1 days", "Your avg. reply time", "Faster than 90% of companies", "text-success-700"],
  ];
  const roles = [
    { t: "Product Design Intern", b: ["0–1 yrs", "₹25k/mo", "Remote", "Pan-India"], p: "New 12 · Screening 5 · Interview 2", s: "Live · 9 days left" },
    { t: "Frontend Engineer", b: ["2–4 yrs", "₹16–22 LPA", "Remote", "Pan-India"], p: "New 9 · Screening 3 · Interview 1", s: "Live · 21 days left" },
    { t: "Customer Success Associate", b: ["0–2 yrs", "₹5–7 LPA", "Hybrid", "Bengaluru"], p: "New 6 · Screening 2", s: "Live · 14 days left" },
    { t: "Data Analyst", b: ["1–3 yrs", null as any, "Hybrid", "Bengaluru"], p: "New 11 · Screening 0", s: "Pay not disclosed", warn: true },
  ];
  const attention = [["RK", "Rohan Kulkarni", "Product Design Intern", "12 days · auto-closes in 2 days", true], ["SM", "Sneha Menon", "Product Design Intern", "10 days", false], ["AJ", "Aditya Joshi", "Frontend Engineer", "8 days", false], ["FK", "Fatima Khan", "Data Analyst", "7 days", false]];
  return (
    <div className="min-h-screen">
      <TopBar side="recruiter" />
      <div className="max-w-[1440px] mx-auto px-20 py-8 space-y-6">
        <div>
          <h1 className="text-h1">Good morning, Priya</h1>
          <p className="text-body text-ink-600 mt-1 flex items-center gap-1.5">Zeplin Labs <VerifiedTick /> · 12 applicants are waiting on you</p>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {kpis.map(([v, l, s, c]) => (
            <Card key={l} className="p-5 space-y-1">
              <div className="text-h1">{v}</div>
              <div className="text-body font-medium">{l}</div>
              <div className={`text-small ${c}`}>{s}</div>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-[1fr_360px] gap-6">
          <div className="space-y-5">
            <Card className="overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-ink-100">
                <h2 className="text-h3">Open roles</h2>
                <Button size="sm" variant="secondary" href="/recruiter/post">+ Post job</Button>
              </div>
              {roles.map((r) => (
                <div key={r.t} className="flex items-center gap-4 px-5 py-4 border-t border-ink-100 first:border-t-0">
                  <div className="flex-1">
                    <div className="text-body font-medium">{r.t}</div>
                    <div className="mt-1.5"><JobBadges yoe={r.b[0]} pay={r.b[1]} mode={r.b[2]} location={r.b[3]} /></div>
                  </div>
                  <div className="text-small text-ink-600 w-56">{r.p}</div>
                  <div className={`text-small w-32 ${r.warn ? "text-warning-600" : "text-ink-600"}`}>{r.s}</div>
                  <Button size="sm" variant="secondary" href="/recruiter/tracker">Pipeline</Button>
                </div>
              ))}
            </Card>
            <Card className="p-5 space-y-2">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-h3">Needs action · untouched 7+ days</h2>
                <Link href="/recruiter/tracker" className="text-small text-ink-600 hover:underline">Review all 12</Link>
              </div>
              {attention.map(([ini, n, r, d, warn]: any) => (
                <div key={n} className="flex items-center gap-3 py-2.5 border-t border-ink-100 first:border-t-0">
                  <div className="w-8 h-8 rounded-full bg-ink-100 text-ink-600 text-small font-medium flex items-center justify-center">{ini}</div>
                  <div className="flex-1">
                    <div className="text-body font-medium">{n}</div>
                    <div className="text-small text-ink-600">{r}</div>
                  </div>
                  <span className={`text-small ${warn ? "text-warning-600" : "text-ink-600"}`}>{d}</span>
                  <Button size="sm" variant="secondary">Review</Button>
                </div>
              ))}
            </Card>
          </div>
          <aside className="space-y-4">
            <Card className="p-5 space-y-3">
              <h3 className="text-h3">Response health</h3>
              <p className="text-small text-ink-600">Your public reply rate is 92%. Applicants untouched for 14 days auto-close and count against it.</p>
              <div className="rounded-md bg-warning-50 text-warning-600 px-3 py-2 text-small font-medium">3 applicants will auto-close in 2 days</div>
              <Button variant="primary" className="w-full">Bulk review 3</Button>
            </Card>
            <Card className="p-5 space-y-2 bg-brand-100 border-brand-200">
              <div className="flex items-center gap-2"><Spark /><h3 className="text-h3">Ask Hireloop</h3></div>
              <p className="text-small text-ink-600">Try asking</p>
              <div className="space-y-2">
                {["Who applied this week with Figma + 1 yr?", "Draft rejections for the 21 not shortlisted", "Which of my jobs have pay set to NA?"].map((s) => (
                  <FilterChip key={s}>{s}</FilterChip>
                ))}
              </div>
            </Card>
            <Card className="p-5 space-y-2">
              <div className="flex items-center gap-2"><VerifiedTick /><h3 className="text-h3">Zeplin Labs is verified</h3></div>
              <p className="text-small text-ink-600">GST, domain and MCA checked · re-check due Mar 2027</p>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
