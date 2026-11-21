"use client";
import { useState } from "react";
import Link from "next/link";
import { Button, VerifiedTick, Logo } from "@/components/ds";

type Role = "applicant" | "recruiter";

export default function Signup() {
  const [role, setRole] = useState<Role>("applicant");
  return (
    <div className="min-h-screen bg-white grid grid-cols-1 lg:grid-cols-2">
      {/* LEFT — dark atmospheric panel */}
      <aside
        className="hidden lg:flex flex-col justify-end p-12 relative overflow-hidden text-white"
        style={{
          background:
            "radial-gradient(1200px 800px at 20% 10%, #4800B8 0%, #2E0078 45%, #120033 100%)",
        }}
      >
        {/* light streaks */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden>
          <div
            className="absolute -left-10 top-0 bottom-0 w-40 opacity-25"
            style={{
              background:
                "linear-gradient(90deg, transparent, #B794FF 40%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />
          <div
            className="absolute left-32 top-0 bottom-0 w-40 opacity-20"
            style={{
              background:
                "linear-gradient(90deg, transparent, #DCC8FF 50%, transparent 80%)",
              filter: "blur(50px)",
            }}
          />
          <div
            className="absolute left-64 top-0 bottom-0 w-32 opacity-15"
            style={{
              background:
                "linear-gradient(90deg, transparent, #EEE3FF 50%, transparent 80%)",
              filter: "blur(60px)",
            }}
          />
        </div>

        <div className="absolute top-12 left-12 flex items-center gap-2 text-white">
          <span className="w-3.5 h-3.5 rounded-full bg-brand-500" />
          <span className="text-h3 font-semibold">Hireloop</span>
        </div>

        <div className="relative z-10 space-y-5">
          <h1
            className="text-white"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif", fontSize: 48, lineHeight: "52px", letterSpacing: "-0.5px" }}
          >
            Jobs that reply back.
          </h1>
          <ul className="space-y-2.5">
            {["Apply in under 60 seconds", "See every status update, live", "No spam recruiters, ever"].map((t) => (
              <li key={t} className="flex items-center gap-3 text-body text-white/85">
                <VerifiedTick /> {t}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* RIGHT — form */}
      <main className="flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-[460px] space-y-5">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-brand-700" />
            <span className="text-h3 font-semibold">Hireloop</span>
          </div>
          <div>
            <h2 className="text-display">Get started</h2>
            <p className="text-body text-ink-600 mt-2">
              New here or coming back, it's the same one step. No passwords.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <RoleCard
              selected={role === "applicant"}
              onClick={() => setRole("applicant")}
              initials="JS"
              title="I'm looking for a job"
              sub="Students & Freshers"
            />
            <RoleCard
              selected={role === "recruiter"}
              onClick={() => setRole("recruiter")}
              initials="HM"
              title="I'm hiring"
              sub="Recruiters & founders"
            />
          </div>

          <div className="space-y-2.5">
            <SocialButton
              provider="google"
              href={role === "applicant" ? "/home" : "/recruiter"}
            >
              Continue with Google
            </SocialButton>
            <SocialButton
              provider="linkedin"
              href={role === "applicant" ? "/home" : "/recruiter"}
            >
              Continue with LinkedIn
            </SocialButton>
          </div>

          <div className="flex items-center gap-3 text-small text-ink-400 py-1">
            <div className="flex-1 h-px bg-ink-200" />
            <span>or</span>
            <div className="flex-1 h-px bg-ink-200" />
          </div>

          <input
            type="email"
            defaultValue="ananya@gmail.com"
            className="w-full h-11 rounded-md border border-ink-200 px-3.5 text-body focus:outline-none focus:border-ink-900"
          />
          <Button
            variant="brand"
            href={role === "applicant" ? "/home" : "/recruiter"}
            className="w-full"
          >
            Continue with email
          </Button>

          <p className="text-small text-ink-400">
            We'll email a 6-digit code. By continuing you agree to the{" "}
            <Link href="/" className="underline">Terms</Link> and{" "}
            <Link href="/" className="underline">Privacy Policy</Link>.
          </p>
        </div>
      </main>
    </div>
  );
}

function RoleCard({
  selected,
  onClick,
  initials,
  title,
  sub,
}: {
  selected: boolean;
  onClick: () => void;
  initials: string;
  title: string;
  sub: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left p-3 rounded-lg border-[1.5px] transition-colors flex items-center gap-3 ${
        selected ? "border-brand-700 bg-brand-100" : "border-ink-200 bg-white hover:bg-ink-50"
      }`}
    >
      <div
        className="rounded-full flex items-center justify-center text-small font-medium flex-shrink-0"
        style={{
          width: 48,
          height: 48,
          background: selected
            ? "linear-gradient(135deg, #B794FF, #5300D6)"
            : "linear-gradient(135deg, #E4E4E7, #A1A1AA)",
          color: "white",
        }}
      >
        {initials}
      </div>
      <div className="min-w-0">
        <div className="text-body font-semibold truncate">{title}</div>
        <div className="text-small text-ink-600 truncate">{sub}</div>
      </div>
    </button>
  );
}

function SocialButton({
  provider,
  children,
  href,
}: {
  provider: "google" | "linkedin";
  children: React.ReactNode;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="w-full h-11 rounded-md border border-ink-200 bg-white flex items-center justify-center gap-3 text-body font-medium hover:bg-ink-50 transition-colors"
    >
      {provider === "google" ? <GoogleIcon /> : <LinkedInIcon />}
      <span>{children}</span>
    </Link>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.9 32.4 29.4 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C33.6 6.1 29 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.4 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C33.6 6.1 29 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5 0 9.4-1.9 12.8-5.1l-5.9-5c-2 1.4-4.4 2.2-6.9 2.2-5.3 0-9.8-3.5-11.4-8.3l-6.6 5.1C9.5 39.5 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4 5.5l5.9 5c-.4.4 6.4-4.7 6.4-14.5 0-1.3-.1-2.3-.4-3.5z"/>
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden>
      <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5V8.98h3V19zM6.5 7.56A1.74 1.74 0 014.75 5.8 1.76 1.76 0 016.5 4.03a1.76 1.76 0 011.75 1.77c0 .97-.78 1.76-1.75 1.76zM19 19h-3v-5.21c0-1.42-.56-2-1.63-2-1.16 0-1.87.81-1.87 2V19h-3V8.98h2.88v1.37h.04c.4-.76 1.38-1.6 2.84-1.6 3.03 0 3.74 2 3.74 4.6V19z"/>
    </svg>
  );
}
