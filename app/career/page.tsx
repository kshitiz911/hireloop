"use client";
import { useState } from "react";
import { TopBar } from "@/components/nav";
import { Button, Card, Spark, SectionTab, FilterChip } from "@/components/ds";

type Tab = "ats" | "gap" | "analyzer";

export default function Career() {
  const [tab, setTab] = useState<Tab>("ats");
  return (
    <div className="min-h-screen">
      <TopBar side="applicant" />
      <div className="max-w-[1440px] mx-auto px-20 py-8 space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-h1">Career studio</h1>
            <p className="text-body text-ink-600 mt-1">See how employable your profile is, and fix it before you apply.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-small text-ink-600">Target role</span>
            <select className="h-9 rounded-md border border-ink-200 bg-white px-3 text-body w-64">
              <option>Product Designer · B2B SaaS</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <SectionTab active={tab === "ats"} onClick={() => setTab("ats")}>ATS score</SectionTab>
          <SectionTab active={tab === "gap"} onClick={() => setTab("gap")}>Skill gap</SectionTab>
          <SectionTab active={tab === "analyzer"} onClick={() => setTab("analyzer")}>Candidate Analyzer</SectionTab>
        </div>

        {tab === "ats" && <AtsTab />}
        {tab === "gap" && <GapTab />}
        {tab === "analyzer" && <AnalyzerTab />}
      </div>
    </div>
  );
}

function Ring({ score }: { score: number }) {
  const r = 48, c = 2 * Math.PI * r;
  const off = c * (1 - score / 100);
  return (
    <div className="relative" style={{ width: 128, height: 128 }}>
      <svg width="128" height="128" viewBox="0 0 128 128">
        <circle cx="64" cy="64" r={r} stroke="#F4F4F5" strokeWidth="12" fill="none" />
        <circle cx="64" cy="64" r={r} stroke="#18181B" strokeWidth="12" fill="none" strokeDasharray={c} strokeDashoffset={off} transform="rotate(-90 64 64)" strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-[32px] font-semibold">{score}</div>
        <div className="text-small text-ink-600">/ 100</div>
      </div>
    </div>
  );
}

function AtsTab() {
  return (
    <div className="grid grid-cols-[340px_1fr] gap-6">
      <aside className="space-y-4">
        <Card className="p-5 flex flex-col items-center text-center gap-2"><Ring score={74} /><div className="text-body font-medium">Good, with fixable gaps</div><p className="text-small text-ink-600">Most ATS will read your resume, but it misses keywords that 78% of Product Designer JDs ask for.</p></Card>
        <Card className="p-5 space-y-3">
          <h3 className="text-h3">Breakdown</h3>
          {[["Structure", 90], ["Formatting", 80], ["Keywords", 58], ["Content impact", 66]].map(([l, v]) => (
            <div key={l as string}>
              <div className="flex items-center justify-between text-small"><span>{l}</span><span className="text-ink-600">{v}</span></div>
              <div className="h-1.5 rounded-full bg-ink-100 mt-1"><div className="h-full rounded-full bg-ink-900" style={{ width: `${v}%` }} /></div>
            </div>
          ))}
        </Card>
      </aside>
      <div className="space-y-4">
        <Card className="p-5 space-y-3" tinted>
          <div className="flex items-center justify-between">
            <h2 className="text-h3">Fixes, by impact · 4</h2>
            <span className="text-small text-success-700">+16 points if you apply all</span>
          </div>
          {[
            ["High", "Missing keywords for your target role", "Add \"design systems\", \"usability testing\" and \"stakeholders\". They appear in most JDs but nowhere in your resume.", "danger"],
            ["High", "Bullets describe tasks, not outcomes", "\"Designed payment screens\" → \"Redesigned the fee-payment flow; failed payments dropped from 1 in 9 to 1 in 20.\"", "danger"],
            ["Medium", "Two-column layout", "Some ATS read columns out of order. Switch to the single-column Classic LaTeX template.", "warning"],
            ["Low", "Inconsistent dates", "Use one format: \"Jun 2026\", not a mix of \"Jun 2026\" and \"06/2026\".", "muted"],
          ].map(([sev, t, d, c]) => (
            <div key={t as string} className="bg-white rounded-md border border-ink-200 p-3 flex items-start gap-3">
              <span className={`px-1.5 py-0.5 rounded-sm text-small font-medium ${c === "danger" ? "bg-danger-50 text-danger-600" : c === "warning" ? "bg-warning-50 text-warning-600" : "bg-ink-100 text-ink-600"}`}>{sev}</span>
              <div className="flex-1">
                <div className="text-body font-medium">{t}</div>
                <div className="text-small text-ink-600">{d}</div>
              </div>
              <Button size="sm" variant="secondary">Apply fix</Button>
            </div>
          ))}
        </Card>

        <Card className="p-5 space-y-3">
          <h3 className="text-h3">Keywords for Product Designer · B2B SaaS</h3>
          <div className="text-small text-ink-600">Found in your resume</div>
          <div className="flex flex-wrap gap-1.5">
            {["Figma", "Prototyping", "Wireframing", "User research", "Interaction design"].map((s) => <span key={s} className="px-2 py-0.5 rounded-sm bg-ink-100 text-small text-ink-600">{s}</span>)}
          </div>
          <div className="text-small text-ink-600">Missing (asked for in most JDs)</div>
          <div className="flex flex-wrap gap-1.5">
            {["Design systems", "Usability testing", "Stakeholder management", "A/B testing"].map((s) => <span key={s} className="px-2 py-0.5 rounded-sm border border-dashed border-ink-400 text-small text-ink-400">{s}</span>)}
          </div>
        </Card>

        <div className="rounded-lg bg-brand-100 border border-brand-200 p-5 flex items-center gap-4">
          <Spark size={18} />
          <div className="flex-1">
            <div className="text-body font-medium text-brand-700">Optimize my resume with AI</div>
            <div className="text-small text-ink-600">Applies all fixes in a copy. You review every change before downloading.</div>
          </div>
          <Button variant="brand">Optimize</Button>
        </div>
      </div>
    </div>
  );
}

function GapTab() {
  const rows = [["Figma & prototyping", 95, 90, "Strong"], ["User research", 80, 75, "Strong"], ["Usability testing", 70, 35, "Underdeveloped"], ["Data-heavy UI / dashboards", 64, 25, "Underdeveloped"], ["Design systems", 78, 40, "Underdeveloped"], ["A/B testing", 41, 0, "Missing"], ["Stakeholder management", 52, 0, "Missing"]];
  return (
    <div className="grid grid-cols-[340px_1fr] gap-6">
      <aside className="space-y-4">
        <Card className="p-5 flex flex-col items-center gap-2"><Ring score={68} /><div className="text-body font-medium">68% role match</div><p className="text-small text-ink-600 text-center">Compared with 248 Product Designer · B2B SaaS jobs on Hireloop this month.</p></Card>
        <Card className="p-5 space-y-2">
          <h3 className="text-h3">Missing · 3</h3>
          <div className="flex flex-wrap gap-1.5">
            {["Design systems at scale", "A/B testing", "Stakeholder management"].map((s) => <span key={s} className="px-2 py-0.5 rounded-sm border border-dashed border-ink-400 text-small text-ink-400">{s}</span>)}
          </div>
        </Card>
      </aside>
      <div className="space-y-4">
        <Card className="p-5 space-y-3" tinted>
          <h3 className="text-h3">Where you stand vs. what jobs ask</h3>
          <div className="grid grid-cols-[1fr_1.4fr_1.4fr_120px] gap-3 text-small text-ink-600 border-b border-ink-200 pb-2">
            <span>Skill</span><span>Asked for in JDs</span><span>Your level</span><span />
          </div>
          {rows.map(([s, d, y, g]: any) => (
            <div key={s} className="grid grid-cols-[1fr_1.4fr_1.4fr_120px] gap-3 items-center py-1.5">
              <span className="text-body">{s}</span>
              <div className="flex items-center gap-2"><div className="flex-1 h-1.5 rounded-full bg-ink-100"><div className="h-full rounded-full bg-ink-400" style={{ width: `${d}%` }} /></div><span className="text-small text-ink-600 w-8 text-right">{d}%</span></div>
              <div className="flex items-center gap-2"><div className="flex-1 h-1.5 rounded-full bg-ink-100"><div className={`h-full rounded-full ${y < 50 ? "bg-warning-600" : "bg-ink-900"}`} style={{ width: `${y}%` }} /></div><span className="text-small text-ink-600 w-8 text-right">{y}%</span></div>
              <span className={`text-small ${g === "Strong" ? "text-success-700" : g === "Missing" ? "text-danger-600" : "text-warning-600"}`}>{g}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function AnalyzerTab() {
  return (
    <div className="grid grid-cols-[340px_1fr] gap-6">
      <aside className="space-y-4">
        <Card className="p-5 space-y-3">
          <div className="flex items-center justify-between"><h3 className="text-h3">Sources analysed</h3><span className="text-small text-ink-600">5 of 6</span></div>
          {[["Resume", "Ananya_Rao_Resume.pdf", "Analysed"], ["Portfolio site", "ananyarao.design · 3 case studies", "Analysed"], ["Behance", "Public profile · 4 projects", "Analysed"], ["LinkedIn", "Profile PDF you uploaded", "Analysed"], ["Dribbble", "Not connected", "Add"], ["GitHub", "Skipped: not key for designers", "Skipped"]].map(([n, m, st]) => (
            <div key={n} className="flex items-center gap-3 py-1 border-t border-ink-100 first:border-t-0 pt-2 first:pt-0">
              <div className="flex-1"><div className="text-body font-medium">{n}</div><div className="text-small text-ink-600">{m}</div></div>
              {st === "Add" ? <Button size="sm" variant="secondary">Add link</Button> : <span className={`text-small ${st === "Analysed" ? "text-success-700" : "text-ink-400"}`}>{st}</span>}
            </div>
          ))}
        </Card>
      </aside>
      <div className="space-y-4">
        <Card className="p-6 border-brand-300 flex items-center gap-6">
          <Ring score={72} />
          <div className="flex-1">
            <div className="flex items-center gap-2 text-brand-700 text-small font-medium mb-1"><Spark /> Candidate score · AI analysis</div>
            <div className="text-h2 mb-1">Strong work, under-marketed</div>
            <p className="text-body text-ink-600">Your case studies are better than most applicants at your level, but recruiters have to dig to find them. Your LinkedIn and resume undersell the outcomes your portfolio proves.</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {[["Portfolio", 84], ["Resume", 74], ["LinkedIn", 58], ["Consistency", 62], ["Discoverability", 55]].map(([l, v]: any) => (
                <span key={l} className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-ink-50 text-small">
                  <span className="text-ink-600">{l}</span><span className={v < 60 ? "text-warning-600" : ""}>{v}</span>
                </span>
              ))}
            </div>
          </div>
        </Card>
        <Card className="p-5 space-y-2">
          <h3 className="text-h3">Do these next · highest impact first</h3>
          {[["1", "Put your best outcome in every headline", "Same one-line pitch on LinkedIn, resume and portfolio.", "+8"], ["2", "Add an About page with a clear contact button", "Recruiters spend ~30 seconds; make reaching you take one click.", "+5"], ["3", "Add a dashboard case study", "Closes your biggest skill gap for B2B SaaS roles.", "+6"]].map(([n, t, d, imp]) => (
            <div key={n as string} className="flex items-center gap-3 py-2.5 border-t border-ink-100 first:border-t-0">
              <div className="w-6 h-6 rounded-full bg-ink-100 flex items-center justify-center text-small">{n}</div>
              <div className="flex-1"><div className="text-body font-medium">{t}</div><div className="text-small text-ink-600">{d}</div></div>
              <span className="text-small text-success-700 font-medium">{imp} pts</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
