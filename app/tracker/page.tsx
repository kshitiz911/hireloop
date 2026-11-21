"use client";
import { useState } from "react";
import Link from "next/link";
import { TopBar } from "@/components/nav";
import { Button, Card, StatusChip, VerifiedTick, SectionTab, FilterChip, JobBadges, Bookmark, DotsMenu } from "@/components/ds";
import { jobs, applications } from "@/lib/data";

type View = "table" | "board";
type Section = "applications" | "saved";

const savedIds = ["zeplin-pd-intern", "ledgerly-ds", "northwind-ux", "tessera-pd-growth", "mintleaf-visual", "kirana-ui-intern"];

export default function Tracker() {
  const [view, setView] = useState<View>("table");
  const [section, setSection] = useState<Section>("applications");

  return (
    <div className="min-h-screen">
      <TopBar side="applicant" />
      <div className="max-w-[1440px] mx-auto px-20 py-8 space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-h1">My applications</h1>
            <p className="text-body text-ink-600 mt-1">18 applications · 16 on Hireloop update automatically · 2 external, updated by you</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-full border border-ink-200 bg-white p-0.5">
              <button onClick={() => setView("table")} className={`px-3 py-1 rounded-full text-small font-medium ${view === "table" ? "bg-brand-700 text-white" : "text-ink-600"}`}>Table</button>
              <button onClick={() => setView("board")} className={`px-3 py-1 rounded-full text-small font-medium ${view === "board" ? "bg-brand-700 text-white" : "text-ink-600"}`}>Board</button>
            </div>
            <Button variant="secondary">+ Add external job</Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <SectionTab active={section === "applications"} onClick={() => setSection("applications")}>Applications · 18</SectionTab>
          <SectionTab active={section === "saved"} onClick={() => setSection("saved")}>Saved jobs · 6</SectionTab>
        </div>

        {section === "applications" && view === "table" && <TableView />}
        {section === "applications" && view === "board" && <BoardView />}
        {section === "saved" && <SavedView />}
      </div>
    </div>
  );
}

function TableView() {
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {[["All · 18", true], ["Applied · 9", false], ["Viewed · 4", false], ["Screening · 2", false], ["Interview · 1", false], ["Offer · 1", false], ["Closed · 1", false]].map(([l, s]) => (
          <FilterChip key={l as string} selected={s as boolean}>{l as string}</FilterChip>
        ))}
      </div>

      <div className="bg-ink-900 text-white rounded-md px-4 py-2.5 flex items-center gap-6 text-small">
        <span className="font-medium flex-1">2 selected</span>
        <button className="hover:text-brand-400">Move to stage ▾</button>
        <button className="hover:text-brand-400">Add note</button>
        <button className="hover:text-brand-400">Archive</button>
        <button className="hover:text-brand-400 ml-auto">Clear</button>
      </div>

      <Card className="overflow-hidden">
        <div className="grid grid-cols-[1fr_100px_120px_120px_160px_40px] px-4 py-3 bg-brand-100 text-small text-ink-600 border-b border-ink-200">
          <div className="pl-7">Job</div><div>Source</div><div>Status</div><div>Last update</div><div>Next step</div><div />
        </div>
        {applications.map((a, i) => {
          const j = jobs.find((x) => x.id === a.jobId)!;
          return (
            <Link key={a.jobId} href={`/jobs/${j.id}`} className="grid grid-cols-[1fr_100px_120px_120px_160px_40px] px-4 py-3 border-b border-ink-100 last:border-b-0 items-center hover:bg-ink-50 text-small">
              <div className="flex items-center gap-3">
                <input type="checkbox" defaultChecked={i < 2} className="w-4 h-4 rounded accent-brand-700" />
                <div>
                  <div className="text-body font-medium">{j.title}</div>
                  <div className="flex items-center gap-1 text-small text-ink-600">{j.company}<VerifiedTick size={12} /></div>
                </div>
              </div>
              <div className="text-ink-600">{a.source}</div>
              <div><StatusChip status={a.status} /></div>
              <div className="text-ink-600">{a.updated}</div>
              <div className={a.status === "On hold" ? "text-warning-600" : "text-ink-600"}>{a.next}</div>
              <div className="text-ink-400 flex justify-end"><DotsMenu size={16} /></div>
            </Link>
          );
        })}
      </Card>
      <p className="text-small text-ink-400">Hireloop jobs update automatically when the recruiter moves you. Jobs with no update for 21 days are marked likely closed.</p>
    </>
  );
}

function BoardView() {
  const cols: { name: string; status: any; items: any[] }[] = [
    { name: "Applied", status: "Applied", items: applications.filter((a) => a.status === "Applied") },
    { name: "Viewed", status: "Viewed", items: applications.filter((a) => a.status === "Viewed") },
    { name: "Screening", status: "Screening", items: applications.filter((a) => a.status === "Screening") },
    { name: "Interview", status: "Interview", items: applications.filter((a) => a.status === "Interview") },
    { name: "Offer", status: "Offer", items: applications.filter((a) => a.status === "Offer") },
    { name: "Closed", status: "Closed", items: applications.filter((a) => a.status === "On hold" || a.status === "Rejected") },
  ];
  return (
    <div className="grid grid-cols-6 gap-3 items-start">
      {cols.map((col) => (
        <div key={col.name} className={`rounded-lg p-2.5 space-y-2 ${col.name === "Interview" ? "bg-brand-100 border border-brand-200" : "bg-ink-100"}`}>
          <div className="flex items-center justify-between px-1 py-1">
            <StatusChip status={col.status} label={col.name} /><span className="text-small text-ink-600">{col.items.length}</span>
          </div>
          {col.items.map((a) => {
            const j = jobs.find((x) => x.id === a.jobId)!;
            return (
              <Link key={a.jobId} href={`/jobs/${j.id}`}>
                <Card className="p-3 space-y-1.5 hover:border-ink-400">
                  <div className="text-body font-medium">{j.title}</div>
                  <div className="flex items-center gap-1 text-small text-ink-600">{j.company}<VerifiedTick size={12} /></div>
                  <div className="flex flex-wrap gap-1">
                    <span className="px-1.5 py-0.5 rounded-sm bg-ink-100 text-small text-ink-600">{j.pay || "Pay: NA"}</span>
                    <span className="px-1.5 py-0.5 rounded-sm bg-ink-100 text-small text-ink-600">{j.mode}</span>
                  </div>
                  <div className={`text-small ${a.status === "On hold" ? "text-warning-600" : "text-ink-400"}`}>{a.updated}</div>
                </Card>
              </Link>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function SavedView() {
  const saved = savedIds.map((id) => jobs.find((j) => j.id === id)!).filter(Boolean);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {[["All · 6", true], ["Closing soon · 2", false], ["Remote · 3", false], ["Internships · 3", false]].map(([l, s]) => (
          <FilterChip key={l as string} selected={s as boolean}>{l as string}</FilterChip>
        ))}
      </div>
      <Card className="overflow-hidden">
        {saved.map((j, i) => (
          <div key={j.id} className="flex items-center gap-4 px-4 py-3 border-b border-ink-100 last:border-b-0">
            <div className="w-10 h-10 rounded-md bg-ink-100 flex items-center justify-center text-small font-medium">{j.companyInit}</div>
            <div className="flex-1">
              <div className="flex items-center gap-1 text-body font-medium">{j.title} · <span className="text-ink-600">{j.company}</span><VerifiedTick size={12} /></div>
              <JobBadges yoe={j.yoe} pay={j.pay} mode={j.mode} location={j.location} />
            </div>
            <div className="text-right">
              <div className={`text-small ${i < 2 ? "text-warning-600 font-medium" : "text-ink-600"}`}>{i === 0 ? "Closes in 3 days" : i === 1 ? "Closes Fri" : "Open"}</div>
              <div className="text-small text-ink-400">Saved {["2d ago", "today", "3d ago", "5d ago", "1w ago", "1w ago"][i]}</div>
            </div>
            <Button size="sm" variant="ghost">Remove</Button>
            <Button size="sm" variant="brand" href={`/jobs/${j.id}/apply`}>Apply</Button>
          </div>
        ))}
      </Card>
    </>
  );
}
