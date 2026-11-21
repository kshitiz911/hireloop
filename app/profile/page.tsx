"use client";
import { useState } from "react";
import { TopBar } from "@/components/nav";
import { Button, Card, FilterChip, Toggle } from "@/components/ds";
import { user } from "@/lib/data";

export default function Profile() {
  const socials = [
    ["L", "LinkedIn"],
    ["P", "Portfolio"],
    ["B", "Behance"],
    ["D", "Dribbble"],
    ["G", "GitHub"],
    ["I", "Instagram"],
  ];
  const [priv, setPriv] = useState({ visible: true, listed: true, hide: true, employer: false });
  return (
    <div className="min-h-screen">
      <TopBar side="applicant" />
      <div className="max-w-[1440px] mx-auto px-20 py-8 grid grid-cols-[1fr_360px] gap-6">
        <main className="space-y-5">
          <div className="rounded-lg p-6 flex items-center gap-4 text-ink-900" style={{ background: "linear-gradient(135deg, #B794FF 0%, #F0B4FF 70%, #FFC7E3 100%)" }}>
            <div className="w-18 h-18 rounded-full bg-white/80 border border-white flex items-center justify-center text-h2 font-medium" style={{ width: 72, height: 72 }}>{user.initials}</div>
            <div className="flex-1">
              <h1 className="text-h1">{user.name}</h1>
              <p className="text-body text-ink-900/80">{user.headline}</p>
              <p className="text-small text-ink-900/70">{user.location} · {user.availability}</p>
            </div>
            <Button variant="secondary">Import from resume</Button>
            <Button variant="primary">Edit profile</Button>
          </div>

          <div className="flex flex-wrap gap-2">
            {socials.map(([ini, name]) => (
              <span key={name} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-ink-200 text-small">
                <span className="w-5 h-5 rounded-full bg-ink-900 text-white flex items-center justify-center text-[10px] font-medium">{ini}</span>
                {name}
              </span>
            ))}
            <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-white border border-dashed border-ink-400 text-small text-ink-600">+ Add link</span>
          </div>

          <div className="flex items-center gap-3 bg-brand-100 border border-brand-200 rounded-md px-4 py-2.5">
            <Toggle on />
            <div className="flex-1 text-small text-ink-900">Open to work · your profile appears in recruiter Candidate listing as an open-to-work post</div>
            <span className="text-small text-ink-600">Edit post</span>
          </div>

          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-h3">Summary</h2>
              <Button size="sm" variant="ghost">Edit</Button>
            </div>
            <p className="text-body text-ink-600">{user.summary}</p>
          </Card>

          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-h3">Get to know me</h2>
              <span className="text-small text-ink-600">3 of 3 prompts</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {user.prompts.map((p) => (
                <div key={p.q} className="p-4 rounded-md bg-ink-50 border border-ink-200 space-y-2">
                  <div className="text-small text-ink-600">{p.q}</div>
                  <div className="text-body">{p.a}</div>
                </div>
              ))}
            </div>
          </Card>

          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-h3">Projects · 3</h2>
              <Button size="sm" variant="secondary">+ Add project</Button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                ["Fee-payment flow redesign", "Cut failed payments from 1 in 9 to 1 in 20 for a coaching app.", ["Figma", "User research"], "Read case study"],
                ["Analytics dashboard concept", "Self-initiated dashboard for D2C repeat-purchase metrics.", ["Data viz", "Design systems"], "View on Behance"],
                ["Campus events app", "Event app for 3 colleges, 1.2k sign-ups in month one.", ["Mobile", "Framer"], "Live prototype"],
              ].map(([t, d, sk, l]) => (
                <Card key={t as string} className="p-3 space-y-2">
                  <div className="aspect-video rounded-md bg-ink-100 flex items-center justify-center text-small text-ink-400">Thumbnail</div>
                  <div className="text-body font-medium">{t}</div>
                  <div className="text-small text-ink-600">{d}</div>
                  <div className="flex flex-wrap gap-1">
                    {(sk as string[]).map((s) => <span key={s} className="px-2 py-0.5 rounded-sm bg-ink-100 text-small text-ink-600">{s}</span>)}
                  </div>
                  <div className="text-small text-brand-700">{l} ↗</div>
                </Card>
              ))}
            </div>
          </section>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-h3">Experience</h2>
              <span className="text-small text-ink-400">Drag to reorder · hide in bulk</span>
            </div>
            {user.experience.map((e) => (
              <div key={e.role + e.company} className="flex items-center gap-3 py-2.5 border-t border-ink-100 first:border-t-0">
                <div className={`flex-1 ${e.visible ? "" : "opacity-50"}`}>
                  <div className="text-body font-medium">{e.role}</div>
                  <div className="text-small text-ink-600">{e.company} · {e.dates}</div>
                </div>
                <span className="text-small text-ink-600">{e.visible ? "Visible" : "Hidden from recruiters"}</span>
              </div>
            ))}
          </Card>

          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-h3">Skills</h2>
              <span className="text-small text-ink-600">10 of 15 · duplicates merged</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {user.skills.map((s) => <FilterChip key={s}>{s}</FilterChip>)}
            </div>
          </Card>
        </main>

        <aside className="space-y-4">
          <Card className="p-5 space-y-3">
            <h3 className="text-h3">Resumes</h3>
            {[["Ananya_Rao_Resume.pdf", "Uploaded · used to fill your profile", "PDF"], ["Classic · LaTeX", "Generated from profile · 1 page", "PDF .tex"]].map(([n, m, t]) => (
              <div key={n} className="bg-ink-50 rounded-md p-3 flex items-center gap-3">
                <div className="flex-1">
                  <div className="text-small font-medium">{n}</div>
                  <div className="text-small text-ink-600">{m}</div>
                </div>
                <span className="text-small text-ink-600">{t}</span>
              </div>
            ))}
            <Button variant="secondary" className="w-full">Generate PDF + .tex</Button>
          </Card>

          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-h3">Answer bank</h3>
              <span className="text-small text-ink-600">Used in 14 applies</span>
            </div>
            {[["Notice period", "Immediately"], ["Expected stipend", "₹20–25k/mo · ₹6–8 LPA"], ["Portfolio link", "ananyarao.design"]].map(([q, a]) => (
              <div key={q}>
                <div className="text-small text-ink-600">{q}</div>
                <div className="text-small">{a}</div>
              </div>
            ))}
            <Button variant="ghost" size="sm">Manage answers</Button>
          </Card>

          <Card className="p-5 space-y-3">
            <h3 className="text-h3">Privacy</h3>
            {[
              ["Visible to verified recruiters", priv.visible, (v: boolean) => setPriv({ ...priv, visible: v })],
              ["Show in Candidate listing", priv.listed, (v: boolean) => setPriv({ ...priv, listed: v })],
              ["Hide my activity (saves, views)", priv.hide, (v: boolean) => setPriv({ ...priv, hide: v })],
              ["Show current employer", priv.employer, (v: boolean) => setPriv({ ...priv, employer: v })],
            ].map(([l, on, set]: any) => (
              <div key={l} className="flex items-center justify-between text-body">
                <span>{l}</span>
                <Toggle on={on} onChange={set} />
              </div>
            ))}
          </Card>
        </aside>
      </div>
    </div>
  );
}
