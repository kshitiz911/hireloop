"use client";
import { useState } from "react";
import { TopBar } from "@/components/nav";
import { Button, Toggle } from "@/components/ds";

export default function Settings() {
  const [t, setT] = useState({ status: true, msgs: true, weekly: false, open: true, hide: true, pay: false });
  return (
    <div className="min-h-screen">
      <TopBar side="applicant" />
      <div className="max-w-[720px] mx-auto px-6 py-10 space-y-6">
        <h1 className="text-h1">Settings</h1>

        <Section title="Account" rows={[
          { label: "Email", sub: "ananya@gmail.com", control: <Button size="sm" variant="ghost">Change</Button> },
          { label: "Sign-in", sub: "Google · email code (no password)" },
          { label: "Phone", sub: "Optional, for interview reminders", control: <Button size="sm" variant="ghost">Add</Button> },
        ]} />

        <Section title="Notifications" rows={[
          { label: "Application status updates", sub: "When a recruiter moves you", control: <Toggle on={t.status} onChange={(v) => setT({ ...t, status: v })} /> },
          { label: "Messages", sub: "New messages from recruiters", control: <Toggle on={t.msgs} onChange={(v) => setT({ ...t, msgs: v })} /> },
          { label: "Job alerts", sub: "Matching jobs from verified companies", control: <select className="h-9 rounded-md border border-ink-200 px-3 text-body"><option>Daily</option></select> },
          { label: "Weekly email summary", control: <Toggle on={t.weekly} onChange={(v) => setT({ ...t, weekly: v })} /> },
        ]} />

        <Section title="Job preferences" rows={[
          { label: "Open to work", sub: "Shows you in recruiter Candidate listing", control: <Toggle on={t.open} onChange={(v) => setT({ ...t, open: v })} /> },
          { label: "Hide applied jobs by default", control: <Toggle on={t.hide} onChange={(v) => setT({ ...t, hide: v })} /> },
          { label: "Show jobs with Pay: NA", sub: "Recruiter didn't disclose pay", control: <Toggle on={t.pay} onChange={(v) => setT({ ...t, pay: v })} /> },
        ]} />

        <Section title="Data & account" rows={[
          { label: "Download my data", sub: "Profile, applications and messages as a file", control: <Button size="sm" variant="ghost">Download</Button> },
          { label: "Delete account", sub: "Removes your profile and applications for good", danger: true, control: <Button size="sm" variant="secondary">Delete</Button> },
        ]} />
      </div>
    </div>
  );
}

function Section({ title, rows }: { title: string; rows: { label: string; sub?: string; control?: React.ReactNode; danger?: boolean }[] }) {
  return (
    <div className="bg-white border border-ink-200 rounded-lg px-5 pt-4 pb-1">
      <h2 className="text-h3 mb-2">{title}</h2>
      {rows.map((r, i) => (
        <div key={i} className="flex items-center gap-3 py-3.5 border-t border-ink-100 first:border-t-0">
          <div className="flex-1">
            <div className={`text-body ${r.danger ? "text-danger-600 font-medium" : ""}`}>{r.label}</div>
            {r.sub && <div className="text-small text-ink-600 mt-0.5">{r.sub}</div>}
          </div>
          {r.control}
        </div>
      ))}
    </div>
  );
}
