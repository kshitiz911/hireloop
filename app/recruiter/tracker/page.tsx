import { TopBar } from "@/components/nav";
import { Button, Card, StatusChip, SectionTab } from "@/components/ds";

type CandCard = { name: string; meta: string; pay: string; mode: string; note: string; fit: number; warn?: boolean };

const cols: { name: string; status: any; count: number; cards: CandCard[] }[] = [
  { name: "New", status: "Applied", count: 12, cards: [
    { name: "Rohan Kulkarni", meta: "2 yrs · Pune", pay: "₹8–10 LPA", mode: "Hybrid", note: "12d waiting", fit: 88, warn: true },
    { name: "Sneha Menon", meta: "Fresher · NID", pay: "₹20k/mo", mode: "Remote", note: "10d waiting", fit: 81, warn: true },
    { name: "Kabir Shah", meta: "1 yr · Mumbai", pay: "₹6–8 LPA", mode: "Hybrid", note: "2d ago", fit: 74 },
  ]},
  { name: "Viewed", status: "Viewed", count: 6, cards: [
    { name: "Fatima Khan", meta: "1–2 yrs · Lucknow", pay: "₹7–9 LPA", mode: "Remote", note: "Viewed 1d ago", fit: 86 },
    { name: "Aditya Joshi", meta: "1 yr · Bengaluru", pay: "₹5–7 LPA", mode: "Hybrid", note: "Viewed 3d ago", fit: 79 },
  ]},
  { name: "Screening", status: "Screening", count: 5, cards: [
    { name: "Ananya Rao", meta: "1 yr · Chennai", pay: "₹6–8 LPA", mode: "Remote", note: "Assignment due 25 Nov", fit: 91 },
    { name: "Meera Iyer", meta: "0–1 yrs · Chennai", pay: "₹25k/mo", mode: "Remote", note: "Call booked 23 Nov", fit: 83 },
  ]},
  { name: "Interview", status: "Interview", count: 2, cards: [
    { name: "Nikita Pillai", meta: "0–1 yrs · Kochi", pay: "₹25k/mo", mode: "Remote", note: "Founder chat 22 Nov", fit: 87 },
  ]},
  { name: "Offer", status: "Offer", count: 1, cards: [
    { name: "Ishaan Verma", meta: "1 yr · Delhi", pay: "₹25k/mo", mode: "Remote", note: "Reply by 28 Nov", fit: 90 },
  ]},
];

export default function RecruiterTracker() {
  return (
    <div className="min-h-screen">
      <TopBar side="recruiter" />
      <div className="max-w-[1440px] mx-auto px-20 py-8 space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-h1">Candidate tracker</h1>
            <select className="h-9 rounded-md border border-ink-200 bg-white px-3 text-body mt-2 w-72">
              <option>Product Design Intern · 48 applicants</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="px-3 py-1.5 rounded-full border border-ink-900 bg-ink-100 text-ink-900 text-small font-medium">Board ×</span>
              <span className="px-3 py-1.5 rounded-full border border-ink-200 bg-white text-ink-600 text-small">Table</span>
            </div>
            <Button variant="secondary">Sort by AI fit</Button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <SectionTab active href="#">Pipeline · 48</SectionTab>
          <SectionTab href="#">Saved candidates · 7</SectionTab>
        </div>

        <div className="rounded-md bg-warning-50 text-warning-600 px-4 py-3 flex items-center gap-3 text-small">
          <span className="flex-1">3 applicants in New have waited 12+ days. They auto-close in 2 days and count against your public reply rate.</span>
          <Button size="sm" variant="secondary">Review 3 now</Button>
        </div>

        <div className="grid grid-cols-5 gap-3 items-start">
          {cols.map((col) => (
            <div key={col.name} className={`rounded-lg p-2.5 space-y-2 ${col.name === "Interview" ? "bg-brand-100 border border-brand-200" : "bg-ink-100"}`}>
              <div className="flex items-center justify-between px-1 py-1">
                <StatusChip status={col.status} label={col.name} /><span className="text-small text-ink-600">{col.count}</span>
              </div>
              {col.cards.map((c) => (
                <Card key={c.name} className="p-3 space-y-1.5">
                  <div className="text-body font-medium">{c.name}</div>
                  <div className="text-small text-ink-600">{c.meta}</div>
                  <div className="flex flex-wrap gap-1">
                    <span className="px-1.5 py-0.5 rounded-sm bg-ink-100 text-small text-ink-600">{c.pay}</span>
                    <span className="px-1.5 py-0.5 rounded-sm bg-ink-100 text-small text-ink-600">{c.mode}</span>
                  </div>
                  <div className="flex items-center justify-between text-small">
                    <span className={c.warn ? "text-warning-600" : "text-ink-400"}>{c.note}</span>
                    <span className="text-brand-700 font-medium">AI fit {c.fit}%</span>
                  </div>
                </Card>
              ))}
              {col.name === "New" && <div className="text-small text-ink-600 px-1">+ 9 more</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
