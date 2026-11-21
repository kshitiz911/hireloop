"use client";
import { useState } from "react";
import { TopBar } from "@/components/nav";
import { Button, Card, Spark, FilterChip } from "@/components/ds";

export default function PostJob() {
  const [mode, setMode] = useState<"paste" | "write" | "review">("paste");
  return (
    <div className="min-h-screen">
      <TopBar side="recruiter" />
      <div className="max-w-[1440px] mx-auto px-20 py-8 space-y-5">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <h1 className="text-h1">Post a job</h1>
            <p className="text-body text-ink-600 mt-1">
              {mode === "paste" ? "Paste your JD as it is. Hireloop sorts it into the job page for you." : mode === "review" ? "AI filled 11 of 12 fields from your JD · 1 needs you" : "Full form, your choice."}
            </p>
          </div>
          {mode === "review" && <>
            <Button variant="ghost" onClick={() => setMode("paste")}>Back to JD</Button>
            <Button variant="secondary">Save draft</Button>
            <Button variant="brand" href="/recruiter">Publish job</Button>
          </>}
        </div>

        {mode !== "review" && (
          <div className="flex items-center gap-2">
            <FilterChip selected={mode === "paste"} onClick={() => setMode("paste")}>Paste JD</FilterChip>
            <FilterChip selected={mode === "write"} onClick={() => setMode("write")}>Write manually</FilterChip>
          </div>
        )}

        {mode === "paste" && <PasteView onParse={() => setMode("review")} />}
        {mode === "write" && <WriteView />}
        {mode === "review" && <ReviewView />}
      </div>
    </div>
  );
}

function PasteView({ onParse }: { onParse: () => void }) {
  return (
    <div className="grid grid-cols-[1fr_380px] gap-6">
      <Card className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-h3">Paste your job description</h2>
          <Button size="sm" variant="ghost">Upload PDF / DOCX</Button>
        </div>
        <textarea
          defaultValue={`We're hiring a Product Design Intern!\n\nZeplin Labs builds analytics dashboards for D2C brands. You'll work with our founding designer on new dashboard features, talk to customers, and ship with engineering.\n\nWhat we're looking for: strong Figma skills (auto layout, components), a portfolio with 2+ case studies, someone who writes clearly. Framer or HTML/CSS is a bonus. Freshers and final-year students welcome, up to 1 year of experience.\n\nRemote, anywhere in India. 6 months. Stipend ₹25,000/month. Laptop provided, certificate, PPO track for top performers.\n\nProcess: application review → portfolio call → 48-hour paid assignment → founder chat.`}
          className="w-full h-80 rounded-md border border-ink-200 p-4 text-body font-mono text-[13px] leading-5 focus:outline-none focus:border-ink-900"
        />
        <div className="flex items-center gap-3">
          <span className="flex-1 text-small text-ink-400">1,042 characters · English</span>
          <Button variant="brand" onClick={onParse}>Parse with AI</Button>
        </div>
      </Card>
      <aside className="space-y-4">
        <Card className="p-5 space-y-3" tinted>
          <h3 className="text-h3">What happens next</h3>
          {[
            ["1", "We split it into 3 sections", "About the role · Requirements · Perks & hiring process"],
            ["2", "We fill the 4 badges", "Experience, pay, work mode, location. Anything missing is flagged, never guessed."],
            ["3", "You review and publish", "Edit anything. Nothing goes live until you click Publish."],
          ].map(([n, t, s]) => (
            <div key={n} className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-white border border-ink-200 flex items-center justify-center text-small">{n}</div>
              <div className="flex-1">
                <div className="text-body font-medium">{t}</div>
                <div className="text-small text-ink-600">{s}</div>
              </div>
            </div>
          ))}
        </Card>
      </aside>
    </div>
  );
}

function WriteView() {
  return (
    <Card className="p-5 space-y-3">
      <h2 className="text-h3">Write manually</h2>
      <p className="text-body text-ink-600">The full 5-section form opens here. For this demo, try the paste flow.</p>
    </Card>
  );
}

function ReviewView() {
  return (
    <div className="grid grid-cols-[1fr_360px] gap-6">
      <div className="space-y-5">
        <Card className="p-5 space-y-3" tinted>
          <div className="flex items-center gap-2"><h2 className="text-h3">The 4 badges</h2><span className="text-small text-ink-600">Shown on every listing</span></div>
          {[
            ["Experience", "0–1 yrs", "Found: \"up to 1 year of experience\""],
            ["Pay", "₹25,000 / month", "Found: \"Stipend ₹25,000/month\""],
            ["Work mode", "Remote", "Found: \"Remote\""],
            ["Location", "Pan-India", "Found: \"anywhere in India\""],
          ].map(([l, v, src]) => (
            <div key={l} className="flex items-center gap-3 py-1.5">
              <div className="text-body font-medium w-28">{l}</div>
              <input defaultValue={v} className="w-56 h-9 rounded-md border border-ink-200 px-3 text-body bg-white" />
              <span className="flex-1 text-small text-brand-700">{src}</span>
            </div>
          ))}
        </Card>

        <Card className="p-5 space-y-4">
          <div className="flex items-center gap-2"><h2 className="text-h3">Description · 3 sections</h2><span className="inline-flex items-center gap-1 text-small text-brand-700 bg-brand-100 rounded-full px-2 py-0.5"><Spark size={10} /> Sorted by AI</span></div>
          {[
            ["About the role", "Work with our founding designer on new features for our analytics dashboard. Talk to customers, design flows and hi-fi screens, and ship with engineering."],
            ["Requirements", "Must have: Figma (auto layout, components), a portfolio with 2+ case studies, clear writing.\nNice to have: Framer or HTML/CSS."],
            ["Perks & hiring process", "₹25k/month · laptop · certificate · PPO track.\nApplication review → portfolio call → 48-hour paid assignment → founder chat."],
          ].map(([t, v]) => (
            <div key={t}>
              <div className="flex items-center justify-between mb-1">
                <div className="text-body font-medium">{t}</div>
                <span className="text-small text-ink-600">Edit · Rewrite</span>
              </div>
              <textarea defaultValue={v} className="w-full rounded-md border border-ink-200 p-3 text-body min-h-[72px]" />
            </div>
          ))}
        </Card>
      </div>

      <aside className="space-y-4">
        <div className="rounded-lg bg-warning-50 border border-warning-600/20 p-4 space-y-2">
          <h3 className="text-h3 text-warning-600">1 thing needs you</h3>
          <p className="text-small text-warning-600">"Team" wasn't in your JD. Pick one so applicants know who they'll work with.</p>
          <select className="w-full h-9 rounded-md border border-ink-200 bg-white px-3 text-body"><option>Design</option></select>
        </div>
        <div>
          <div className="text-small text-ink-600 mb-2">Live preview · what applicants see</div>
          <Card className="p-4 space-y-2">
            <div className="text-body font-medium">Product Design Intern</div>
            <div className="text-small text-ink-600">Zeplin Labs ✓</div>
            <div className="flex flex-wrap gap-1.5">
              {["0–1 yrs", "₹25k/mo", "Remote", "Pan-India"].map((b) => <span key={b} className="px-2 py-0.5 rounded-sm bg-ink-100 text-small text-ink-600">{b}</span>)}
            </div>
            <div className="text-small text-ink-600 pt-1">New · not live yet</div>
          </Card>
        </div>
      </aside>
    </div>
  );
}
