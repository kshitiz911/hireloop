export type Job = {
  id: string;
  title: string;
  company: string;
  companyInit: string;
  yoe: string;
  pay: string | null;
  mode: string;
  location: string;
  posted: string;
  applied: number;
  summary: string;
  responseTime?: string;
};

export const jobs: Job[] = [
  { id: "zeplin-pd-intern", title: "Product Design Intern", company: "Zeplin Labs", companyInit: "ZL", yoe: "0–1 yrs", pay: "₹25k/mo", mode: "Remote", location: "Pan-India", posted: "1d ago", applied: 48, summary: "Figma + design systems, B2B SaaS, 3-round process", responseTime: "~3 days" },
  { id: "northwind-ux", title: "UX Designer", company: "Northwind Fintech", companyInit: "NF", yoe: "1–3 yrs", pay: "₹8–12 LPA", mode: "Hybrid", location: "Bengaluru", posted: "2d ago", applied: 120, summary: "Credit onboarding flows, 4-round process, portfolio review first" },
  { id: "tessera-pd-growth", title: "Product Designer, Growth", company: "Tessera Health", companyInit: "TH", yoe: "2–4 yrs", pay: "₹14–20 LPA", mode: "Hybrid", location: "Gurugram", posted: "2d ago", applied: 86, summary: "Patient activation funnels for a B2B2C healthtech" },
  { id: "kirana-ui-intern", title: "UI/UX Design Intern", company: "Kirana Cloud", companyInit: "KC", yoe: "Fresher", pay: null, mode: "On-site", location: "Pune", posted: "3d ago", applied: 35, summary: "Retail billing POS app, 2-month internship" },
  { id: "mintleaf-visual", title: "Visual Designer", company: "Mintleaf Studio", companyInit: "MS", yoe: "1–2 yrs", pay: "₹6–9 LPA", mode: "Remote", location: "Pan-India", posted: "4d ago", applied: 210, summary: "Brand + marketing visuals for D2C clients" },
  { id: "orbit-junior-pd", title: "Junior Product Designer", company: "Orbit HR", companyInit: "OH", yoe: "0–2 yrs", pay: "₹7–10 LPA", mode: "Hybrid", location: "Hyderabad", posted: "5d ago", applied: 64, summary: "HR tools for mid-market, design system work from day one" },
  { id: "ledgerly-ds", title: "Design Systems Designer", company: "Ledgerly", companyInit: "LG", yoe: "2–5 yrs", pay: "₹18–24 LPA", mode: "Remote", location: "Pan-India", posted: "5d ago", applied: 52, summary: "Own the component library across 4 product surfaces" },
  { id: "campusly-ux-research", title: "UX Research Intern", company: "Campusly", companyInit: "CP", yoe: "Fresher", pay: "₹15k/mo", mode: "Remote", location: "Pan-India", posted: "6d ago", applied: 97, summary: "Interview students, synthesise insights with the design team" },
  { id: "pinewood-pd-intern", title: "Product Design Intern", company: "Pinewood Edtech", companyInit: "PE", yoe: "0–1 yrs", pay: "₹20k/mo", mode: "Hybrid", location: "Chennai", posted: "6d ago", applied: 73, summary: "K-12 student app; 6-month internship with PPO track" },
];

export type Application = {
  jobId: string;
  source: "Hireloop" | "LinkedIn" | "Naukri";
  status: "Applied" | "Viewed" | "Screening" | "Interview" | "Offer" | "Rejected" | "On hold" | "Closed";
  updated: string;
  next: string;
};

export const applications: Application[] = [
  { jobId: "zeplin-pd-intern", source: "Hireloop", status: "Interview", updated: "1d ago", next: "Interview · 22 Nov" },
  { jobId: "northwind-ux", source: "Hireloop", status: "Viewed", updated: "2h ago", next: "Awaiting screening" },
  { jobId: "mintleaf-visual", source: "Hireloop", status: "Screening", updated: "3d ago", next: "Assignment due 25 Nov" },
  { jobId: "pinewood-pd-intern", source: "Hireloop", status: "Offer", updated: "Today", next: "Respond by 28 Nov" },
  { jobId: "orbit-junior-pd", source: "Hireloop", status: "On hold", updated: "14d ago", next: "Likely closed in 7d" },
  { jobId: "tessera-pd-growth", source: "LinkedIn", status: "Applied", updated: "5d ago · you", next: "Follow up 26 Nov" },
  { jobId: "kirana-ui-intern", source: "Naukri", status: "Applied", updated: "9d ago · you", next: "—" },
  { jobId: "campusly-ux-research", source: "Hireloop", status: "Rejected", updated: "6d ago", next: "Feedback shared" },
];

export const user = {
  name: "Ananya Rao",
  initials: "AR",
  headline: "Product Designer · 1 yr · B2B SaaS, edtech",
  location: "Chennai",
  availability: "Open to Remote, Hybrid · Available from Dec 2026",
  summary:
    "Product designer with a year across B2B SaaS and edtech. I turn messy workflows into clear, testable flows and care about the edge cases most people skip.",
  prompts: [
    { q: "I do my best work when…", a: "the problem is messy and the users are reachable. I like talking to 5 people before opening Figma." },
    { q: "A project I'm proud of…", a: "Redesigned a fee-payment flow for a coaching app; failed payments dropped from 1 in 9 to 1 in 20." },
    { q: "You'll know I'm a fit if…", a: "you want a designer who ships, writes clear specs and cares about the boring edge cases." },
  ],
  experience: [
    { role: "Product Design Intern", company: "Lumen Analytics", dates: "Jun–Nov 2026 · Remote", visible: true },
    { role: "UI Design Intern", company: "Studybee (edtech)", dates: "Jan–May 2026 · Chennai", visible: true },
    { role: "Freelance Designer", company: "Self-employed", dates: "2025 · 4 clients", visible: true },
    { role: "Campus Ambassador", company: "Snackr", dates: "2024", visible: false },
  ],
  skills: ["Figma", "Design systems", "User research", "Prototyping", "Framer", "Interaction design", "Usability testing", "Information architecture", "Wireframing", "HTML/CSS basics"],
};

export type CompanyInfo = {
  about: string;
  size: string;
  stage: string;
  verified: string;
  responseRate: string;
  avgResponseDays: string;
  hiringProcess: { name: string; meta: string }[];
};

export const zeplinInfo: CompanyInfo = {
  about: "Analytics dashboards for D2C brands. 40+ customers across India and SEA.",
  size: "51–200 employees",
  stage: "Series A",
  verified: "GST + domain, Mar 2026",
  responseRate: "92% reply rate",
  avgResponseDays: "~3 days",
  hiringProcess: [
    { name: "Application review", meta: "1–3 days" },
    { name: "Portfolio call", meta: "30 min" },
    { name: "48-hour assignment", meta: "Paid" },
    { name: "Founder chat", meta: "30 min" },
  ],
};

export const statusColor: Record<string, { bg: string; fg: string; dot: string }> = {
  Applied: { bg: "bg-ink-100", fg: "text-ink-600", dot: "bg-ink-600" },
  Viewed: { bg: "bg-ink-100", fg: "text-ink-900", dot: "bg-ink-900" },
  Screening: { bg: "bg-info-50", fg: "text-info-600", dot: "bg-info-600" },
  Interview: { bg: "bg-info-50", fg: "text-info-600", dot: "bg-info-600" },
  Offer: { bg: "bg-success-50", fg: "text-success-700", dot: "bg-success-700" },
  Rejected: { bg: "bg-danger-50", fg: "text-danger-600", dot: "bg-danger-600" },
  "On hold": { bg: "bg-warning-50", fg: "text-warning-600", dot: "bg-warning-600" },
  Closed: { bg: "bg-ink-100", fg: "text-ink-400", dot: "bg-ink-400" },
};
