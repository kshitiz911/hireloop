import { TopBar } from "@/components/nav";
import { VerifiedTick, Button } from "@/components/ds";

const threads = [
  { ini: "ZL", name: "Zeplin Labs", sub: "Product Design Intern · Screening", last: "Assessment + video interview", time: "10:42", tag: "Recruiter", unread: true, active: true },
  { ini: "KC", name: "Kirana Cloud", sub: "Design lead · you haven't applied", last: "Saw your Behance, open to a chat?", time: "11:02", tag: "Outreach", unread: true },
  { ini: "NF", name: "Northwind Fintech", sub: "UX Designer · Viewed", last: "Your application was viewed", time: "2h", tag: "Recruiter" },
  { ini: "PE", name: "Pinewood Edtech", sub: "Product Design Intern · Offer", last: "Offer letter attached", time: "Today", tag: "HR", unread: true },
  { ini: "OH", name: "Orbit HR", sub: "Junior Product Designer · On hold", last: "You: Hi team, I applied…", time: "Tue", tag: "Recruiter" },
];

const tagStyle: Record<string, string> = {
  Recruiter: "bg-info-50 text-info-600",
  HR: "bg-ink-100 text-ink-900",
  Outreach: "bg-warning-50 text-warning-600",
};

export default function Messages() {
  return (
    <div className="min-h-screen bg-white">
      <TopBar side="applicant" />
      <div className="max-w-[1440px] mx-auto flex" style={{ height: "calc(100vh - 56px)" }}>
        <aside className="w-80 border-r border-ink-200 bg-ink-50 flex flex-col">
          <div className="p-4 space-y-3 border-b border-ink-200">
            <h2 className="text-h3">Messages</h2>
            <input placeholder="Search messages" className="w-full h-9 rounded-md border border-ink-200 bg-white px-3 text-body" />
          </div>
          <div className="flex-1 overflow-y-auto">
            {threads.map((t) => (
              <div key={t.name} className={`flex items-start gap-3 px-4 py-3 border-b border-ink-100 cursor-pointer ${t.active ? "bg-brand-100 border-l-2 border-l-brand-700 -ml-px" : ""}`}>
                <div className="w-9 h-9 rounded-full bg-ink-100 text-ink-600 text-small font-medium flex items-center justify-center flex-shrink-0">{t.ini}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <div className={`${t.unread ? "font-semibold" : ""} text-body truncate flex-1`}>{t.name}</div>
                    <span className="text-small text-ink-400">{t.time}</span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className={`inline-flex px-1.5 py-0.5 rounded-sm text-[11px] font-medium ${tagStyle[t.tag]}`}>{t.tag}</span>
                  </div>
                  <div className="text-small text-ink-600 truncate">{t.sub}</div>
                  <div className={`text-small ${t.unread ? "text-ink-900" : "text-ink-400"} truncate`}>{t.last}</div>
                </div>
              </div>
            ))}
          </div>
        </aside>
        <section className="flex-1 flex flex-col">
          <header className="px-6 py-3 border-b border-ink-200 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-ink-100 text-ink-600 text-small font-medium flex items-center justify-center">ZL</div>
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-body font-medium">Zeplin Labs <VerifiedTick /> <span className={`ml-1 inline-flex px-1.5 py-0.5 rounded-sm text-[11px] font-medium ${tagStyle.Recruiter}`}>Recruiter</span></div>
              <div className="text-small text-ink-600">Priya Nair, Talent Lead · Product Design Intern</div>
            </div>
            <Button size="sm" variant="ghost">View job</Button>
          </header>
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
            <div className="text-center text-small text-ink-400">You applied · Mon 18 Nov · moved to Screening</div>
            <Bubble mine={false} time="Priya · Tue 9:14">Hi Ananya, thanks for applying! Next step is a 45-minute assessment. Take it any time before 25 Nov.</Bubble>
            <div className="flex">
              <div className="bg-white border border-ink-200 rounded-lg p-3 max-w-md space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-md bg-ink-100 flex items-center justify-center text-small">✎</div>
                  <div className="flex-1">
                    <div className="text-body font-medium">Product Design Assessment</div>
                    <div className="text-small text-ink-600">45 min · 3 sections · due 25 Nov</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex-1 text-small text-ink-400">Auto-saved, one attempt</span>
                  <Button size="sm" variant="brand">Start test</Button>
                </div>
              </div>
            </div>
            <Bubble mine={false} time="Priya · Tue 9:15">We'd also love a short video intro: 3 questions, 2 minutes each. No live call needed.</Bubble>
            <div className="flex">
              <div className="bg-white border border-ink-200 rounded-lg p-3 max-w-md space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-md bg-ink-100 flex items-center justify-center text-small">▶</div>
                  <div className="flex-1">
                    <div className="text-body font-medium">Async video interview</div>
                    <div className="text-small text-ink-600">3 questions · 2 min each · due 27 Nov</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex-1 text-small text-ink-400">Retake each answer once</span>
                  <Button size="sm" variant="brand">Record answers</Button>
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <div className="space-y-1 flex flex-col items-end">
                <div className="max-w-lg rounded-lg px-4 py-2.5 text-body bg-brand-700 text-white flex items-center gap-2">
                  <span className="text-[11px] bg-white/20 rounded px-1.5 py-0.5 font-medium">PDF</span>
                  <span>Ananya_Portfolio.pdf · 2.4 MB</span>
                </div>
                <div className="text-small text-ink-400">11:20 · Seen</div>
              </div>
            </div>
          </div>
          <footer className="px-6 py-3 border-t border-ink-200 space-y-3">
            <div className="flex flex-wrap gap-2">
              {["Thanks, I'll take it today", "Yes, I'm interested", "Can we do Friday?", "Following up on my application"].map((q) => (
                <span key={q} className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-ink-200 text-small text-ink-600">{q}</span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 rounded-md border border-ink-200 flex items-center justify-center" aria-label="Attach">📎</button>
              <input placeholder="Write a message to Zeplin Labs…" className="flex-1 h-9 rounded-md border border-ink-200 px-3 text-body" />
              <Button variant="brand">Send</Button>
            </div>
            <div className="text-small text-ink-400">Attach images, PDFs or docs up to 25 MB</div>
          </footer>
        </section>
      </div>
    </div>
  );
}

function Bubble({ mine, children, time }: { mine?: boolean; children: React.ReactNode; time: string }) {
  return (
    <div className={`space-y-1 ${mine ? "flex flex-col items-end" : ""}`}>
      <div className={`max-w-lg rounded-lg px-4 py-2.5 text-body ${mine ? "bg-brand-700 text-white" : "bg-ink-100 text-ink-900"}`}>{children}</div>
      <div className="text-small text-ink-400">{time}</div>
    </div>
  );
}
