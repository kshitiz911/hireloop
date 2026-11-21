# Hireloop

Minimal verified hiring platform — applicant + recruiter flows. Next.js 15 (App Router), React 19, Tailwind 3.

Live: https://hireloop-theta-seven.vercel.app

## Stack

- Next.js 15.5.7 (App Router)
- React 19
- Tailwind CSS 3.4
- TypeScript 5
- Deployed on Vercel

## Local development

```bash
npm install
npm run dev
```

Opens at http://localhost:3000. Root (`/`) redirects to `/signup`.

## Scripts

- `npm run dev` — dev server
- `npm run build` — production build
- `npm run start` — run the built app

## Layout

```
app/
  signup/          applicant/recruiter entry
  home/            applicant feed
  jobs/            browse + job detail + apply
  tracker/         applicant pipeline
  messages/        chat with recruiters + assignments
  profile/         applicant profile
  settings/        preferences and privacy
  career/          recruiter-only Hireloop CRM
  recruiter/       recruiter home + post + tracker
components/
  ds.tsx           design system (Button, Card, Toggle, Bookmark, …)
  nav.tsx          top bar
lib/data.ts        mock data
```

## Design tokens

Brand violet `#5300d6` for primary CTAs and active states. Ink greys for body copy. Success/warning accents from Tailwind extensions in `tailwind.config.js`.
