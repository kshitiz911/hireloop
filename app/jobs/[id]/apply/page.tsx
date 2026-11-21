"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { TopBar } from "@/components/nav";
import { Button, Spark } from "@/components/ds";
import { jobs } from "@/lib/data";

export default function ApplyPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const job = jobs.find((j) => j.id === id);
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);

  if (!job) return null;

  const steps = [1, 2, 3];
  const close = () => router.push(`/jobs/${id}`);

  return (
    <div className="min-h-screen">
      <TopBar side="applicant" />
      <div className="fixed inset-0 bg-ink-900/40 z-40" onClick={close} />
      <aside className="fixed right-6 top-20 z-50 w-[420px] max-h-[calc(100vh-7rem)] bg-white rounded-lg border border-ink-200 shadow-2xl flex flex-col overflow-hidden">
        <header className="px-5 pt-5 pb-4 border-b border-ink-200">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-h3">{done ? "Application sent" : `Apply · ${job.title}`}</h2>
            <button onClick={close} aria-label="Close" className="text-ink-600 hover:text-ink-900 text-lg leading-none">×</button>
          </div>
          {!done && (
            <>
              <div className="flex gap-1 mb-2">
                {steps.map((s) => (
                  <div key={s} className={`flex-1 h-1 rounded-full ${s <= step ? "bg-ink-900" : "bg-ink-200"}`} />
                ))}
              </div>
              <div className="text-small text-ink-600">Step {step} of 3 · {["Your profile", "Screening questions", "Review and submit"][step - 1]}</div>
            </>
          )}
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {done ? (
            <Done job={job} />
          ) : step === 1 ? (
            <Step1 />
          ) : step === 2 ? (
            <Step2 />
          ) : (
            <Step3 />
          )}
        </div>

        <footer className="px-5 py-4 border-t border-ink-200 flex items-center justify-end gap-2">
          {done ? (
            <>
              <Button variant="secondary" href="/jobs">Keep browsing</Button>
              <Button variant="primary" href="/tracker">View in tracker</Button>
            </>
          ) : step === 1 ? (
            <>
              <Button variant="secondary" onClick={close}>Cancel</Button>
              <Button variant="brand" onClick={() => setStep(2)}>Continue</Button>
            </>
          ) : step === 2 ? (
            <>
              <Button variant="secondary" onClick={() => setStep(1)}>Back</Button>
              <Button variant="brand" onClick={() => setStep(3)}>Continue</Button>
            </>
          ) : (
            <>
              <Button variant="secondary" onClick={() => setStep(2)}>Back</Button>
              <Button variant="brand" onClick={() => setDone(true)}>Submit application</Button>
            </>
          )}
        </footer>
      </aside>
    </div>
  );
}

function Step1() {
  return (
    <>
      <div className="bg-ink-50 rounded-md p-3 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-ink-100 flex items-center justify-center text-small font-medium">AR</div>
        <div className="flex-1">
          <div className="text-body font-medium">Ananya Rao</div>
          <div className="text-small text-ink-600">Product Designer · 1 yr · Chennai</div>
        </div>
        <span className="text-small text-ink-600">Edit</span>
      </div>
      <div className="text-small text-ink-600">Resume to send</div>
      <div className="rounded-md border-[1.5px] border-ink-900 bg-ink-50 p-3 flex items-center gap-3">
        <span className="w-4 h-4 rounded-full bg-ink-900 ring-4 ring-white flex-shrink-0" style={{ boxShadow: "inset 0 0 0 2px #fff" }} />
        <div className="flex-1">
          <div className="text-small font-medium">Ananya_Rao_Resume.pdf</div>
          <div className="text-small text-ink-600">Uploaded 12 Nov · 1 page</div>
        </div>
      </div>
      <div className="rounded-md border border-ink-200 p-3 flex items-center gap-3">
        <span className="w-4 h-4 rounded-full border border-ink-400 flex-shrink-0" />
        <div className="flex-1">
          <div className="text-small">Classic · LaTeX</div>
          <div className="text-small text-ink-600">Generated from profile · 1 page</div>
        </div>
      </div>
      <div className="text-small text-ink-600 pt-2">Contact</div>
      <input defaultValue="ananya@gmail.com" className="w-full h-9 rounded-md border border-ink-200 px-3 text-body" />
      <input defaultValue="+91 98xxxxxx21" className="w-full h-9 rounded-md border border-ink-200 px-3 text-body" />
      <p className="text-small text-ink-400">Prefilled from your profile. Recruiters see contact details only after you apply.</p>
    </>
  );
}

function Step2() {
  const qs = [
    ["Notice period and expected stipend", "3 months · ₹20k/mo expected"],
    ["When can you start?", "Immediately"],
    ["Portfolio link", "ananyarao.design"],
  ];
  return (
    <>
      <div className="bg-brand-100 border border-brand-200 rounded-md px-3 py-2 flex items-center gap-2 text-small">
        <Spark size={12} /> 3 answers prefilled from your answer bank. Edit anything.
      </div>
      {qs.map(([q, a]) => (
        <div key={q}>
          <div className="text-small text-ink-600 mb-1">{q}</div>
          <input defaultValue={a} className="w-full h-9 rounded-md border border-ink-200 px-3 text-body" />
        </div>
      ))}
      <label className="flex items-center gap-2 text-body cursor-pointer pt-2">
        <span className="w-4 h-4 rounded bg-ink-900 flex items-center justify-center">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 5 L4 8 L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </span>
        Save answers to my answer bank
      </label>
    </>
  );
}

function Step3() {
  return (
    <>
      {[
        { t: "Profile", rows: [["Name", "Ananya Rao · ananya@gmail.com"], ["Resume", "Ananya_Rao_Resume.pdf"]] },
        { t: "Answers", rows: [["Notice period", "3 months · ₹20k/mo expected"], ["Start date", "Immediately"], ["Portfolio", "ananyarao.design"]] },
      ].map((s) => (
        <div key={s.t} className="bg-ink-50 rounded-md p-3 space-y-2">
          <div className="flex items-center justify-between">
            <div className="text-small font-medium">{s.t}</div>
            <span className="text-small text-ink-600">Edit</span>
          </div>
          {s.rows.map(([k, v]) => (
            <div key={k}>
              <div className="text-small text-ink-600">{k}</div>
              <div className="text-small">{v}</div>
            </div>
          ))}
        </div>
      ))}
      <label className="flex items-center gap-2 text-body cursor-pointer pt-2">
        <span className="w-4 h-4 rounded bg-ink-900 flex items-center justify-center">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 5 L4 8 L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </span>
        Share my profile and answers with Zeplin Labs
      </label>
      <p className="text-small text-ink-400">You can withdraw any time from your tracker.</p>
    </>
  );
}

function Done({ job }: { job: any }) {
  return (
    <>
      <div className="w-12 h-12 mx-auto rounded-full bg-success-50 flex items-center justify-center">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M3 12 L9 18 L21 6" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </div>
      <h3 className="text-h2 text-center">Application sent</h3>
      <p className="text-body text-ink-600 text-center">
        {job.company} usually replies in {job.responseTime || "~3 days"}. Every update shows up in your tracker.
      </p>
      <div className="bg-ink-50 rounded-md p-3 space-y-2">
        {[
          ["Role", `${job.title} · ${job.company}`],
          ["Sent with", "Ananya_Rao_Resume.pdf + 3 answers"],
          ["Status", "Applied · just now"],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between text-small">
            <span className="text-ink-600">{k}</span><span className="font-medium">{v}</span>
          </div>
        ))}
      </div>
    </>
  );
}
