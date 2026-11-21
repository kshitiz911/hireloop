"use client";
import Link from "next/link";
import { ReactNode } from "react";
import { statusColor } from "@/lib/data";

type BtnVariant = "primary" | "brand" | "secondary" | "ghost";
type BtnSize = "md" | "sm";

export function Button({
  variant = "secondary",
  size = "md",
  children,
  href,
  onClick,
  className = "",
  type,
}: {
  variant?: BtnVariant;
  size?: BtnSize;
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
}) {
  const base = "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors whitespace-nowrap";
  const sz = size === "md" ? "px-4 py-2 text-[14px]" : "px-3 py-1.5 text-[12px]";
  const styles: Record<BtnVariant, string> = {
    primary: "bg-ink-900 text-white hover:bg-ink-600",
    brand: "bg-brand-700 text-white hover:bg-brand-800",
    secondary: "bg-white text-ink-900 border border-ink-200 hover:bg-ink-50",
    ghost: "bg-transparent text-ink-900 hover:bg-ink-100",
  };
  const cls = `${base} ${sz} ${styles[variant]} ${className}`;
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return (
    <button type={type || "button"} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export function Badge({
  label,
  na,
  prefix,
}: {
  label: string | null;
  na?: boolean;
  prefix?: string;
}) {
  if (!label || na) {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-sm text-small text-ink-400 border border-dashed border-ink-400">
        {prefix ? `${prefix}: NA` : "NA"}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-sm text-small text-ink-600 bg-ink-100">
      {label}
    </span>
  );
}

export function JobBadges({ yoe, pay, mode, location }: { yoe: string; pay: string | null; mode: string; location: string }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      <Badge label={yoe} />
      <Badge label={pay} na={!pay} prefix="Pay" />
      <Badge label={mode} />
      <Badge label={location} />
    </div>
  );
}

export function StatusChip({ status, label }: { status: string; label?: string }) {
  const c = statusColor[status] || statusColor.Applied;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-small font-medium ${c.bg} ${c.fg}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {label || status}
    </span>
  );
}

export function VerifiedTick({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Verified">
      <circle cx="7" cy="7" r="7" fill="#15803D" />
      <path d="M3.5 7.2 L 6 9.6 L 10.5 4.6" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  );
}

export function Spark({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="#6A1BF0" aria-hidden>
      <path d="M8 1 L9.6 6.4 L15 8 L9.6 9.6 L8 15 L6.4 9.6 L1 8 L6.4 6.4 Z" />
    </svg>
  );
}

export function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const t = size === "lg" ? "text-h1" : "text-h3";
  const dot = size === "lg" ? "w-3.5 h-3.5" : "w-2.5 h-2.5";
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className={`${dot} rounded-full bg-brand-700`} />
      <span className={`${t} font-semibold`}>Hireloop</span>
    </Link>
  );
}

export function Card({ children, className = "", tinted = false }: { children: ReactNode; className?: string; tinted?: boolean }) {
  const bg = tinted ? "bg-brand-100 border-brand-200" : "bg-white border-ink-200";
  return <div className={`${bg} border rounded-lg ${className}`}>{children}</div>;
}

export function Avatar({ initials, size = 32 }: { initials: string; size?: number }) {
  return (
    <div
      className="bg-ink-100 text-ink-600 rounded-full flex items-center justify-center font-medium"
      style={{ width: size, height: size, fontSize: size >= 40 ? 14 : 11 }}
    >
      {initials}
    </div>
  );
}

export function SectionTab({
  active,
  href,
  onClick,
  children,
}: {
  active?: boolean;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const cls = `px-3.5 py-1.5 rounded-full text-small font-medium transition-colors ${
    active ? "bg-brand-700 text-white" : "text-ink-600 hover:bg-ink-100"
  }`;
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button type="button" onClick={onClick} className={cls}>{children}</button>;
}

export function Toggle({ on, onChange }: { on?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange?.(!on)}
      aria-pressed={on}
      className={`relative inline-flex items-center rounded-full p-0.5 transition-colors ${on ? "bg-brand-700" : "bg-ink-200"}`}
      style={{ width: 36, height: 20 }}
    >
      <span className={`block rounded-full bg-white transition-transform ${on ? "translate-x-4" : "translate-x-0"}`} style={{ width: 16, height: 16 }} />
    </button>
  );
}

export function Bookmark({ size = 18, filled = false }: { size?: number; filled?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "#5300D6" : "none"} stroke={filled ? "#5300D6" : "#A1A1AA"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-label="Save">
      <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
    </svg>
  );
}

export function DotsMenu({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#52525B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-label="More">
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="19" r="1" />
    </svg>
  );
}

export function FilterChip({
  selected,
  children,
  onClick,
}: {
  selected?: boolean;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-small font-medium border transition-colors ${
        selected
          ? "bg-ink-100 border-ink-900 text-ink-900"
          : "bg-white border-ink-200 text-ink-600 hover:bg-ink-50"
      }`}
    >
      {children}
      {selected && <span className="text-ink-600">×</span>}
    </button>
  );
}
